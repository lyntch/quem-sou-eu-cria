import { useCallback, useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  CelebrationEvent,
  ChatMessage,
  ClientRoomState,
  GuessResultEvent,
  GuessVerdict,
  QuestionVote,
  ReactionEvent,
  RoomSettings,
} from '../types';

export interface ToastItem {
  id: string;
  tone: 'info' | 'success' | 'error' | 'warn';
  title: string;
  detail?: string;
}

const SESSION_KEY = 'qse-session-id';
const ACTIVE_ROOM_KEY = 'qse-active-room';
const NICKNAME_KEY = 'qse-nickname';
const AVATAR_KEY = 'qse-avatar';

function getOrCreateSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? `p_${crypto.randomUUID().slice(0, 12)}`
        : `p_${Math.random().toString(36).slice(2, 12)}_${Date.now().toString(36)}`;
    window.sessionStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return `p_${Math.random().toString(36).slice(2, 12)}`;
  }
}

export function getSavedProfile(): { nickname: string; avatarId: string } {
  try {
    return {
      nickname: window.localStorage.getItem(NICKNAME_KEY) || '',
      avatarId: window.localStorage.getItem(AVATAR_KEY) || 'juliet',
    };
  } catch {
    return { nickname: '', avatarId: 'juliet' };
  }
}

export function saveProfile(nickname: string, avatarId: string): void {
  try {
    window.localStorage.setItem(NICKNAME_KEY, nickname);
    window.localStorage.setItem(AVATAR_KEY, avatarId);
  } catch {
    // ignore
  }
}

type AckResult = { ok: boolean; roomCode?: string; error?: string };

export function useGameSocket() {
  const socketRef = useRef<Socket | null>(null);
  const sessionIdRef = useRef<string>(getOrCreateSessionId());

  const [connected, setConnected] = useState(false);
  const [room, setRoom] = useState<ClientRoomState | null>(null);
  const [clockOffsetMs, setClockOffsetMs] = useState(0);
  const [reactions, setReactions] = useState<ReactionEvent[]>([]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [celebration, setCelebration] = useState<CelebrationEvent | null>(null);

  const pushToast = useCallback((tone: ToastItem['tone'], title: string, detail?: string) => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, tone, title, detail }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4200);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const syncUrlRoom = useCallback((code: string | null) => {
    try {
      const url = new URL(window.location.href);
      if (code) {
        url.searchParams.set('sala', code);
        window.sessionStorage.setItem(ACTIVE_ROOM_KEY, code);
      } else {
        url.searchParams.delete('sala');
        window.sessionStorage.removeItem(ACTIVE_ROOM_KEY);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const serverUrl = import.meta.env.VITE_SERVER_URL || undefined;
    const socket = io(serverUrl, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 800,
    });
    socketRef.current = socket;

    const attemptAutoReconnect = () => {
      try {
        const activeCode = window.sessionStorage.getItem(ACTIVE_ROOM_KEY);
        if (!activeCode) return;
        const { nickname, avatarId } = getSavedProfile();
        socket.emit(
          'room:join',
          {
            roomCode: activeCode,
            nickname: nickname || 'Cria',
            avatarId,
            sessionId: sessionIdRef.current,
          },
          (res: AckResult) => {
            if (!res?.ok) {
              window.sessionStorage.removeItem(ACTIVE_ROOM_KEY);
            }
          }
        );
      } catch {
        // ignore
      }
    };

    socket.on('connect', () => {
      setConnected(true);
      attemptAutoReconnect();
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('room:state', (state: ClientRoomState) => {
      setRoom(state);
      setClockOffsetMs(state.serverNow - Date.now());
      syncUrlRoom(state.code);
    });

    socket.on('chat:message', (msg: ChatMessage) => {
      setRoom((prev) => {
        if (!prev) return prev;
        if (prev.chat.some((m) => m.id === msg.id)) return prev;
        return { ...prev, chat: [...prev.chat.slice(-79), msg] };
      });
    });

    socket.on('chat:reaction', (event: ReactionEvent) => {
      setReactions((prev) => [...prev.slice(-8), event]);
      window.setTimeout(() => {
        setReactions((prev) => prev.filter((item) => item.id !== event.id));
      }, 3100);
    });

    socket.on('game:celebration', (event: CelebrationEvent) => {
      setCelebration(event);
      window.setTimeout(() => {
        setCelebration((curr) => (curr?.playerId === event.playerId && curr?.rank === event.rank ? null : curr));
      }, 5000);
    });

    socket.on('game:guess-result', (event: GuessResultEvent) => {
      if (event.correct) {
        pushToast(
          'success',
          `${event.playerName} acertou!`,
          event.identity ? `A identidade era "${event.identity}"` : undefined
        );
      } else {
        pushToast(
          'warn',
          `${event.playerName} passou longe!`,
          `Chutou "${event.guessText}", mas ainda não é isso.`
        );
      }
    });

    socket.on('room:kicked', (payload: { reason?: string }) => {
      setRoom(null);
      syncUrlRoom(null);
      pushToast('error', 'Removido da sala', payload?.reason || 'O Host removeu você da mesa.');
    });

    socket.on('room:error', (payload: { message?: string }) => {
      if (payload?.message) {
        pushToast('error', 'Ops!', payload.message);
      }
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [pushToast, syncUrlRoom]);

  const emitWithAck = useCallback(
    <T extends AckResult = AckResult>(event: string, payload?: unknown): Promise<T> => {
      return new Promise((resolve) => {
        const socket = socketRef.current;
        if (!socket || !socket.connected) {
          resolve({ ok: false, error: 'Sem conexão com o servidor. Aguarde reconectar...' } as T);
          return;
        }
        socket.emit(event, payload ?? {}, (res: T) => {
          resolve(res ?? ({ ok: true } as T));
        });
      });
    },
    []
  );

  const createRoom = useCallback(
    async (nickname: string, avatarId: string) => {
      saveProfile(nickname, avatarId);
      const res = await emitWithAck('room:create', {
        nickname,
        avatarId,
        sessionId: sessionIdRef.current,
      });
      if (!res.ok && res.error) pushToast('error', 'Não foi possível criar', res.error);
      return res;
    },
    [emitWithAck, pushToast]
  );

  const joinRoom = useCallback(
    async (roomCode: string, nickname: string, avatarId: string) => {
      saveProfile(nickname, avatarId);
      const res = await emitWithAck('room:join', {
        roomCode,
        nickname,
        avatarId,
        sessionId: sessionIdRef.current,
      });
      if (!res.ok && res.error) pushToast('error', 'Não entrou na sala', res.error);
      return res;
    },
    [emitWithAck, pushToast]
  );

  const leaveRoom = useCallback(() => {
    socketRef.current?.emit('room:leave');
    setRoom(null);
    setCelebration(null);
    syncUrlRoom(null);
  }, [syncUrlRoom]);

  const updateSettings = useCallback(
    (settings: Partial<RoomSettings>) => emitWithAck('room:update-settings', settings),
    [emitWithAck]
  );

  const kickPlayer = useCallback(
    (targetPlayerId: string) => emitWithAck('room:kick', { targetPlayerId }),
    [emitWithAck]
  );

  const startGame = useCallback(() => emitWithAck('game:start'), [emitWithAck]);

  const submitCustomIdentity = useCallback(
    (identity: string) => emitWithAck('game:submit-identity', { identity }),
    [emitWithAck]
  );

  const askQuestion = useCallback(
    (payload: { text?: string; isVoiceCall?: boolean }) =>
      emitWithAck('game:ask-question', payload),
    [emitWithAck]
  );

  const voteQuestion = useCallback(
    (vote: QuestionVote) => emitWithAck('game:vote-question', { vote }),
    [emitWithAck]
  );

  const submitGuess = useCallback(
    (payload: { guessText?: string; isVoiceCall?: boolean }) =>
      emitWithAck('game:submit-guess', payload),
    [emitWithAck]
  );

  const voteGuess = useCallback(
    (verdict: GuessVerdict) => emitWithAck('game:vote-guess', { verdict }),
    [emitWithAck]
  );

  const endTurn = useCallback(() => emitWithAck('game:end-turn'), [emitWithAck]);
  const endRound = useCallback(() => emitWithAck('game:end-round'), [emitWithAck]);
  const playAgain = useCallback(
    (backToLobby = false) => emitWithAck('game:play-again', { backToLobby }),
    [emitWithAck]
  );
  const sendChat = useCallback(
    (text: string) => emitWithAck('chat:send', { text }),
    [emitWithAck]
  );
  const sendReaction = useCallback(
    (reactionId: string) => emitWithAck('chat:reaction', { reactionId }),
    [emitWithAck]
  );

  return {
    connected,
    room,
    clockOffsetMs,
    reactions,
    toasts,
    celebration,
    pushToast,
    dismissToast,
    createRoom,
    joinRoom,
    leaveRoom,
    updateSettings,
    kickPlayer,
    startGame,
    submitCustomIdentity,
    askQuestion,
    voteQuestion,
    submitGuess,
    voteGuess,
    endTurn,
    endRound,
    playAgain,
    sendChat,
    sendReaction,
  };
}
