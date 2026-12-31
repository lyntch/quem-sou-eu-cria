import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Check,
  Clock,
  Crown,
  EyeOff,
  Flag,
  Grid2x2,
  HelpCircle,
  History,
  Layers,
  LayoutGrid,
  Lock,
  MessageSquare,
  Mic,
  NotebookPen,
  Send,
  SkipForward,
  Sparkles,
  Target,
  ThumbsDown,
  ThumbsUp,
  Trophy,
  Users,
  WifiOff,
  X,
} from 'lucide-react';
import {
  CelebrationEvent,
  ClientRoomState,
  DeckWithCards,
  GuessVerdict,
  QuestionVote,
  ReactionEvent,
} from '../types';
import { PlayerAvatar } from '../data/avatars';
import { ChatPanel } from './ChatPanel';
import { NotesDrawer, NotesEditor, usePrivateNotes } from './NotesDrawer';
import { BioInfoButton, IdentityPhoto, PhotoZoomModal, ZoomPhotoData } from './IdentityPhoto';
import { SuspectBoard } from './SuspectBoard';

interface GameViewProps {
  room: ClientRoomState;
  allDecks: DeckWithCards[];
  clockOffsetMs: number;
  reactions: ReactionEvent[];
  celebration: CelebrationEvent | null;
  onOpenDeckBrowser: (deckId?: string | null) => void;
  onAskQuestion: (payload: { text?: string; isVoiceCall?: boolean }) => Promise<{ ok: boolean }>;
  onVoteQuestion: (vote: QuestionVote) => Promise<{ ok: boolean }>;
  onSubmitGuess: (payload: { guessText?: string; isVoiceCall?: boolean }) => Promise<{ ok: boolean }>;
  onVoteGuess: (verdict: GuessVerdict) => Promise<{ ok: boolean }>;
  onEndTurn: () => Promise<{ ok: boolean }>;
  onEndRound: () => Promise<{ ok: boolean }>;
  onSendChat: (text: string) => void;
  onSendReaction: (reactionId: string) => void;
}

type MobileTab = 'table' | 'board' | 'chat' | 'history' | 'notes';
type DesktopMainTab = 'players' | 'board';

function formatSeconds(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function GameView({
  room,
  allDecks,
  clockOffsetMs,
  reactions,
  celebration,
  onOpenDeckBrowser,
  onAskQuestion,
  onVoteQuestion,
  onSubmitGuess,
  onVoteGuess,
  onEndTurn,
  onEndRound,
  onSendChat,
  onSendReaction,
}: GameViewProps) {
  const [questionText, setQuestionText] = useState('');
  const [guessModeOpen, setGuessModeOpen] = useState(false);
  const [guessText, setGuessText] = useState('');
  const [notesDrawerOpen, setNotesDrawerOpen] = useState(false);
  const [confirmEndRound, setConfirmEndRound] = useState(false);
  const [desktopSideTab, setDesktopSideTab] = useState<'chat' | 'history'>('chat');
  const [desktopMainTab, setDesktopMainTab] = useState<DesktopMainTab>('players');
  const [mobileTab, setMobileTab] = useState<MobileTab>('table');
  const [unreadChat, setUnreadChat] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  const [zoomPhoto, setZoomPhoto] = useState<ZoomPhotoData | null>(null);

  const prevChatLenRef = useRef(room.chat.length);
  const notes = usePrivateNotes(room.code, room.roundNumber);

  const me = useMemo(
    () => room.players.find((p) => p.id === room.youId),
    [room.players, room.youId]
  );
  const otherPlayers = useMemo(
    () => room.players.filter((p) => p.id !== room.youId),
    [room.players, room.youId]
  );
  const currentTurnPlayer = useMemo(
    () => room.players.find((p) => p.id === room.currentTurnPlayerId),
    [room.players, room.currentTurnPlayerId]
  );

  const isMyTurn = room.currentTurnPlayerId === room.youId;
  const isHost = Boolean(me?.isHost);

  const activeBoardCardTotal = useMemo(() => {
    if (room.settings.mode !== 'deck') return 0;
    const filtered = allDecks.filter((d) => room.settings.categories.includes(d.id));
    const list = filtered.length > 0 ? filtered : allDecks;
    return list.reduce((sum, d) => sum + d.cards.length, 0);
  }, [allDecks, room.settings.categories, room.settings.mode]);

  // Contador de mensagens não lidas quando o jogador está em outra aba no celular
  useEffect(() => {
    const diff = room.chat.length - prevChatLenRef.current;
    prevChatLenRef.current = room.chat.length;
    if (diff > 0 && mobileTab !== 'chat') {
      setUnreadChat((prev) => Math.min(99, prev + diff));
    }
  }, [room.chat.length, mobileTab]);

  useEffect(() => {
    if (mobileTab === 'chat') {
      setUnreadChat(0);
    }
  }, [mobileTab]);

  // Fecha o modo de digitar palpite quando muda o turno
  useEffect(() => {
    setGuessModeOpen(false);
    setGuessText('');
  }, [room.currentTurnPlayerId, room.activeGuess?.id]);

  // Cronômetro sincronizado com o relógio do servidor
  useEffect(() => {
    if (!room.turnEndsAt) {
      setSecondsLeft(null);
      return;
    }

    const updateTick = () => {
      const serverNowApprox = Date.now() + clockOffsetMs;
      const diff = Math.max(0, Math.ceil((room.turnEndsAt! - serverNowApprox) / 1000));
      setSecondsLeft(diff);
    };

    updateTick();
    const id = window.setInterval(updateTick, 250);
    return () => window.clearInterval(id);
  }, [room.turnEndsAt, clockOffsetMs]);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionText.trim()) return;
    const res = await onAskQuestion({ text: questionText.trim(), isVoiceCall: false });
    if (res.ok) setQuestionText('');
  };

  const handleVoiceQuestion = async () => {
    await onAskQuestion({ isVoiceCall: true });
  };

  const handleGuessSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guessText.trim()) return;
    const res = await onSubmitGuess({ guessText: guessText.trim(), isVoiceCall: false });
    if (res.ok) {
      setGuessText('');
      setGuessModeOpen(false);
    }
  };

  const handleVoiceGuess = async () => {
    const res = await onSubmitGuess({ isVoiceCall: true });
    if (res.ok) setGuessModeOpen(false);
  };

  // Estatísticas da pergunta ativa + dados da carta na testa de quem perguntou (para consulta rápida!)
  const activeQuestionStats = useMemo(() => {
    if (!room.activeQuestion) return null;
    const askerPlayer = room.players.find((p) => p.id === room.activeQuestion?.askerId) ?? null;
    const byVote: Record<QuestionVote, string[]> = { yes: [], no: [], maybe: [] };
    for (const [playerId, vote] of Object.entries(room.activeQuestion.votes)) {
      const voter = room.players.find((p) => p.id === playerId);
      if (voter) byVote[vote].push(voter.nickname);
    }
    const myVote = room.activeQuestion.votes[room.youId] ?? null;
    return { askerPlayer, byVote, myVote };
  }, [room.activeQuestion, room.players, room.youId]);

  // Estatísticas do palpite ativo
  const activeGuessStats = useMemo(() => {
    if (!room.activeGuess) return null;
    const guesser = room.players.find((p) => p.id === room.activeGuess?.guesserId);
    const correctVoters: string[] = [];
    const wrongVoters: string[] = [];
    for (const [playerId, verdict] of Object.entries(room.activeGuess.votes)) {
      const voter = room.players.find((p) => p.id === playerId);
      if (!voter) continue;
      if (verdict === 'correct') correctVoters.push(voter.nickname);
      else wrongVoters.push(voter.nickname);
    }
    const eligibleCount = Math.max(
      1,
      room.players.filter((p) => p.id !== room.activeGuess?.guesserId && p.connected).length
    );
    const myVerdict = room.activeGuess.votes[room.youId] ?? null;
    return { guesser, correctVoters, wrongVoters, eligibleCount, myVerdict };
  }, [room.activeGuess, room.players, room.youId]);

  const urgentTimer = secondsLeft !== null && secondsLeft <= 10;

  // Alerta contextual no celular quando usuário está fora da aba Mesa e há ação pendente
  const mobilePendingNotice = useMemo(() => {
    if (mobileTab === 'table') return null;
    if (
      room.activeGuess &&
      room.activeGuess.guesserId !== room.youId &&
      !activeGuessStats?.myVerdict
    ) {
      return `🎯 ${room.activeGuess.guesserName} chutou um palpite! Toque para julgar`;
    }
    if (
      room.activeQuestion &&
      room.activeQuestion.askerId !== room.youId &&
      !activeQuestionStats?.myVote
    ) {
      return `❓ ${room.activeQuestion.askerName} fez uma pergunta! Toque para votar`;
    }
    if (isMyTurn) {
      return '⚡ É a sua vez! Voltar para a Mesa';
    }
    return null;
  }, [
    mobileTab,
    room.activeGuess,
    room.activeQuestion,
    room.youId,
    activeGuessStats?.myVerdict,
    activeQuestionStats?.myVote,
    isMyTurn,
  ]);

  const historyListContent = (
    <section className="zine-card rounded-2xl p-4">
      <h3 className="mb-3 font-display text-base font-extrabold">
        Histórico de Perguntas ({room.questionHistory.length})
      </h3>
      {room.questionHistory.length === 0 ? (
        <p className="py-6 text-center text-xs text-[var(--ink-muted)]">
          As perguntas anteriores desta rodada aparecem aqui com seus placares.
        </p>
      ) : (
        <ul className="max-h-[60dvh] space-y-2.5 overflow-y-auto pr-1 lg:max-h-[420px]">
          {room.questionHistory.map((item) => (
            <li
              key={item.id}
              className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-3"
            >
              <span className="font-mono text-[10px] font-bold uppercase text-[var(--cobalt-text)]">
                {item.askerName}
              </span>
              <p className="mt-0.5 text-xs font-bold sm:text-sm">{item.text}</p>
              <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px] font-extrabold">
                <span className="rounded border border-[#141413] bg-[var(--lime)] px-1.5 py-0.5 text-[#141413]">
                  Sim: {item.summary.yes}
                </span>
                <span className="rounded border border-[#141413] bg-[var(--coral)] px-1.5 py-0.5 text-[#141413]">
                  Não: {item.summary.no}
                </span>
                <span className="rounded border border-[#141413] bg-[var(--sticker)] px-1.5 py-0.5 text-[#141413]">
                  Depende: {item.summary.maybe}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );

  return (
    <main className="relative mx-auto max-w-7xl px-3 py-3 pb-24 sm:px-6 sm:py-5 lg:pb-8">
      {/* Reações flutuantes */}
      <div className="pointer-events-none fixed bottom-20 left-3 z-40 flex flex-col gap-2 sm:left-6 lg:bottom-5">
        {reactions.map((rx) => (
          <div
            key={rx.id}
            className="animate-reaction-float inline-flex items-center gap-2 rounded-full border-2 border-[#141413] bg-[var(--sticker)] px-3 py-1.5 text-xs font-extrabold text-[#141413] shadow-[3px_3px_0_var(--shadow)]"
          >
            <span className="text-base">{rx.emoji}</span>
            <span>{rx.playerName}:</span>
            <span>{rx.label}</span>
          </div>
        ))}
      </div>

      {/* Banner de celebração quando alguém acerta */}
      {celebration && (
        <div className="mb-3 flex items-center justify-between gap-3 rounded-2xl border-2 border-[#141413] bg-[var(--lime)] px-3.5 py-2.5 text-[#141413] shadow-[4px_4px_0_var(--shadow)] animate-pop-in sm:mb-4 sm:px-4 sm:py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            {celebration.identityImage ? (
              <IdentityPhoto
                src={celebration.identityImage}
                alt={celebration.identity}
                className="h-11 w-11 shrink-0 rounded-xl"
              />
            ) : (
              <Trophy className="h-6 w-6 shrink-0" />
            )}
            <p className="font-display text-sm font-extrabold leading-tight sm:text-lg">
              🎉 {celebration.playerName} descobriu em {celebration.rank}º lugar! Era{' '}
              <span className="underline decoration-2">&ldquo;{celebration.identity}&rdquo;</span>!
            </p>
          </div>
          <Sparkles className="hidden h-5 w-5 shrink-0 sm:block" />
        </div>
      )}

      {/* Barra superior do Turno */}
      <section className="zine-card mb-3.5 rounded-2xl p-3 sm:mb-5 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          {/* Quem está na vez */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {currentTurnPlayer && (
              <PlayerAvatar avatarId={currentTurnPlayer.avatarId} size={40} />
            )}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded border border-[var(--border)] bg-[var(--surface-alt)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                  R#{room.roundNumber}
                </span>
                {isMyTurn ? (
                  <span className="rounded border border-[#141413] bg-[var(--lime)] px-1.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#141413]">
                    Sua vez!
                  </span>
                ) : (
                  <span className="font-mono text-[10px] font-bold uppercase text-[var(--ink-muted)]">
                    Na vez
                  </span>
                )}
              </div>
              <h1
                data-testid="turn-banner"
                className="truncate font-display text-base font-extrabold leading-tight sm:text-2xl"
              >
                {isMyTurn
                  ? 'Sua vez de perguntar ou chutar!'
                  : `Vez de ${currentTurnPlayer?.nickname ?? '...'}`}
              </h1>
            </div>
          </div>

          {/* Cronômetro + Ações */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <div
              className={`flex min-h-[38px] items-center gap-1.5 rounded-xl border-2 px-2.5 py-1 font-mono text-xs font-extrabold sm:px-3 sm:py-2 sm:text-sm ${
                room.activeGuess
                  ? 'border-[#141413] bg-[var(--sticker)] text-[#141413]'
                  : urgentTimer
                    ? 'animate-pulse border-[#141413] bg-[var(--coral)] text-[#141413]'
                    : 'border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink)]'
              }`}
            >
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <span>
                {room.activeGuess
                  ? 'Julgando'
                  : secondsLeft !== null
                    ? formatSeconds(secondsLeft)
                    : '∞ Livre'}
              </span>
            </div>

            {room.settings.mode === 'deck' && (
              <button
                type="button"
                onClick={() => onOpenDeckBrowser(room.settings.categories[0] ?? null)}
                data-testid="game-browse-decks-btn"
                title="Ver personagens e resumos de todos os baralhos"
                className="zine-btn flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold sm:px-3 sm:text-sm"
              >
                <Layers className="h-4 w-4 text-[var(--cobalt-text)]" />
                <span className="hidden sm:inline">Baralhos</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setNotesDrawerOpen(true)}
              data-testid="open-notes-btn"
              className="zine-btn hidden min-h-[38px] items-center gap-1.5 rounded-xl bg-[var(--sticker)] px-3 py-2 text-xs font-extrabold text-[#141413] sm:text-sm lg:flex"
            >
              <NotebookPen className="h-4 w-4" />
              <span>Minhas Pistas</span>
              {notes.count > 0 && (
                <span className="rounded-full bg-[#141413] px-1.5 py-0.5 font-mono text-[10px] text-[var(--lime)]">
                  {notes.count}
                </span>
              )}
            </button>

            {(isMyTurn || isHost) && !room.activeGuess && (
              <button
                type="button"
                onClick={onEndTurn}
                data-testid="pass-turn-btn"
                className="zine-btn flex min-h-[38px] items-center gap-1 rounded-xl bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold sm:px-3 sm:text-sm"
              >
                <SkipForward className="h-4 w-4" />
                <span>{isMyTurn ? 'Passar' : 'Pular'}</span>
              </button>
            )}

            {isHost &&
              (!confirmEndRound ? (
                <button
                  type="button"
                  onClick={() => setConfirmEndRound(true)}
                  data-testid="end-round-btn"
                  title="Encerrar rodada"
                  className="zine-btn flex min-h-[38px] items-center gap-1 rounded-xl bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold hover:bg-[var(--coral)] hover:text-[#141413] sm:px-3 sm:text-sm"
                >
                  <Flag className="h-4 w-4" />
                  <span className="hidden sm:inline">Encerrar rodada</span>
                  <span className="sm:hidden">Fim</span>
                </button>
              ) : (
                <div className="flex items-center gap-1 rounded-xl border-2 border-[#141413] bg-[var(--coral)] p-1 text-[#141413]">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmEndRound(false);
                      onEndRound();
                    }}
                    data-testid="confirm-end-round-btn"
                    className="rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-extrabold text-[var(--lime)]"
                  >
                    Confirmar fim
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmEndRound(false)}
                    className="rounded-lg p-1 hover:bg-black/10"
                    aria-label="Cancelar"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Alerta contextual no celular quando fora da aba Mesa */}
      {mobilePendingNotice && (
        <button
          type="button"
          onClick={() => setMobileTab('table')}
          className="mb-3 flex w-full items-center justify-between gap-2 rounded-xl border-2 border-[#141413] bg-[var(--lime)] px-3.5 py-2.5 text-left text-xs font-extrabold text-[#141413] shadow-[3px_3px_0_var(--shadow)] animate-pop-in lg:hidden"
        >
          <span className="flex items-center gap-2">
            <BellRing className="h-4 w-4 shrink-0" />
            <span>{mobilePendingNotice}</span>
          </span>
          <span className="shrink-0 font-mono">IR →</span>
        </button>
      )}

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Coluna Principal (Ações + Mesa de Jogadores + Tabuleiro Cara a Cara) */}
        <div
          className={`min-w-0 space-y-4 sm:space-y-5 lg:col-span-8 ${
            mobileTab === 'table' || mobileTab === 'board' ? 'block' : 'hidden lg:block'
          }`}
        >
          {/* Painel Central da Jogada Atual (sempre visível na aba Mesa no mobile e no topo no desktop) */}
          <section
            className={`zine-card rounded-2xl p-3.5 sm:p-5 ${
              mobileTab === 'board' ? 'hidden lg:block' : 'block'
            }`}
          >
            {/* 1) Se há PALPITE em validação */}
            {room.activeGuess && activeGuessStats ? (
              <div className="space-y-3.5 sm:space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#141413] bg-[var(--coral)] px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase text-[#141413]">
                    <Target className="h-3.5 w-3.5" /> Validação de Palpite
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--ink-muted)]">
                    Votos:{' '}
                    {activeGuessStats.correctVoters.length + activeGuessStats.wrongVoters.length}/
                    {activeGuessStats.eligibleCount}
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex flex-col justify-center rounded-xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3.5">
                    <span className="font-mono text-[11px] font-bold uppercase text-[var(--ink-muted)]">
                      {room.activeGuess.guesserName} chutou:
                    </span>
                    <p className="mt-1 font-display text-xl font-extrabold sm:text-2xl">
                      &ldquo;{room.activeGuess.guessText}&rdquo;
                    </p>
                  </div>

                  {/* Somente os OUTROS jogadores veem foto + identidade + resumo para comparar */}
                  {room.activeGuess.guesserId !== room.youId ? (
                    <div className="forehead-sticker flex items-center gap-3 rounded-xl p-3">
                      {activeGuessStats.guesser?.identityImage && (
                        <IdentityPhoto
                          src={activeGuessStats.guesser.identityImage}
                          alt={activeGuessStats.guesser.identity || ''}
                          className="h-16 w-16 shrink-0"
                          onZoom={() =>
                            setZoomPhoto({
                              name: activeGuessStats.guesser?.identity || '',
                              imageUrl: activeGuessStats.guesser?.identityImage,
                              subtitle: activeGuessStats.guesser?.identityCategory,
                              bio: activeGuessStats.guesser?.identityBio,
                            })
                          }
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <span className="font-mono text-[10px] font-bold uppercase opacity-75">
                          Na testa de {room.activeGuess.guesserName}:
                        </span>
                        <p className="mt-0.5 font-display text-lg font-extrabold leading-tight sm:text-2xl">
                          {activeGuessStats.guesser?.identity}
                        </p>
                        {activeGuessStats.guesser?.identityBio && (
                          <div className="mt-1.5">
                            <BioInfoButton
                              name={activeGuessStats.guesser.identity || ''}
                              bio={activeGuessStats.guesser.identityBio}
                              imageUrl={activeGuessStats.guesser.identityImage}
                              subtitle={activeGuessStats.guesser.identityCategory}
                              align="left"
                              onOpenModal={setZoomPhoto}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="secret-sticker flex flex-col justify-center rounded-xl p-3.5">
                      <span className="font-mono text-[11px] font-bold uppercase">
                        Momento da verdade...
                      </span>
                      <p className="mt-1 font-display text-base font-extrabold sm:text-lg">
                        A mesa está votando se você acertou!
                      </p>
                    </div>
                  )}
                </div>

                {room.activeGuess.tieDetected && (
                  <div className="flex items-center gap-2 rounded-xl border-2 border-[#141413] bg-[var(--sticker)] px-3.5 py-2 text-xs font-extrabold text-[#141413]">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    <span>
                      Deu empate nos votos! Combinem na call e alguém troque o voto para desempatar.
                    </span>
                  </div>
                )}

                {room.activeGuess.guesserId !== room.youId ? (
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => onVoteGuess('correct')}
                      data-testid="vote-guess-correct"
                      className={`zine-btn flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl px-3 py-3 font-display text-base font-extrabold sm:text-lg ${
                        activeGuessStats.myVerdict === 'correct'
                          ? 'bg-[var(--lime)] text-[#141413] ring-2 ring-[#141413]'
                          : 'bg-[var(--surface-alt)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#141413]'
                      }`}
                    >
                      <Check className="h-5 w-5 stroke-[3]" />
                      <span>Acertou! ({activeGuessStats.correctVoters.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onVoteGuess('wrong')}
                      data-testid="vote-guess-wrong"
                      className={`zine-btn flex min-h-[52px] items-center justify-center gap-1.5 rounded-xl px-3 py-3 font-display text-base font-extrabold sm:text-lg ${
                        activeGuessStats.myVerdict === 'wrong'
                          ? 'bg-[var(--coral)] text-[#141413] ring-2 ring-[#141413]'
                          : 'bg-[var(--surface-alt)] text-[var(--ink)] hover:bg-[var(--coral)] hover:text-[#141413]'
                      }`}
                    >
                      <X className="h-5 w-5 stroke-[3]" />
                      <span>Errou! ({activeGuessStats.wrongVoters.length})</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                    <span className="rounded-lg border border-[#141413] bg-[var(--lime)] px-2.5 py-1 text-[#141413]">
                      Acertou: {activeGuessStats.correctVoters.length}
                    </span>
                    <span className="rounded-lg border border-[#141413] bg-[var(--coral)] px-2.5 py-1 text-[#141413]">
                      Errou: {activeGuessStats.wrongVoters.length}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3.5 sm:space-y-4">
                {/* 2) Pergunta ativa + Faixa "Quem está na testa de quem perguntou + Quem é?" + Placar */}
                {room.activeQuestion && activeQuestionStats && (
                  <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3.5 animate-pop-in sm:p-4">
                    {/* Faixa de referência rápida para quem vai votar (NUNCA aparece para quem perguntou!) */}
                    {room.activeQuestion.askerId !== room.youId &&
                      activeQuestionStats.askerPlayer?.identity && (
                        <div
                          data-testid="question-asker-reference"
                          className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#141413] bg-[var(--sticker)] px-3 py-2 text-[#141413]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {activeQuestionStats.askerPlayer.identityImage && (
                              <IdentityPhoto
                                src={activeQuestionStats.askerPlayer.identityImage}
                                alt={activeQuestionStats.askerPlayer.identity}
                                className="h-10 w-10 shrink-0 rounded-lg"
                                onZoom={() =>
                                  setZoomPhoto({
                                    name: activeQuestionStats.askerPlayer?.identity || '',
                                    imageUrl: activeQuestionStats.askerPlayer?.identityImage,
                                    subtitle: activeQuestionStats.askerPlayer?.identityCategory,
                                    bio: activeQuestionStats.askerPlayer?.identityBio,
                                  })
                                }
                              />
                            )}
                            <div className="min-w-0">
                              <span className="block font-mono text-[9px] font-bold uppercase opacity-75">
                                Na testa de {activeQuestionStats.askerPlayer.nickname}:
                              </span>
                              <p className="truncate font-display text-sm font-extrabold sm:text-base">
                                {activeQuestionStats.askerPlayer.identity}
                              </p>
                            </div>
                          </div>

                          <BioInfoButton
                            name={activeQuestionStats.askerPlayer.identity}
                            bio={activeQuestionStats.askerPlayer.identityBio}
                            imageUrl={activeQuestionStats.askerPlayer.identityImage}
                            subtitle={activeQuestionStats.askerPlayer.identityCategory}
                            align="right"
                            onOpenModal={setZoomPhoto}
                            testId="question-who-is-btn"
                          />
                        </div>
                      )}

                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase text-[var(--cobalt-text)] sm:text-[11px]">
                        Pergunta da vez • {room.activeQuestion.askerName}
                      </span>
                      <p
                        data-testid="active-question-text"
                        className="mt-1 font-display text-lg font-extrabold leading-snug sm:text-2xl"
                      >
                        &ldquo;{room.activeQuestion.text}&rdquo;
                      </p>
                    </div>

                    {/* Placar dos votos em tempo real */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      <div
                        data-testid="tally-yes"
                        className="rounded-xl border-2 border-[#141413] bg-[var(--lime)] px-2 py-2 text-center text-[#141413] sm:px-3"
                      >
                        <div className="font-mono text-lg font-extrabold sm:text-xl">
                          {activeQuestionStats.byVote.yes.length}
                        </div>
                        <div className="text-[10px] font-extrabold uppercase sm:text-[11px]">Sim</div>
                        {activeQuestionStats.byVote.yes.length > 0 && (
                          <div className="mt-0.5 truncate text-[10px] font-bold opacity-80">
                            {activeQuestionStats.byVote.yes.join(', ')}
                          </div>
                        )}
                      </div>

                      <div
                        data-testid="tally-no"
                        className="rounded-xl border-2 border-[#141413] bg-[var(--coral)] px-2 py-2 text-center text-[#141413] sm:px-3"
                      >
                        <div className="font-mono text-lg font-extrabold sm:text-xl">
                          {activeQuestionStats.byVote.no.length}
                        </div>
                        <div className="text-[10px] font-extrabold uppercase sm:text-[11px]">Não</div>
                        {activeQuestionStats.byVote.no.length > 0 && (
                          <div className="mt-0.5 truncate text-[10px] font-bold opacity-80">
                            {activeQuestionStats.byVote.no.join(', ')}
                          </div>
                        )}
                      </div>

                      <div
                        data-testid="tally-maybe"
                        className="rounded-xl border-2 border-[#141413] bg-[var(--sticker)] px-2 py-2 text-center text-[#141413] sm:px-3"
                      >
                        <div className="font-mono text-lg font-extrabold sm:text-xl">
                          {activeQuestionStats.byVote.maybe.length}
                        </div>
                        <div className="text-[10px] font-extrabold uppercase sm:text-[11px]">
                          Depende
                        </div>
                        {activeQuestionStats.byVote.maybe.length > 0 && (
                          <div className="mt-0.5 truncate text-[10px] font-bold opacity-80">
                            {activeQuestionStats.byVote.maybe.join(', ')}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Botões grandes de votação para TODOS os outros jogadores */}
                    {room.activeQuestion.askerId !== room.youId && (
                      <div className="mt-3.5">
                        <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                          Seu voto:
                        </p>
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => onVoteQuestion('yes')}
                            data-testid="vote-yes-btn"
                            className={`zine-btn flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 font-display text-xs font-extrabold sm:flex-row sm:gap-2 sm:text-base ${
                              activeQuestionStats.myVote === 'yes'
                                ? 'bg-[var(--lime)] text-[#141413]'
                                : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#141413]'
                            }`}
                          >
                            <ThumbsUp className="h-4 w-4" />
                            <span>Sim</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onVoteQuestion('no')}
                            data-testid="vote-no-btn"
                            className={`zine-btn flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 font-display text-xs font-extrabold sm:flex-row sm:gap-2 sm:text-base ${
                              activeQuestionStats.myVote === 'no'
                                ? 'bg-[var(--coral)] text-[#141413]'
                                : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--coral)] hover:text-[#141413]'
                            }`}
                          >
                            <ThumbsDown className="h-4 w-4" />
                            <span>Não</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onVoteQuestion('maybe')}
                            data-testid="vote-maybe-btn"
                            className={`zine-btn flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2 font-display text-xs font-extrabold sm:flex-row sm:gap-2 sm:text-base ${
                              activeQuestionStats.myVote === 'maybe'
                                ? 'bg-[var(--sticker)] text-[#141413]'
                                : 'bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--sticker)] hover:text-[#141413]'
                            }`}
                          >
                            <HelpCircle className="h-4 w-4" />
                            <span>Depende</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3) Controles do jogador da vez */}
                {isMyTurn ? (
                  !guessModeOpen ? (
                    <div className="space-y-2.5 sm:space-y-3">
                      <form onSubmit={handleAsk} className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          maxLength={180}
                          value={questionText}
                          onChange={(e) => setQuestionText(e.target.value)}
                          placeholder="Pergunta de Sim/Não (ex: Sou brasileiro?)"
                          data-testid="question-input"
                          className="zine-input min-h-[48px] w-full rounded-xl px-3.5 py-2.5 text-base font-semibold"
                        />
                        <button
                          type="submit"
                          disabled={questionText.trim().length < 2}
                          data-testid="send-question-btn"
                          className="zine-btn flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--cobalt)] px-5 py-2.5 font-display text-base font-extrabold text-white"
                        >
                          <Send className="h-4 w-4" />
                          <span>Perguntar</span>
                        </button>
                      </form>

                      <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                        <button
                          type="button"
                          onClick={handleVoiceQuestion}
                          data-testid="voice-question-btn"
                          className="zine-btn flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-alt)] px-3 py-2 text-xs font-extrabold sm:px-4 sm:text-sm"
                        >
                          <Mic className="h-4 w-4 shrink-0 text-[var(--cobalt-text)]" />
                          <span>Perguntei na call</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setGuessModeOpen(true)}
                          data-testid="open-guess-btn"
                          className="zine-btn flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--coral)] px-3 py-2 font-display text-xs font-extrabold text-[#141413] sm:px-4 sm:text-sm"
                        >
                          <Target className="h-4 w-4 shrink-0" />
                          <span>Arriscar Palpite!</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-xl border-2 border-[#141413] bg-[var(--coral-soft)] p-3.5 animate-pop-in sm:p-4">
                      <div className="mb-2.5 flex items-center justify-between">
                        <h3 className="flex items-center gap-1.5 font-display text-base font-extrabold sm:text-lg">
                          <Target className="h-5 w-5 text-[var(--coral)]" />
                          <span>Quem você acha que é?</span>
                        </h3>
                        <button
                          type="button"
                          onClick={() => setGuessModeOpen(false)}
                          className="rounded-lg p-1.5 hover:bg-black/10"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <form onSubmit={handleGuessSubmit} className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          maxLength={80}
                          value={guessText}
                          onChange={(e) => setGuessText(e.target.value)}
                          placeholder="Digite o nome da sua identidade..."
                          data-testid="guess-input"
                          className="zine-input min-h-[48px] w-full rounded-xl px-3.5 py-2.5 text-base font-bold"
                        />
                        <button
                          type="submit"
                          disabled={guessText.trim().length < 1}
                          data-testid="submit-guess-btn"
                          className="zine-btn flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-5 py-2.5 font-display text-base font-extrabold text-[#141413]"
                        >
                          <Check className="h-4 w-4 stroke-[3]" />
                          <span>Chutar!</span>
                        </button>
                      </form>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={handleVoiceGuess}
                          className="text-xs font-bold text-[var(--cobalt-text)] hover:underline"
                        >
                          🎙️ Já falei na call (abrir votação)
                        </button>
                        <span className="text-[11px] text-[var(--ink-muted)]">
                          Errou? Passa a vez!
                        </span>
                      </div>
                    </div>
                  )
                ) : (
                  !room.activeQuestion && (
                    <div className="flex flex-col items-center justify-center py-3 text-center">
                      <p className="font-display text-base font-bold sm:text-lg">
                        Aguardando{' '}
                        <span className="text-[var(--cobalt-text)]">
                          {currentTurnPlayer?.nickname}
                        </span>{' '}
                        perguntar ou chutar...
                      </p>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {me?.status === 'guessed'
                          ? 'Você já acertou! Continue votando nas perguntas da galera.'
                          : 'Use o Tabuleiro para ir abaixando quem você já eliminou!'}
                      </p>
                    </div>
                  )
                )}
              </div>
            )}
          </section>

          {/* Alternador Desktop: Mesa dos Jogadores <-> Tabuleiro (Cara a Cara) */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={() => setDesktopMainTab('players')}
              data-testid="desktop-tab-players"
              className={`zine-btn flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-extrabold ${
                desktopMainTab === 'players'
                  ? 'bg-[var(--lime)] text-[#141413]'
                  : 'bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              <Users className="h-4 w-4" />
              <span>Mesa dos Jogadores ({room.players.length})</span>
            </button>

            <button
              type="button"
              onClick={() => setDesktopMainTab('board')}
              data-testid="desktop-tab-board"
              className={`zine-btn flex items-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-extrabold ${
                desktopMainTab === 'board'
                  ? 'bg-[var(--lime)] text-[#141413]'
                  : 'bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              <Grid2x2 className="h-4 w-4" />
              <span>
                Tabuleiro Cara a Cara
                {activeBoardCardTotal > 0 ? ` (${activeBoardCardTotal} cartas)` : ''}
              </span>
            </button>
          </div>

          {/* A) Grid de Jogadores com FOTOS + Etiquetas + Botão "Quem é?" */}
          <section
            className={`${
              mobileTab === 'table' ? 'block' : 'hidden'
            } ${desktopMainTab === 'players' ? 'lg:block' : 'lg:hidden'}`}
          >
            <div className="mb-2.5 flex items-center justify-between sm:mb-3">
              <h2 className="font-display text-lg font-extrabold sm:text-xl">
                Mesa dos Jogadores ({room.players.length})
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--ink-muted)]">
                {room.players.filter((p) => p.status === 'guessed').length}/{room.players.length}{' '}
                descobriram
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-4 xl:grid-cols-3">
              {room.players.map((p, idx) => {
                const isMe = p.id === room.youId;
                const isTurn = p.id === room.currentTurnPlayerId;
                const isGuessed = p.status === 'guessed';
                const tiltClass = idx % 2 === 0 ? '-rotate-1' : 'rotate-1';

                return (
                  <article
                    key={p.id}
                    data-testid={isMe ? 'player-card-self' : `player-card-other-${idx}`}
                    className={`zine-card relative flex flex-col justify-between rounded-2xl p-2.5 sm:p-3.5 ${
                      isTurn ? 'ring-4 ring-[var(--lime)]' : ''
                    }`}
                  >
                    {/* Foto + Etiqueta "na testa" */}
                    <div className="mb-2.5 space-y-2 sm:mb-3">
                      {isMe && !isGuessed ? (
                        <div
                          data-testid="self-forehead-sticker"
                          className="secret-sticker flex aspect-[4/3] flex-col items-center justify-center rounded-xl px-2 py-3 text-center"
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--lime)] bg-black/30 sm:h-12 sm:w-12">
                            <EyeOff className="h-5 w-5 sm:h-6 sm:w-6" />
                          </div>
                          <span className="mt-2 font-mono text-[9px] font-bold uppercase tracking-wider sm:text-[10px]">
                            Sua testa
                          </span>
                          <p className="mt-0.5 font-display text-xs font-extrabold leading-tight sm:text-sm">
                            ??? — Só você não sabe
                          </p>
                        </div>
                      ) : (
                        <>
                          {p.identityImage && (
                            <IdentityPhoto
                              src={p.identityImage}
                              alt={p.identity || 'Personagem'}
                              className="aspect-[4/3] w-full"
                              onZoom={() =>
                                setZoomPhoto({
                                  name: p.identity || '',
                                  imageUrl: p.identityImage,
                                  subtitle: p.identityCategory || `Na testa de ${p.nickname}`,
                                  bio: p.identityBio,
                                })
                              }
                            />
                          )}
                          <div
                            data-testid={
                              isMe ? 'self-forehead-revealed' : 'other-forehead-sticker'
                            }
                            className={`forehead-sticker ${tiltClass} rounded-xl px-2 py-2 text-center sm:px-3 sm:py-2.5 ${
                              isGuessed ? '!bg-[var(--lime)]' : ''
                            }`}
                          >
                            <span className="block truncate font-mono text-[9px] font-bold uppercase tracking-wider opacity-75 sm:text-[10px]">
                              {isGuessed
                                ? `🏆 Descobriu em ${p.guessRank}º`
                                : p.identityCategory || 'Na testa'}
                            </span>
                            <p className="mt-0.5 break-words font-display text-sm font-extrabold leading-tight sm:text-base">
                              {p.identity}
                            </p>
                            {p.identityBio && (
                              <div className="mt-1.5 flex justify-center">
                                <BioInfoButton
                                  name={p.identity || ''}
                                  bio={p.identityBio}
                                  imageUrl={p.identityImage}
                                  subtitle={p.identityCategory}
                                  onOpenModal={setZoomPhoto}
                                  testId={isMe ? 'self-who-is-btn' : 'other-who-is-btn'}
                                />
                              </div>
                            )}
                          </div>
                        </>
                      )}
                    </div>

                    {/* Rodapé compacto do jogador */}
                    <div className="flex items-center justify-between gap-1.5 border-t border-[var(--border-soft)] pt-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <PlayerAvatar avatarId={p.avatarId} size={34} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="truncate font-display text-xs font-extrabold sm:text-sm">
                              {p.nickname}
                            </span>
                            {isMe && (
                              <span className="rounded bg-[var(--cobalt)] px-1 py-0.5 text-[8px] font-bold uppercase text-white sm:text-[9px]">
                                você
                              </span>
                            )}
                            {p.isHost && (
                              <Crown className="h-3 w-3 shrink-0 text-amber-500" />
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-1 text-[10px] font-semibold text-[var(--ink-muted)]">
                            {isTurn && !isGuessed && (
                              <span className="rounded border border-[#141413] bg-[var(--lime)] px-1 text-[9px] font-extrabold text-[#141413]">
                                VEZ
                              </span>
                            )}
                            <span>{p.questionsAsked}p</span>
                          </div>
                        </div>
                      </div>

                      {!p.connected && (
                        <span
                          title="Jogador desconectado"
                          className="rounded-md border border-[var(--coral)] p-1 text-[var(--coral)]"
                        >
                          <WifiOff className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* B) Tabuleiro Interativo Estilo Quem Sou Eu / Cara a Cara (abaixar & levantar) */}
          <div
            className={`${
              mobileTab === 'board' ? 'block' : 'hidden'
            } ${desktopMainTab === 'board' ? 'lg:block' : 'lg:hidden'}`}
          >
            <SuspectBoard
              roomCode={room.code}
              roundNumber={room.roundNumber}
              mode={room.settings.mode}
              activeCategoryIds={room.settings.categories}
              allDecks={allDecks}
              otherPlayers={otherPlayers}
              onOpenBioModal={setZoomPhoto}
            />
          </div>
        </div>

        {/* Coluna Lateral Desktop (Chat / Histórico) + Abas Mobile dedicadas */}
        <aside className="min-w-0 space-y-4 lg:col-span-4">
          <div className="hidden gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setDesktopSideTab('chat')}
              className={`zine-btn flex-1 rounded-xl px-3 py-2 text-xs font-extrabold ${
                desktopSideTab === 'chat'
                  ? 'bg-[var(--lime)] text-[#141413]'
                  : 'bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              Chat & Reações
            </button>
            <button
              type="button"
              onClick={() => setDesktopSideTab('history')}
              className={`zine-btn flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold ${
                desktopSideTab === 'history'
                  ? 'bg-[var(--lime)] text-[#141413]'
                  : 'bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              <History className="h-3.5 w-3.5" />
              <span>Perguntas ({room.questionHistory.length})</span>
            </button>
          </div>

          <div
            className={`${
              mobileTab === 'chat' ? 'block' : 'hidden'
            } ${desktopSideTab === 'chat' ? 'lg:block' : 'lg:hidden'}`}
          >
            <ChatPanel
              messages={room.chat}
              youId={room.youId}
              onSendChat={onSendChat}
              onSendReaction={onSendReaction}
              fullHeightMobile
            />
          </div>

          <div
            className={`${
              mobileTab === 'history' ? 'block' : 'hidden'
            } ${desktopSideTab === 'history' ? 'lg:block' : 'lg:hidden'}`}
          >
            {historyListContent}
          </div>

          <div className={mobileTab === 'notes' ? 'block lg:hidden' : 'hidden'}>
            <section className="zine-card overflow-hidden rounded-2xl">
              <div className="border-b-2 border-[var(--border)] bg-[var(--sticker)] px-4 py-3 text-[#141413]">
                <h2 className="flex items-center gap-2 font-display text-lg font-extrabold">
                  <NotebookPen className="h-5 w-5" />
                  <span>Minhas Anotações</span>
                </h2>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] font-bold opacity-80">
                  <Lock className="h-3 w-3" /> Privado — salvo só no seu celular
                </p>
              </div>
              <div className="p-4">
                <NotesEditor
                  clues={notes.clues}
                  freeText={notes.freeText}
                  setFreeText={notes.setFreeText}
                  addClue={notes.addClue}
                  removeClue={notes.removeClue}
                  clearAll={notes.clearAll}
                />
              </div>
            </section>
          </div>
        </aside>
      </div>

      {/* Barra de navegação fixa no polegar para celular (5 abas: Mesa, Tabuleiro, Chat, Perg., Pistas) */}
      <nav
        aria-label="Navegação da partida"
        data-testid="mobile-bottom-nav"
        className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-[var(--border)] bg-[var(--surface-glass)] px-1.5 pt-1.5 pb-safe backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1">
          {(
            [
              {
                id: 'table' as MobileTab,
                label: 'Mesa',
                icon: LayoutGrid,
                badge: mobilePendingNotice ? '!' : null,
                badgeCoral: Boolean(mobilePendingNotice),
              },
              {
                id: 'board' as MobileTab,
                label: 'Tabuleiro',
                icon: Grid2x2,
                badge: null,
                badgeCoral: false,
              },
              {
                id: 'chat' as MobileTab,
                label: 'Chat',
                icon: MessageSquare,
                badge: unreadChat > 0 ? String(unreadChat) : null,
                badgeCoral: true,
              },
              {
                id: 'history' as MobileTab,
                label: 'Perg.',
                icon: History,
                badge: room.questionHistory.length > 0 ? String(room.questionHistory.length) : null,
                badgeCoral: false,
              },
              {
                id: 'notes' as MobileTab,
                label: 'Pistas',
                icon: NotebookPen,
                badge: notes.count > 0 ? String(notes.count) : null,
                badgeCoral: false,
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileTab(tab.id)}
                data-testid={`mobile-tab-${tab.id}`}
                className={`relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-0.5 py-1 text-[10px] font-extrabold transition ${
                  active
                    ? 'border-[#141413] bg-[var(--lime)] text-[#141413] shadow-[2px_2px_0_var(--shadow)]'
                    : 'border-transparent text-[var(--ink-muted)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`absolute right-1 top-0.5 flex min-w-[16px] items-center justify-center rounded-full border border-[#141413] px-1 font-mono text-[9px] font-extrabold ${
                      tab.badgeCoral
                        ? 'bg-[var(--coral)] text-[#141413]'
                        : 'bg-[var(--sticker)] text-[#141413]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Drawer de anotações no Desktop */}
      <NotesDrawer
        open={notesDrawerOpen}
        onClose={() => setNotesDrawerOpen(false)}
        clues={notes.clues}
        freeText={notes.freeText}
        setFreeText={notes.setFreeText}
        addClue={notes.addClue}
        removeClue={notes.removeClue}
        clearAll={notes.clearAll}
      />

      {/* Modal de Foto Ampliada + Resumo ("Quem é?") */}
      <PhotoZoomModal photo={zoomPhoto} onClose={() => setZoomPhoto(null)} />
    </main>
  );
}
