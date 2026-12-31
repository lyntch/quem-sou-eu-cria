import crypto from 'crypto';
import { Server } from 'socket.io';
import {
  ActiveGuess,
  ActiveQuestion,
  ChatMessage,
  ClientAssigningState,
  ClientPlayer,
  ClientRoomState,
  GameMode,
  GuessVerdict,
  InternalPlayer,
  QuestionVote,
  ReactionEvent,
  Room,
  RoomSettings,
  TurnDuration,
} from '../types';
import { DECKS, DEFAULT_CATEGORY_IDS, drawIdentities, getDeckSummaries } from '../data/decks';

export const REACTIONS: Record<string, { emoji: string; label: string }> = {
  quente: { emoji: '🔥', label: 'Tá quente!' },
  frio: { emoji: '🧊', label: 'Frio demais!' },
  laele: { emoji: '👀', label: 'Lá ele...' },
  chuta: { emoji: '🎯', label: 'Chuta logo!' },
  genial: { emoji: '🧠', label: 'Genial, cria!' },
  risada: { emoji: '😂', label: 'Kkkkkkkk' },
};

const VALID_TURN_DURATIONS: TurnDuration[] = [30, 60, 90, 0];
const VALID_DECK_IDS = new Set(DECKS.map((d) => d.id));

const HOST_DISCONNECT_GRACE_MS = 15_000;
const LOBBY_DISCONNECT_EVICT_MS = 90_000;
const EMPTY_ROOM_TTL_MS = 10 * 60_000;
const INACTIVE_ROOM_TTL_MS = 60 * 60_000;

interface SocketMembership {
  roomCode: string;
  playerId: string;
}

export class RoomManager {
  private io: Server;
  private rooms = new Map<string, Room>();
  private socketMap = new Map<string, SocketMembership>();
  private sweepInterval: NodeJS.Timeout;

  constructor(io: Server) {
    this.io = io;
    this.sweepInterval = setInterval(() => this.sweepRooms(), 5_000);
  }

  public destroy(): void {
    clearInterval(this.sweepInterval);
    for (const room of this.rooms.values()) {
      this.clearTurnTimer(room);
    }
  }

  public getStats(): { rooms: number; players: number } {
    let players = 0;
    for (const room of this.rooms.values()) {
      players += room.players.size;
    }
    return { rooms: this.rooms.size, players };
  }

  private generateId(prefix = ''): string {
    return `${prefix}${crypto.randomBytes(6).toString('hex')}`;
  }

  private generateRoomCode(): string {
    for (let attempt = 0; attempt < 50; attempt += 1) {
      const digits = Math.floor(1000 + Math.random() * 9000);
      const code = `CRIA-${digits}`;
      if (!this.rooms.has(code)) {
        return code;
      }
    }
    const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
    return `CRIA-${suffix}`;
  }

  private normalizeRoomCode(raw: string): string {
    const cleaned = raw.trim().toUpperCase().replace(/\s+/g, '');
    if (/^\d{4}$/.test(cleaned)) {
      return `CRIA-${cleaned}`;
    }
    if (/^CRIA\d{4}$/.test(cleaned)) {
      return `CRIA-${cleaned.slice(4)}`;
    }
    return cleaned;
  }

  private sanitizeNickname(raw: string): string {
    return raw.trim().replace(/\s+/g, ' ').slice(0, 20);
  }

  private sanitizeAvatar(raw: string): string {
    const trimmed = (raw || '').trim().slice(0, 32);
    return trimmed || 'juliet';
  }

  private addChatMessage(
    room: Room,
    msg: Omit<ChatMessage, 'id' | 'createdAt'>
  ): ChatMessage {
    const full: ChatMessage = {
      ...msg,
      id: this.generateId('msg_'),
      createdAt: Date.now(),
    };
    room.chat.push(full);
    if (room.chat.length > 80) {
      room.chat.splice(0, room.chat.length - 80);
    }
    room.lastActivityAt = Date.now();
    this.emitToRoomPlayers(room, 'chat:message', full);
    return full;
  }

  private emitToRoomPlayers(room: Room, event: string, payload: unknown): void {
    for (const player of room.players.values()) {
      if (player.connected && player.socketId) {
        this.io.to(player.socketId).emit(event, payload);
      }
    }
  }

  /**
   * Serializa o estado da sala SOB MEDIDA para um único jogador (`viewerId`).
   * REGRA ANTI-TRAPAÇA: o servidor NUNCA envia `identity` (nem categoria/autor)
   * do próprio jogador enquanto ele não tiver acertado e a rodada não tiver terminado.
   */
  public serializeRoomForPlayer(room: Room, viewerId: string): ClientRoomState {
    const playersList: ClientPlayer[] = Array.from(room.players.values())
      .sort((a, b) => a.joinedAt - b.joinedAt)
      .map((p) => {
        const canSeeIdentity =
          room.phase === 'ended' || p.status === 'guessed' || p.id !== viewerId;

        return {
          id: p.id,
          nickname: p.nickname,
          avatarId: p.avatarId,
          isHost: p.isHost,
          connected: p.connected,
          status: p.status,
          identity: canSeeIdentity ? p.identity : null,
          identityImage: canSeeIdentity ? p.identityImage : null,
          identityBio: canSeeIdentity ? p.identityBio : null,
          identityCategory: canSeeIdentity ? p.identityCategory : null,
          assignedByName: room.phase === 'ended' ? p.assignedByName : null,
          questionsAsked: p.questionsAsked,
          guessesMade: p.guessesMade,
          guessedAt: p.guessedAt,
          guessRank: p.guessRank,
        };
      });

    let assigning: ClientAssigningState | null = null;
    if (room.phase === 'assigning') {
      const myAssignment = room.assignments.get(viewerId);
      const targetPlayer = myAssignment ? room.players.get(myAssignment.targetId) : undefined;
      if (myAssignment && targetPlayer) {
        const progress = Array.from(room.assignments.values())
          .map((a) => {
            const author = room.players.get(a.authorId);
            if (!author) return null;
            return {
              playerId: author.id,
              nickname: author.nickname,
              avatarId: author.avatarId,
              submitted: a.submitted,
            };
          })
          .filter((item): item is NonNullable<typeof item> => item !== null);

        assigning = {
          targetPlayerId: targetPlayer.id,
          targetNickname: targetPlayer.nickname,
          targetAvatarId: targetPlayer.avatarId,
          submitted: myAssignment.submitted,
          progress,
        };
      }
    }

    const currentTurnPlayerId =
      room.phase === 'playing' && room.turnOrder.length > 0
        ? room.turnOrder[room.currentTurnIndex] ?? null
        : null;

    return {
      code: room.code,
      phase: room.phase,
      roundNumber: room.roundNumber,
      settings: { ...room.settings, categories: [...room.settings.categories] },
      youId: viewerId,
      serverNow: Date.now(),
      players: playersList,
      assigning,
      currentTurnPlayerId,
      turnEndsAt: room.turnEndsAt,
      activeQuestion: room.activeQuestion
        ? { ...room.activeQuestion, votes: { ...room.activeQuestion.votes } }
        : null,
      activeGuess: room.activeGuess
        ? { ...room.activeGuess, votes: { ...room.activeGuess.votes } }
        : null,
      questionHistory: [...room.questionHistory],
      chat: [...room.chat],
      decks: getDeckSummaries(),
    };
  }

  public broadcastRoomState(room: Room): void {
    for (const player of room.players.values()) {
      if (player.connected && player.socketId) {
        const snapshot = this.serializeRoomForPlayer(room, player.id);
        this.io.to(player.socketId).emit('room:state', snapshot);
      }
    }
  }

  private getRoomAndPlayer(socketId: string): { room: Room; player: InternalPlayer } | null {
    const membership = this.socketMap.get(socketId);
    if (!membership) return null;
    const room = this.rooms.get(membership.roomCode);
    if (!room) {
      this.socketMap.delete(socketId);
      return null;
    }
    const player = room.players.get(membership.playerId);
    if (!player) {
      this.socketMap.delete(socketId);
      return null;
    }
    return { room, player };
  }

  public createRoom(
    socketId: string,
    payload: { nickname: string; avatarId: string; sessionId: string }
  ): { ok: true; roomCode: string } | { ok: false; error: string } {
    const nickname = this.sanitizeNickname(payload.nickname || '');
    if (nickname.length < 1) {
      return { ok: false, error: 'Escolha um apelido antes de criar a sala!' };
    }

    // Se o socket já estava em outra sala, sai primeiro
    if (this.socketMap.has(socketId)) {
      this.leaveRoom(socketId);
    }

    const sessionId = (payload.sessionId || '').trim() || this.generateId('ses_');
    const code = this.generateRoomCode();
    const now = Date.now();

    const host: InternalPlayer = {
      id: sessionId,
      sessionId,
      socketId,
      nickname,
      avatarId: this.sanitizeAvatar(payload.avatarId),
      isHost: true,
      connected: true,
      disconnectedAt: null,
      joinedAt: now,
      status: 'playing',
      identity: null,
      identityImage: null,
      identityBio: null,
      identityCategory: null,
      assignedById: null,
      assignedByName: null,
      questionsAsked: 0,
      guessesMade: 0,
      guessedAt: null,
      guessRank: null,
    };

    const room: Room = {
      code,
      phase: 'lobby',
      roundNumber: 0,
      settings: {
        mode: 'deck',
        categories: [...DEFAULT_CATEGORY_IDS],
        turnDuration: 60,
        maxPlayers: 8,
      },
      players: new Map([[host.id, host]]),
      turnOrder: [],
      currentTurnIndex: 0,
      turnEndsAt: null,
      turnTimer: null,
      activeQuestion: null,
      activeGuess: null,
      questionHistory: [],
      assignments: new Map(),
      usedIdentities: new Set(),
      chat: [],
      lastActivityAt: now,
      createdAt: now,
    };

    this.rooms.set(code, room);
    this.socketMap.set(socketId, { roomCode: code, playerId: host.id });

    this.addChatMessage(room, {
      type: 'system',
      text: `${host.nickname} abriu a sala ${code}. Compartilhe o link com a galera!`,
    });

    this.broadcastRoomState(room);
    return { ok: true, roomCode: code };
  }

  public joinRoom(
    socketId: string,
    payload: { roomCode: string; nickname: string; avatarId: string; sessionId: string }
  ): { ok: true; roomCode: string; reconnected: boolean } | { ok: false; error: string } {
    const code = this.normalizeRoomCode(payload.roomCode || '');
    const room = this.rooms.get(code);
    if (!room) {
      return { ok: false, error: 'Sala não encontrada. Confira o código e tente de novo!' };
    }

    const sessionId = (payload.sessionId || '').trim() || this.generateId('ses_');
    const existing = room.players.get(sessionId);

    // Se o socket pertencia a outra sala diferente, sai dela primeiro
    const currentMem = this.socketMap.get(socketId);
    if (currentMem && currentMem.roomCode !== code) {
      this.leaveRoom(socketId);
    }

    if (existing) {
      if (existing.socketId && existing.socketId !== socketId) {
        this.socketMap.delete(existing.socketId);
      }
      existing.socketId = socketId;
      existing.connected = true;
      existing.disconnectedAt = null;
      if (room.phase === 'lobby') {
        const cleanNick = this.sanitizeNickname(payload.nickname || '');
        if (cleanNick.length > 0) existing.nickname = cleanNick;
        if (payload.avatarId) existing.avatarId = this.sanitizeAvatar(payload.avatarId);
      }
      room.lastActivityAt = Date.now();
      this.socketMap.set(socketId, { roomCode: code, playerId: existing.id });
      this.broadcastRoomState(room);
      return { ok: true, roomCode: code, reconnected: true };
    }

    const nickname = this.sanitizeNickname(payload.nickname || '');
    if (nickname.length < 1) {
      return { ok: false, error: 'Digite seu apelido para entrar na sala!' };
    }

    if (room.phase !== 'lobby') {
      return {
        ok: false,
        error: 'A rodada já está rolando! Peça pro Host voltar ao lobby ou aguarde a próxima.',
      };
    }

    if (room.players.size >= room.settings.maxPlayers) {
      return {
        ok: false,
        error: `Sala lotada! Limite atual é de ${room.settings.maxPlayers} jogadores.`,
      };
    }

    const now = Date.now();
    const player: InternalPlayer = {
      id: sessionId,
      sessionId,
      socketId,
      nickname,
      avatarId: this.sanitizeAvatar(payload.avatarId),
      isHost: room.players.size === 0,
      connected: true,
      disconnectedAt: null,
      joinedAt: now,
      status: 'playing',
      identity: null,
      identityImage: null,
      identityBio: null,
      identityCategory: null,
      assignedById: null,
      assignedByName: null,
      questionsAsked: 0,
      guessesMade: 0,
      guessedAt: null,
      guessRank: null,
    };

    room.players.set(player.id, player);
    room.lastActivityAt = now;
    this.socketMap.set(socketId, { roomCode: code, playerId: player.id });

    this.addChatMessage(room, {
      type: 'system',
      text: `${player.nickname} colou na mesa!`,
    });

    this.broadcastRoomState(room);
    return { ok: true, roomCode: code, reconnected: false };
  }

  public leaveRoom(socketId: string): void {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return;
    const { room, player } = found;
    this.socketMap.delete(socketId);
    this.removePlayerFromRoom(room, player.id, `${player.nickname} saiu da sala.`);
  }

  public handleDisconnect(socketId: string): void {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return;
    const { room, player } = found;
    this.socketMap.delete(socketId);

    if (player.socketId === socketId) {
      player.socketId = null;
      player.connected = false;
      player.disconnectedAt = Date.now();
    }

    // Reavalia votação de palpite caso um jogador desconecte no meio
    if (room.phase === 'playing' && room.activeGuess) {
      this.evaluateActiveGuess(room);
    }

    this.broadcastRoomState(room);
  }

  private removePlayerFromRoom(room: Room, playerId: string, systemNotice?: string): void {
    const player = room.players.get(playerId);
    if (!player) return;

    if (player.socketId) {
      this.socketMap.delete(player.socketId);
    }

    const wasHost = player.isHost;
    room.players.delete(playerId);
    room.lastActivityAt = Date.now();

    if (room.players.size === 0) {
      this.clearTurnTimer(room);
      this.rooms.delete(room.code);
      return;
    }

    if (wasHost) {
      this.promoteNewHost(room);
    }

    if (systemNotice) {
      this.addChatMessage(room, { type: 'system', text: systemNotice });
    }

    if (room.phase === 'assigning') {
      if (room.players.size < 2) {
        this.resetToLobby(room, 'Jogadores insuficientes para continuar. Voltando ao lobby.');
        return;
      }
      // Se o jogador que saiu ainda não tinha enviado uma identidade para seu alvo, sorteia do baralho para não travar
      const removedAssignment = room.assignments.get(playerId);
      if (removedAssignment && !removedAssignment.submitted) {
        const [fallback] = drawIdentities(DEFAULT_CATEGORY_IDS, 1, room.usedIdentities);
        removedAssignment.identity = fallback?.identity ?? 'Vira-Lata Caramelo';
        removedAssignment.submitted = true;
      }
      // Remove se o alvo que saiu era destino de alguém
      for (const [authorId, assign] of room.assignments.entries()) {
        if (assign.targetId === playerId) {
          room.assignments.delete(authorId);
        }
      }
      this.checkAssignmentsComplete(room);
      this.broadcastRoomState(room);
      return;
    }

    if (room.phase === 'playing') {
      const activeTurnPlayerId = room.turnOrder[room.currentTurnIndex];
      const idx = room.turnOrder.indexOf(playerId);
      if (idx !== -1) {
        room.turnOrder.splice(idx, 1);
        if (idx < room.currentTurnIndex) {
          room.currentTurnIndex -= 1;
        } else if (room.currentTurnIndex >= room.turnOrder.length) {
          room.currentTurnIndex = 0;
        }
      }

      // Remove votos do jogador removido
      if (room.activeQuestion) {
        delete room.activeQuestion.votes[playerId];
      }
      if (room.activeGuess) {
        delete room.activeGuess.votes[playerId];
      }

      const remainingUnresolved = Array.from(room.players.values()).filter(
        (p) => p.status === 'playing'
      );
      if (room.players.size < 2 || remainingUnresolved.length === 0) {
        this.endRoundInternal(room, 'Rodada encerrada!');
        return;
      }

      if (activeTurnPlayerId === playerId) {
        this.archiveActiveQuestion(room);
        room.activeGuess = null;
        // Já removemos do turnOrder; garantir que aponte para alguém com status === 'playing'
        this.selectNextActivePlayerFromIndex(room, room.currentTurnIndex);
      } else if (room.activeGuess) {
        this.evaluateActiveGuess(room);
      }
    }

    this.broadcastRoomState(room);
  }

  private promoteNewHost(room: Room): void {
    const candidates = Array.from(room.players.values()).sort((a, b) => a.joinedAt - b.joinedAt);
    const nextHost = candidates.find((p) => p.connected) ?? candidates[0];
    if (!nextHost) return;
    for (const p of room.players.values()) {
      p.isHost = p.id === nextHost.id;
    }
    this.addChatMessage(room, {
      type: 'system',
      text: `${nextHost.nickname} agora é o Host da sala!`,
    });
  }

  public updateSettings(
    socketId: string,
    incoming: Partial<RoomSettings>
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (!player.isHost) {
      return { ok: false, error: 'Apenas o Host pode alterar as configurações.' };
    }
    if (room.phase !== 'lobby') {
      return { ok: false, error: 'Só dá para mudar configurações no lobby.' };
    }

    if (incoming.mode === 'deck' || incoming.mode === 'custom') {
      room.settings.mode = incoming.mode;
    }

    if (Array.isArray(incoming.categories)) {
      const valid = incoming.categories.filter((id) => VALID_DECK_IDS.has(id));
      room.settings.categories = Array.from(new Set(valid));
    }

    if (
      typeof incoming.turnDuration === 'number' &&
      VALID_TURN_DURATIONS.includes(incoming.turnDuration as TurnDuration)
    ) {
      room.settings.turnDuration = incoming.turnDuration as TurnDuration;
    }

    if (typeof incoming.maxPlayers === 'number' && Number.isFinite(incoming.maxPlayers)) {
      const minAllowed = Math.max(2, room.players.size);
      const clamped = Math.min(10, Math.max(minAllowed, Math.floor(incoming.maxPlayers)));
      room.settings.maxPlayers = clamped;
    }

    room.lastActivityAt = Date.now();
    this.broadcastRoomState(room);
    return { ok: true };
  }

  public kickPlayer(
    socketId: string,
    targetPlayerId: string
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (!player.isHost) {
      return { ok: false, error: 'Apenas o Host pode expulsar jogadores.' };
    }
    if (targetPlayerId === player.id) {
      return { ok: false, error: 'Você não pode expulsar a si mesmo.' };
    }

    const target = room.players.get(targetPlayerId);
    if (!target) {
      return { ok: false, error: 'Jogador não encontrado na sala.' };
    }

    if (target.socketId) {
      this.io.to(target.socketId).emit('room:kicked', {
        reason: `Você foi removido da sala ${room.code} pelo Host.`,
      });
    }

    this.removePlayerFromRoom(room, targetPlayerId, `${target.nickname} foi removido pelo Host.`);
    return { ok: true };
  }

  public startGame(socketId: string): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (!player.isHost) {
      return { ok: false, error: 'Apenas o Host pode iniciar a partida.' };
    }
    if (room.phase !== 'lobby') {
      return { ok: false, error: 'A partida já foi iniciada.' };
    }

    return this.startRoundInternal(room);
  }

  private startRoundInternal(room: Room): { ok: true } | { ok: false; error: string } {
    const players = Array.from(room.players.values());
    if (players.length < 2) {
      return { ok: false, error: 'Precisa de pelo menos 2 jogadores para começar!' };
    }

    if (room.settings.mode === 'deck' && room.settings.categories.length === 0) {
      return { ok: false, error: 'Selecione pelo menos 1 categoria do baralho!' };
    }

    this.clearTurnTimer(room);
    room.roundNumber += 1;
    room.activeQuestion = null;
    room.activeGuess = null;
    room.questionHistory = [];
    room.assignments.clear();
    room.lastActivityAt = Date.now();

    for (const p of players) {
      p.status = 'playing';
      p.identity = null;
      p.identityImage = null;
      p.identityBio = null;
      p.identityCategory = null;
      p.assignedById = null;
      p.assignedByName = null;
      p.questionsAsked = 0;
      p.guessesMade = 0;
      p.guessedAt = null;
      p.guessRank = null;
    }

    if (room.settings.mode === 'deck') {
      const drawn = drawIdentities(
        room.settings.categories,
        players.length,
        room.usedIdentities
      );
      players.forEach((p, idx) => {
        const card = drawn[idx];
        p.identity = card.identity;
        p.identityImage = card.imageUrl;
        p.identityBio = card.bio;
        p.identityCategory = card.categoryName;
        room.usedIdentities.add(card.identity);
      });

      this.beginPlayingPhase(
        room,
        `Rodada #${room.roundNumber} valendo! Cartas coladas na testa — só você não vê a sua.`
      );
      return { ok: true };
    }

    // Modo Livre (Raiz): cria ciclo aleatório para ninguém escrever para si mesmo
    const shuffledIds = this.shuffleArray(players.map((p) => p.id));
    for (let i = 0; i < shuffledIds.length; i += 1) {
      const authorId = shuffledIds[i];
      const targetId = shuffledIds[(i + 1) % shuffledIds.length];
      room.assignments.set(authorId, {
        authorId,
        targetId,
        submitted: false,
        identity: null,
      });
    }

    room.phase = 'assigning';
    room.turnOrder = [];
    room.turnEndsAt = null;

    this.addChatMessage(room, {
      type: 'system',
      text: `Rodada #${room.roundNumber} (Modo Livre): cada jogador deve inventar a identidade na testa de um amigo!`,
    });

    this.broadcastRoomState(room);
    return { ok: true };
  }

  public submitCustomIdentity(
    socketId: string,
    rawIdentity: string
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'assigning') {
      return { ok: false, error: 'Não estamos na etapa de escolher identidades.' };
    }

    const assignment = room.assignments.get(player.id);
    if (!assignment) {
      return { ok: false, error: 'Você não tem nenhum amigo sorteado nesta rodada.' };
    }

    const clean = (rawIdentity || '').trim().replace(/\s+/g, ' ').slice(0, 60);
    if (clean.length < 2) {
      return { ok: false, error: 'Escreva uma identidade com pelo menos 2 caracteres!' };
    }

    assignment.identity = clean;
    assignment.submitted = true;
    room.lastActivityAt = Date.now();

    if (!this.checkAssignmentsComplete(room)) {
      this.broadcastRoomState(room);
    }

    return { ok: true };
  }

  private checkAssignmentsComplete(room: Room): boolean {
    const activeAssignments = Array.from(room.assignments.values());
    if (activeAssignments.length === 0) return false;

    const allDone = activeAssignments.every((a) => a.submitted && a.identity);
    if (!allDone) return false;

    for (const assign of activeAssignments) {
      const target = room.players.get(assign.targetId);
      const author = room.players.get(assign.authorId);
      if (target && assign.identity) {
        target.identity = assign.identity;
        target.identityImage = null;
        target.identityBio = null;
        target.identityCategory = 'Modo Livre (Raiz)';
        target.assignedById = author?.id ?? null;
        target.assignedByName = author?.nickname ?? 'Anônimo';
      }
    }

    // Garante que nenhum jogador fique sem identidade caso alguém tenha saído
    for (const p of room.players.values()) {
      if (!p.identity) {
        const [fallback] = drawIdentities(DEFAULT_CATEGORY_IDS, 1, room.usedIdentities);
        p.identity = fallback?.identity ?? 'Vira-Lata Caramelo';
        p.identityImage = fallback?.imageUrl ?? null;
        p.identityBio = fallback?.bio ?? null;
        p.identityCategory = 'Modo Livre (Raiz)';
        p.assignedByName = 'Sorteio automático';
      }
    }

    room.assignments.clear();
    this.beginPlayingPhase(
      room,
      `Todas as testas foram coladas! Rodada #${room.roundNumber} no ar!`
    );
    return true;
  }

  private beginPlayingPhase(room: Room, startMessage: string): void {
    const playerIds = Array.from(room.players.keys());
    room.turnOrder = this.shuffleArray(playerIds);
    room.currentTurnIndex = 0;
    room.phase = 'playing';
    room.activeQuestion = null;
    room.activeGuess = null;

    this.addChatMessage(room, { type: 'system', text: startMessage });
    this.startTurnTimer(room);
    this.broadcastRoomState(room);
  }

  public askQuestion(
    socketId: string,
    payload: { text?: string; isVoiceCall?: boolean }
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'playing') {
      return { ok: false, error: 'A partida não está em andamento.' };
    }

    const currentTurnId = room.turnOrder[room.currentTurnIndex];
    if (currentTurnId !== player.id) {
      return { ok: false, error: 'Calma, cria! Ainda não é a sua vez.' };
    }

    if (room.activeGuess) {
      return { ok: false, error: 'Aguarde a votação do seu palpite terminar!' };
    }

    const isVoiceCall = Boolean(payload.isVoiceCall);
    const cleanText = (payload.text || '').trim().replace(/\s+/g, ' ').slice(0, 180);

    if (!isVoiceCall && cleanText.length < 2) {
      return { ok: false, error: 'Escreva sua pergunta ou clique em "Fiz a pergunta na call".' };
    }

    if (room.activeQuestion) {
      this.archiveActiveQuestion(room);
    }

    const questionText = isVoiceCall
      ? cleanText || 'Pergunta feita na call 🎙️'
      : cleanText;

    const question: ActiveQuestion = {
      id: this.generateId('q_'),
      askerId: player.id,
      askerName: player.nickname,
      text: questionText,
      isVoiceCall,
      votes: {},
      createdAt: Date.now(),
    };

    room.activeQuestion = question;
    player.questionsAsked += 1;
    room.lastActivityAt = Date.now();

    this.addChatMessage(room, {
      type: 'question',
      playerId: player.id,
      playerName: player.nickname,
      avatarId: player.avatarId,
      text: questionText,
    });

    this.broadcastRoomState(room);
    return { ok: true };
  }

  public voteQuestion(
    socketId: string,
    vote: QuestionVote
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'playing' || !room.activeQuestion) {
      return { ok: false, error: 'Nenhuma pergunta aberta para votação.' };
    }
    if (room.activeQuestion.askerId === player.id) {
      return { ok: false, error: 'Você não pode votar na sua própria pergunta!' };
    }
    if (vote !== 'yes' && vote !== 'no' && vote !== 'maybe') {
      return { ok: false, error: 'Voto inválido.' };
    }

    room.activeQuestion.votes[player.id] = vote;
    room.lastActivityAt = Date.now();
    this.broadcastRoomState(room);
    return { ok: true };
  }

  public submitGuess(
    socketId: string,
    payload: { guessText?: string; isVoiceCall?: boolean }
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'playing') {
      return { ok: false, error: 'A partida não está em andamento.' };
    }
    const currentTurnId = room.turnOrder[room.currentTurnIndex];
    if (currentTurnId !== player.id) {
      return { ok: false, error: 'Só dá para arriscar palpite na sua vez!' };
    }
    if (room.activeGuess) {
      return { ok: false, error: 'Já existe um palpite em votação.' };
    }

    const isVoiceCall = Boolean(payload.isVoiceCall);
    const cleanText = (payload.guessText || '').trim().replace(/\s+/g, ' ').slice(0, 80);

    if (!isVoiceCall && cleanText.length < 1) {
      return { ok: false, error: 'Digite quem você acha que é ou marque que falou na call!' };
    }

    this.archiveActiveQuestion(room);
    this.clearTurnTimer(room);
    room.turnEndsAt = null;

    const guessText = isVoiceCall
      ? cleanText || 'Palpite falado na call 🎙️'
      : cleanText;

    const guess: ActiveGuess = {
      id: this.generateId('g_'),
      guesserId: player.id,
      guesserName: player.nickname,
      guessText,
      isVoiceCall,
      votes: {},
      tieDetected: false,
      createdAt: Date.now(),
    };

    room.activeGuess = guess;
    player.guessesMade += 1;
    room.lastActivityAt = Date.now();

    this.addChatMessage(room, {
      type: 'guess',
      playerId: player.id,
      playerName: player.nickname,
      avatarId: player.avatarId,
      text: `Arriscou o palpite: "${guessText}"`,
    });

    this.broadcastRoomState(room);
    return { ok: true };
  }

  public voteGuess(
    socketId: string,
    verdict: GuessVerdict
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'playing' || !room.activeGuess) {
      return { ok: false, error: 'Nenhum palpite aberto para validação.' };
    }
    if (room.activeGuess.guesserId === player.id) {
      return { ok: false, error: 'Você não pode julgar o próprio palpite!' };
    }
    if (verdict !== 'correct' && verdict !== 'wrong') {
      return { ok: false, error: 'Veredito inválido.' };
    }

    room.activeGuess.votes[player.id] = verdict;
    room.lastActivityAt = Date.now();

    const resolved = this.evaluateActiveGuess(room);
    if (!resolved) {
      this.broadcastRoomState(room);
    }
    return { ok: true };
  }

  private evaluateActiveGuess(room: Room): boolean {
    const guess = room.activeGuess;
    if (!guess) return false;

    const allOthers = Array.from(room.players.values()).filter(
      (p) => p.id !== guess.guesserId
    );
    const connectedOthers = allOthers.filter((p) => p.connected);
    const eligible = connectedOthers.length > 0 ? connectedOthers : allOthers;

    if (eligible.length === 0) return false;

    let correctCount = 0;
    let wrongCount = 0;
    for (const voter of eligible) {
      const v = guess.votes[voter.id];
      if (v === 'correct') correctCount += 1;
      if (v === 'wrong') wrongCount += 1;
    }

    const majority = Math.floor(eligible.length / 2) + 1;

    if (correctCount >= majority) {
      this.resolveGuessOutcome(room, true);
      return true;
    }

    if (wrongCount >= majority) {
      this.resolveGuessOutcome(room, false);
      return true;
    }

    // Empate com todos os votantes tendo votado (ex: 1 vs 1 em sala de 3 pessoas)
    guess.tieDetected = correctCount + wrongCount >= eligible.length && correctCount === wrongCount;
    return false;
  }

  private resolveGuessOutcome(room: Room, isCorrect: boolean): void {
    const guess = room.activeGuess;
    if (!guess) return;

    const guesser = room.players.get(guess.guesserId);
    room.activeGuess = null;

    if (!guesser) {
      this.advanceTurn(room);
      return;
    }

    if (isCorrect) {
      const alreadyGuessedCount = Array.from(room.players.values()).filter(
        (p) => p.status === 'guessed'
      ).length;

      guesser.status = 'guessed';
      guesser.guessedAt = Date.now();
      guesser.guessRank = alreadyGuessedCount + 1;

      this.addChatMessage(room, {
        type: 'system',
        text: `🏆 ${guesser.nickname} ACERTOU em ${guesser.guessRank}º lugar! A identidade era "${guesser.identity}"!`,
      });

      this.emitToRoomPlayers(room, 'game:celebration', {
        playerId: guesser.id,
        playerName: guesser.nickname,
        identity: guesser.identity,
        identityImage: guesser.identityImage,
        rank: guesser.guessRank,
      });

      this.emitToRoomPlayers(room, 'game:guess-result', {
        playerId: guesser.id,
        playerName: guesser.nickname,
        guessText: guess.guessText,
        correct: true,
        identity: guesser.identity,
      });

      const anyoneStillPlaying = Array.from(room.players.values()).some(
        (p) => p.status === 'playing'
      );

      if (!anyoneStillPlaying) {
        this.endRoundInternal(room, '🎉 Todo mundo descobriu quem era! Pódio fechado!');
        return;
      }

      this.advanceTurn(room);
      return;
    }

    // Errou: NUNCA enviar a identidade real do jogador no evento ou no chat!
    this.addChatMessage(room, {
      type: 'system',
      text: `😬 ${guesser.nickname} arriscou "${guess.guessText}" e passou longe! Passando a vez...`,
    });

    this.emitToRoomPlayers(room, 'game:guess-result', {
      playerId: guesser.id,
      playerName: guesser.nickname,
      guessText: guess.guessText,
      correct: false,
    });

    this.advanceTurn(room);
  }

  public endTurn(socketId: string): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (room.phase !== 'playing') {
      return { ok: false, error: 'A partida não está em andamento.' };
    }

    const currentTurnId = room.turnOrder[room.currentTurnIndex];
    const isCurrentTurn = currentTurnId === player.id;

    if (!isCurrentTurn && !player.isHost) {
      return { ok: false, error: 'Só quem está na vez (ou o Host) pode passar o turno.' };
    }

    if (room.activeGuess && !player.isHost) {
      return { ok: false, error: 'Aguarde a galera votar no seu palpite!' };
    }

    const currentPlayer = room.players.get(currentTurnId);
    room.activeGuess = null;
    this.archiveActiveQuestion(room);

    if (currentPlayer) {
      this.addChatMessage(room, {
        type: 'system',
        text: isCurrentTurn
          ? `${currentPlayer.nickname} passou a vez.`
          : `Host pulou o turno de ${currentPlayer.nickname}.`,
      });
    }

    this.advanceTurn(room);
    return { ok: true };
  }

  public endRound(socketId: string): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (!player.isHost) {
      return { ok: false, error: 'Apenas o Host pode encerrar a rodada.' };
    }
    if (room.phase !== 'playing' && room.phase !== 'assigning') {
      return { ok: false, error: 'Nenhuma rodada ativa para encerrar.' };
    }

    this.endRoundInternal(room, 'Host encerrou a rodada. Hora de revelar todas as testas!');
    return { ok: true };
  }

  public playAgain(
    socketId: string,
    payload?: { backToLobby?: boolean }
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    if (!player.isHost) {
      return { ok: false, error: 'Apenas o Host pode iniciar uma nova rodada.' };
    }
    if (room.phase !== 'ended') {
      return { ok: false, error: 'A rodada atual ainda não terminou.' };
    }

    if (payload?.backToLobby || room.players.size < 2) {
      this.resetToLobby(room, 'Voltamos ao lobby! Ajustem as configs e bora pra próxima.');
      return { ok: true };
    }

    return this.startRoundInternal(room);
  }

  public sendChat(
    socketId: string,
    rawText: string
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    const text = (rawText || '').trim().replace(/\s+/g, ' ').slice(0, 240);
    if (!text) return { ok: false, error: 'Mensagem vazia.' };

    this.addChatMessage(room, {
      type: 'user',
      playerId: player.id,
      playerName: player.nickname,
      avatarId: player.avatarId,
      text,
    });
    return { ok: true };
  }

  public sendReaction(
    socketId: string,
    reactionId: string
  ): { ok: true } | { ok: false; error: string } {
    const found = this.getRoomAndPlayer(socketId);
    if (!found) return { ok: false, error: 'Você não está em uma sala.' };
    const { room, player } = found;

    const reaction = REACTIONS[reactionId];
    if (!reaction) return { ok: false, error: 'Reação inválida.' };

    room.lastActivityAt = Date.now();
    const event: ReactionEvent = {
      id: this.generateId('rx_'),
      playerId: player.id,
      playerName: player.nickname,
      reactionId,
      emoji: reaction.emoji,
      label: reaction.label,
      createdAt: Date.now(),
    };

    this.emitToRoomPlayers(room, 'chat:reaction', event);
    return { ok: true };
  }

  private archiveActiveQuestion(room: Room): void {
    const q = room.activeQuestion;
    if (!q) return;

    let yes = 0;
    let no = 0;
    let maybe = 0;
    for (const v of Object.values(q.votes)) {
      if (v === 'yes') yes += 1;
      else if (v === 'no') no += 1;
      else if (v === 'maybe') maybe += 1;
    }

    room.questionHistory.unshift({
      id: q.id,
      askerId: q.askerId,
      askerName: q.askerName,
      text: q.text,
      isVoiceCall: q.isVoiceCall,
      summary: { yes, no, maybe },
      createdAt: q.createdAt,
    });
    if (room.questionHistory.length > 30) {
      room.questionHistory.length = 30;
    }

    room.activeQuestion = null;
  }

  private advanceTurn(room: Room): void {
    this.clearTurnTimer(room);
    if (room.phase !== 'playing') return;

    const startFrom = (room.currentTurnIndex + 1) % Math.max(1, room.turnOrder.length);
    this.selectNextActivePlayerFromIndex(room, startFrom);
  }

  private selectNextActivePlayerFromIndex(room: Room, startIdx: number): void {
    this.clearTurnTimer(room);
    const total = room.turnOrder.length;
    if (total === 0) {
      this.endRoundInternal(room, 'Rodada encerrada!');
      return;
    }

    for (let offset = 0; offset < total; offset += 1) {
      const idx = (startIdx + offset) % total;
      const candidateId = room.turnOrder[idx];
      const candidate = room.players.get(candidateId);
      if (candidate && candidate.status === 'playing') {
        room.currentTurnIndex = idx;
        this.startTurnTimer(room);
        this.broadcastRoomState(room);
        return;
      }
    }

    this.endRoundInternal(room, '🎉 Todo mundo descobriu quem era!');
  }

  private startTurnTimer(room: Room): void {
    this.clearTurnTimer(room);
    if (room.phase !== 'playing') return;

    const seconds = room.settings.turnDuration;
    if (!seconds || seconds <= 0) {
      room.turnEndsAt = null;
      return;
    }

    room.turnEndsAt = Date.now() + seconds * 1000;
    room.turnTimer = setTimeout(() => {
      room.turnTimer = null;
      if (room.phase !== 'playing') return;
      if (room.activeGuess) return; // Não corta votação de palpite em andamento

      const activeId = room.turnOrder[room.currentTurnIndex];
      const activePlayer = room.players.get(activeId);
      this.archiveActiveQuestion(room);
      this.addChatMessage(room, {
        type: 'system',
        text: activePlayer
          ? `⏰ Acabou o tempo de ${activePlayer.nickname}! Passando a vez...`
          : '⏰ Tempo esgotado! Passando a vez...',
      });
      this.advanceTurn(room);
    }, seconds * 1000);
  }

  private clearTurnTimer(room: Room): void {
    if (room.turnTimer) {
      clearTimeout(room.turnTimer);
      room.turnTimer = null;
    }
  }

  private endRoundInternal(room: Room, notice: string): void {
    this.clearTurnTimer(room);
    this.archiveActiveQuestion(room);
    room.activeGuess = null;
    room.turnEndsAt = null;
    room.phase = 'ended';
    room.lastActivityAt = Date.now();

    this.addChatMessage(room, { type: 'system', text: notice });
    this.broadcastRoomState(room);
  }

  private resetToLobby(room: Room, notice: string): void {
    this.clearTurnTimer(room);
    room.phase = 'lobby';
    room.activeQuestion = null;
    room.activeGuess = null;
    room.questionHistory = [];
    room.assignments.clear();
    room.turnOrder = [];
    room.currentTurnIndex = 0;
    room.turnEndsAt = null;
    room.lastActivityAt = Date.now();

    for (const p of room.players.values()) {
      p.status = 'playing';
      p.identity = null;
      p.identityImage = null;
      p.identityBio = null;
      p.identityCategory = null;
      p.assignedById = null;
      p.assignedByName = null;
      p.questionsAsked = 0;
      p.guessesMade = 0;
      p.guessedAt = null;
      p.guessRank = null;
    }

    this.addChatMessage(room, { type: 'system', text: notice });
    this.broadcastRoomState(room);
  }

  private sweepRooms(): void {
    const now = Date.now();
    for (const room of Array.from(this.rooms.values())) {
      const players = Array.from(room.players.values());
      const anyConnected = players.some((p) => p.connected);

      if (!anyConnected) {
        const latestDisconnect = Math.max(
          room.lastActivityAt,
          ...players.map((p) => p.disconnectedAt ?? 0)
        );
        if (now - latestDisconnect > EMPTY_ROOM_TTL_MS) {
          this.clearTurnTimer(room);
          this.rooms.delete(room.code);
        }
        continue;
      }

      if (now - room.lastActivityAt > INACTIVE_ROOM_TTL_MS) {
        this.clearTurnTimer(room);
        this.rooms.delete(room.code);
        continue;
      }

      // Se Host desconectou há mais de 15s e há outros conectados, transfere o Host
      const host = players.find((p) => p.isHost);
      if (
        host &&
        !host.connected &&
        host.disconnectedAt &&
        now - host.disconnectedAt > HOST_DISCONNECT_GRACE_MS
      ) {
        this.promoteNewHost(room);
        this.broadcastRoomState(room);
      }

      // No lobby, remove jogadores que caíram há mais de 90s
      if (room.phase === 'lobby') {
        for (const p of players) {
          if (!p.connected && p.disconnectedAt && now - p.disconnectedAt > LOBBY_DISCONNECT_EVICT_MS) {
            this.removePlayerFromRoom(room, p.id, `${p.nickname} desconectou do lobby.`);
          }
        }
      }
    }
  }

  private shuffleArray<T>(items: T[]): T[] {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
}
