import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { getSavedProfile, useGameSocket } from './hooks/useGameSocket';
import { useDecks } from './hooks/useDecks';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { LobbyView } from './components/LobbyView';
import { AssigningView } from './components/AssigningView';
import { GameView } from './components/GameView';
import { EndedView } from './components/EndedView';
import { DeckBrowserModal } from './components/DeckBrowserModal';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [deckBrowserOpen, setDeckBrowserOpen] = useState(false);
  const [deckBrowserInitialId, setDeckBrowserInitialId] = useState<string | null>(null);

  const {
    connected,
    room,
    clockOffsetMs,
    reactions,
    toasts,
    celebration,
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
  } = useGameSocket();

  const { decks: fullDecks, totalCards } = useDecks(connected);

  const savedProfile = useMemo(() => getSavedProfile(), []);
  const invitedRoomCode = useMemo(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      return (params.get('sala') || '').trim().toUpperCase();
    } catch {
      return '';
    }
  }, []);

  const openDeckBrowser = (deckId: string | null = null) => {
    setDeckBrowserInitialId(deckId);
    setDeckBrowserOpen(true);
  };

  const me = room?.players.find((p) => p.id === room.youId);
  const canHostToggleDecks = Boolean(room && room.phase === 'lobby' && me?.isHost);

  const handleToggleDeckCategory = (deckId: string) => {
    if (!room || !canHostToggleDecks) return;
    const exists = room.settings.categories.includes(deckId);
    const next = exists
      ? room.settings.categories.filter((id) => id !== deckId)
      : [...room.settings.categories, deckId];
    updateSettings({ categories: next });
  };

  const toastToneClass = (tone: 'info' | 'success' | 'error' | 'warn') => {
    if (tone === 'success') return 'bg-[var(--lime)] text-[#141413] border-[#141413]';
    if (tone === 'error') return 'bg-[var(--coral)] text-[#141413] border-[#141413]';
    if (tone === 'warn') return 'bg-[var(--sticker)] text-[#141413] border-[#141413]';
    return 'bg-[var(--surface)] text-[var(--ink)] border-[var(--border)]';
  };

  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        connected={connected}
        roomCode={room?.code}
        onLeaveRoom={room ? leaveRoom : undefined}
      />

      {/* Toasts */}
      <div className="pointer-events-none fixed right-3 top-14 z-50 flex w-[calc(100%-1.5rem)] max-w-xs flex-col gap-2 sm:right-5 sm:top-16">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start justify-between gap-2 rounded-xl border-2 px-3.5 py-2.5 shadow-[3px_3px_0_var(--shadow)] animate-pop-in ${toastToneClass(toast.tone)}`}
          >
            <div className="min-w-0">
              <p className="font-display text-sm font-extrabold leading-tight">{toast.title}</p>
              {toast.detail && (
                <p className="mt-0.5 text-xs font-medium opacity-90">{toast.detail}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Fechar aviso"
              className="shrink-0 rounded p-0.5 hover:bg-black/10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Telas do fluxo do jogo */}
      <div className="flex-1">
        {!room && (
          <HomeView
            initialNickname={savedProfile.nickname}
            initialAvatarId={savedProfile.avatarId}
            invitedRoomCode={invitedRoomCode}
            connected={connected}
            totalDeckCards={totalCards}
            onOpenDeckBrowser={openDeckBrowser}
            onCreateRoom={createRoom}
            onJoinRoom={joinRoom}
          />
        )}

        {room?.phase === 'lobby' && (
          <LobbyView
            room={room}
            onOpenDeckBrowser={openDeckBrowser}
            onUpdateSettings={updateSettings}
            onKickPlayer={kickPlayer}
            onStartGame={startGame}
            onSendChat={sendChat}
            onSendReaction={sendReaction}
          />
        )}

        {room?.phase === 'assigning' && (
          <AssigningView
            room={room}
            onSubmitIdentity={submitCustomIdentity}
            onEndRound={endRound}
          />
        )}

        {room?.phase === 'playing' && (
          <GameView
            room={room}
            allDecks={fullDecks}
            clockOffsetMs={clockOffsetMs}
            reactions={reactions}
            celebration={celebration}
            onOpenDeckBrowser={openDeckBrowser}
            onAskQuestion={askQuestion}
            onVoteQuestion={voteQuestion}
            onSubmitGuess={submitGuess}
            onVoteGuess={voteGuess}
            onEndTurn={endTurn}
            onEndRound={endRound}
            onSendChat={sendChat}
            onSendReaction={sendReaction}
          />
        )}

        {room?.phase === 'ended' && (
          <EndedView
            room={room}
            onPlayAgain={playAgain}
            onSendChat={sendChat}
            onSendReaction={sendReaction}
          />
        )}
      </div>

      {/* Modal visualizador dos baralhos prontos com nomes e fotos */}
      <DeckBrowserModal
        open={deckBrowserOpen}
        onClose={() => setDeckBrowserOpen(false)}
        decks={fullDecks}
        initialDeckId={deckBrowserInitialId}
        selectedCategories={room?.settings.categories}
        canToggleCategories={canHostToggleDecks}
        onToggleCategory={handleToggleDeckCategory}
      />
    </div>
  );
}

export default App;
