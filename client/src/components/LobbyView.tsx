import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Crown,
  Eye,
  Layers,
  Link2,
  PenTool,
  Play,
  Share2,
  Sparkles,
  UserMinus,
  Users,
  WifiOff,
} from 'lucide-react';
import { ClientRoomState, GameMode, RoomSettings, TurnDuration } from '../types';
import { PlayerAvatar } from '../data/avatars';
import { ChatPanel } from './ChatPanel';

interface LobbyViewProps {
  room: ClientRoomState;
  onOpenDeckBrowser: (deckId?: string | null) => void;
  onUpdateSettings: (settings: Partial<RoomSettings>) => void;
  onKickPlayer: (targetPlayerId: string) => void;
  onStartGame: () => void;
  onSendChat: (text: string) => void;
  onSendReaction: (reactionId: string) => void;
}

const TURN_OPTIONS: Array<{ value: TurnDuration; label: string; hint: string }> = [
  { value: 30, label: '30s', hint: 'Relâmpago' },
  { value: 60, label: '60s', hint: 'Clássico' },
  { value: 90, label: '90s', hint: 'Tranquilo' },
  { value: 0, label: 'Sem limite', hint: 'Ideal pra call' },
];

export function LobbyView({
  room,
  onOpenDeckBrowser,
  onUpdateSettings,
  onKickPlayer,
  onStartGame,
  onSendChat,
  onSendReaction,
}: LobbyViewProps) {
  const [copiedType, setCopiedType] = useState<'link' | 'code' | null>(null);

  const me = room.players.find((p) => p.id === room.youId);
  const isHost = Boolean(me?.isHost);
  const baseUrl = `${window.location.origin}${import.meta.env.BASE_URL || '/'}`;
  const inviteUrl = `${baseUrl}?sala=${encodeURIComponent(room.code)}`;
  const supportsWebShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copyText = async (text: string, type: 'link' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      window.setTimeout(() => setCopiedType(null), 2000);
    } catch {
      // ignore
    }
  };

  const shareNative = async () => {
    try {
      await navigator.share({
        title: 'Quem Sou Eu? — Versão de cria',
        text: `Cola na minha sala do Quem Sou Eu? Código: ${room.code}`,
        url: inviteUrl,
      });
    } catch {
      copyText(inviteUrl, 'link');
    }
  };

  const toggleCategory = (deckId: string) => {
    if (!isHost) return;
    const exists = room.settings.categories.includes(deckId);
    const next = exists
      ? room.settings.categories.filter((id) => id !== deckId)
      : [...room.settings.categories, deckId];
    onUpdateSettings({ categories: next });
  };

  const selectAllCategories = () => {
    if (!isHost) return;
    onUpdateSettings({ categories: room.decks.map((d) => d.id) });
  };

  const clearAllCategories = () => {
    if (!isHost) return;
    onUpdateSettings({ categories: [] });
  };

  const setMode = (mode: GameMode) => {
    if (!isHost) return;
    onUpdateSettings({ mode });
  };

  const canStart =
    room.players.length >= 2 &&
    (room.settings.mode === 'custom' || room.settings.categories.length > 0);

  return (
    <main className="mx-auto max-w-7xl px-3 py-4 pb-28 sm:px-6 sm:py-7 lg:pb-8">
      {/* Faixa de convite editorial */}
      <section className="zine-card mb-4 rounded-2xl p-3.5 sm:mb-6 sm:p-5">
        <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              Sala de Espera • Código de Convite
            </span>
            <div className="mt-1 flex flex-wrap items-center gap-2.5">
              <span
                data-testid="lobby-room-code"
                className="rounded-xl border-2 border-[#141413] bg-[var(--sticker)] px-3.5 py-1 font-mono text-2xl font-extrabold tracking-widest text-[#141413] shadow-[3px_3px_0_var(--shadow)] sm:px-4 sm:py-1.5 sm:text-3xl"
              >
                {room.code}
              </span>
              <span className="rounded-lg border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-bold">
                {room.players.length} / {room.settings.maxPlayers} jogadores
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {supportsWebShare && (
              <button
                type="button"
                onClick={shareNative}
                className="zine-btn flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-4 py-2 text-xs font-extrabold text-[#141413] sm:flex-none sm:text-sm"
              >
                <Share2 className="h-4 w-4" />
                <span>Compartilhar</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => copyText(inviteUrl, 'link')}
              className="zine-btn flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--cobalt)] px-4 py-2 text-xs font-bold text-white sm:flex-none sm:text-sm"
            >
              {copiedType === 'link' ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Link copiado!</span>
                </>
              ) : (
                <>
                  <Link2 className="h-4 w-4" />
                  <span>Copiar link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => copyText(room.code, 'code')}
              className="zine-btn flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-alt)] px-3 py-2 text-xs font-bold text-[var(--ink)] sm:text-sm"
            >
              {copiedType === 'code' ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Código</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Coluna Esquerda: Jogadores + Chat */}
        <div className="flex min-w-0 flex-col gap-4 sm:gap-6 lg:col-span-5">
          <section className="zine-card rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-lg font-extrabold sm:text-xl">
                <Users className="h-5 w-5 text-[var(--cobalt-text)]" />
                <span>Na mesa ({room.players.length})</span>
              </h2>
              {room.players.length < 2 && (
                <span className="rounded-md border border-[#141413] bg-[var(--coral-soft)] px-2 py-0.5 text-[11px] font-bold">
                  Falta +1 cria
                </span>
              )}
            </div>

            <ul className="space-y-2">
              {room.players.map((p) => (
                <li
                  key={p.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border-2 p-2.5 ${
                    p.id === room.youId
                      ? 'border-[var(--cobalt)] bg-[var(--surface-alt)]'
                      : 'border-[var(--border-soft)] bg-[var(--surface-alt)]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <PlayerAvatar avatarId={p.avatarId} size={40} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="truncate font-display text-base font-bold">
                          {p.nickname}
                        </span>
                        {p.id === room.youId && (
                          <span className="rounded bg-[var(--cobalt)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                            você
                          </span>
                        )}
                        {p.isHost && (
                          <span className="inline-flex items-center gap-1 rounded border border-[#141413] bg-[var(--lime)] px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-[#141413]">
                            <Crown className="h-3 w-3" /> Host
                          </span>
                        )}
                      </div>
                      {!p.connected && (
                        <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--coral)]">
                          <WifiOff className="h-3 w-3" /> Reconectando...
                        </span>
                      )}
                    </div>
                  </div>

                  {isHost && p.id !== room.youId && (
                    <button
                      type="button"
                      onClick={() => onKickPlayer(p.id)}
                      title={`Expulsar ${p.nickname}`}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-[var(--border-soft)] text-[var(--ink-muted)] transition hover:border-[#141413] hover:bg-[var(--coral)] hover:text-[#141413]"
                    >
                      <UserMinus className="h-4 w-4" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <ChatPanel
            messages={room.chat}
            youId={room.youId}
            onSendChat={onSendChat}
            onSendReaction={onSendReaction}
            compact
          />
        </div>

        {/* Coluna Direita: Configurações da Partida */}
        <section className="zine-card flex min-w-0 flex-col justify-between rounded-2xl p-4 sm:p-6 lg:col-span-7">
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt-text)]">
                  Regras da Mesa
                </span>
                <h2 className="font-display text-xl font-extrabold sm:text-2xl">
                  Configurações da Rodada
                </h2>
              </div>
              {!isHost && (
                <span className="rounded-lg border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-bold text-[var(--ink-muted)]">
                  Somente o Host altera
                </span>
              )}
            </div>

            {/* Modo de jogo */}
            <div className="mb-5">
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Modo de jogo
              </label>
              <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                <button
                  type="button"
                  disabled={!isHost}
                  onClick={() => setMode('deck')}
                  className={`rounded-xl border-2 p-3.5 text-left transition ${
                    room.settings.mode === 'deck'
                      ? 'border-[#141413] bg-[var(--lime)] text-[#141413] shadow-[3px_3px_0_var(--shadow)]'
                      : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--border)]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display text-base font-extrabold">
                    <Sparkles className="h-4 w-4" />
                    <span>Baralho Pronto (&ldquo;De Cria&rdquo;)</span>
                  </div>
                  <p className="mt-1 text-xs opacity-80">
                    Sorteio automático com fotos reais e {room.decks.length} categorias prontas.
                  </p>
                </button>

                <button
                  type="button"
                  disabled={!isHost}
                  onClick={() => setMode('custom')}
                  className={`rounded-xl border-2 p-3.5 text-left transition ${
                    room.settings.mode === 'custom'
                      ? 'border-[#141413] bg-[var(--lime)] text-[#141413] shadow-[3px_3px_0_var(--shadow)]'
                      : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--border)]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-display text-base font-extrabold">
                    <PenTool className="h-4 w-4" />
                    <span>Modo Livre (Raiz)</span>
                  </div>
                  <p className="mt-1 text-xs opacity-80">
                    Cada jogador escreve em segredo a identidade de outro amigo.
                  </p>
                </button>
              </div>
            </div>

            {/* Categorias do baralho + Botão de ver nomes e fotos */}
            {room.settings.mode === 'deck' && (
              <div className="mb-5">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                    Categorias ({room.settings.categories.length}/{room.decks.length} ativas)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDeckBrowser(null)}
                      data-testid="lobby-browse-all-decks-btn"
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--sticker)] px-2.5 py-1 text-xs font-extrabold text-[#141413]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Ver todos os nomes</span>
                    </button>
                    {isHost && (
                      <>
                        <button
                          type="button"
                          onClick={selectAllCategories}
                          className="text-xs font-bold text-[var(--cobalt-text)] hover:underline"
                        >
                          Todas
                        </button>
                        <button
                          type="button"
                          onClick={clearAllCategories}
                          data-testid="clear-categories-btn"
                          className="text-xs font-bold text-[var(--ink-muted)] hover:underline"
                        >
                          Limpar
                        </button>
                      </>
                    )}
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  {room.decks.map((deck) => {
                    const selected = room.settings.categories.includes(deck.id);
                    return (
                      <div
                        key={deck.id}
                        className={`flex flex-col justify-between gap-2 rounded-xl border-2 p-3 transition ${
                          selected
                            ? 'border-[var(--border)] bg-[var(--surface-alt)] shadow-[2px_2px_0_var(--shadow)]'
                            : 'border-[var(--border-soft)] bg-transparent opacity-65'
                        }`}
                      >
                        <button
                          type="button"
                          disabled={!isHost}
                          onClick={() => toggleCategory(deck.id)}
                          className="flex w-full items-start justify-between gap-2 text-left"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 font-display text-sm font-extrabold">
                              <span>{deck.emoji}</span>
                              <span className="truncate">{deck.name}</span>
                            </div>
                            <p className="mt-0.5 line-clamp-2 text-[11px] text-[var(--ink-muted)]">
                              {deck.description}
                            </p>
                          </div>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
                              selected
                                ? 'border-[#141413] bg-[var(--lime)] text-[#141413]'
                                : 'border-[var(--border-soft)]'
                            }`}
                          >
                            {selected && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                          </span>
                        </button>

                        <div className="flex items-center justify-between border-t border-[var(--border-soft)] pt-2">
                          <span className="font-mono text-[10px] font-bold text-[var(--ink-muted)]">
                            {deck.count} cartas com foto
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenDeckBrowser(deck.id)}
                            data-testid={`inspect-deck-${deck.id}`}
                            className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] bg-[var(--surface)] px-2 py-1 text-[11px] font-extrabold text-[var(--cobalt-text)] hover:border-[var(--border)]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Ver nomes & fotos</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tempo por turno & Máximo de jogadores */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  <Clock className="h-3.5 w-3.5" />
                  <span>Tempo por turno</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TURN_OPTIONS.map((opt) => {
                    const active = room.settings.turnDuration === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={!isHost}
                        onClick={() => onUpdateSettings({ turnDuration: opt.value })}
                        className={`min-h-[50px] rounded-xl border-2 px-3 py-2 text-left transition ${
                          active
                            ? 'border-[#141413] bg-[var(--sticker)] text-[#141413] shadow-[2px_2px_0_var(--shadow)]'
                            : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)]'
                        }`}
                      >
                        <span className="block font-mono text-sm font-bold">{opt.label}</span>
                        <span className="block text-[10px] opacity-80">{opt.hint}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  <Users className="h-3.5 w-3.5" />
                  <span>Máximo de jogadores</span>
                </label>
                <div className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--ink-muted)]">
                      Limite da sala
                    </span>
                    <span className="font-mono text-xl font-extrabold">
                      {room.settings.maxPlayers}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={Math.max(2, room.players.length)}
                    max={10}
                    disabled={!isHost}
                    value={room.settings.maxPlayers}
                    onChange={(e) =>
                      onUpdateSettings({ maxPlayers: Number(e.target.value) })
                    }
                    className="mt-2.5 w-full accent-[var(--cobalt)]"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-[var(--ink-muted)]">
                    <span>Mín 2</span>
                    <span>Máx 10</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Desktop */}
          <div className="mt-6 hidden border-t-2 border-[var(--border-soft)] pt-5 lg:block">
            {isHost ? (
              <div>
                <button
                  type="button"
                  disabled={!canStart}
                  onClick={onStartGame}
                  data-testid="start-game-btn"
                  className="zine-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-6 py-4 font-display text-xl font-extrabold text-[#141413]"
                >
                  <Play className="h-5 w-5 fill-current" />
                  <span>
                    {room.settings.mode === 'deck'
                      ? 'Sortear testas e começar!'
                      : 'Iniciar Modo Livre (Raiz)'}
                  </span>
                </button>
                {!canStart && (
                  <p className="mt-2 text-center text-xs font-semibold text-[var(--ink-muted)]">
                    {room.players.length < 2
                      ? 'Chame pelo menos mais 1 jogador para liberar a partida.'
                      : 'Marque pelo menos 1 categoria para sortear.'}
                  </p>
                )}
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-4 py-3.5 text-center text-sm font-bold text-[var(--ink-muted)]">
                Aguardando o Host iniciar a partida... Já prepara as perguntas! 🎙️
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Barra fixa inferior no celular para o Host começar sem precisar rolar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t-2 border-[var(--border)] bg-[var(--surface-glass)] px-3 pt-2.5 pb-safe backdrop-blur-md lg:hidden">
        {isHost ? (
          <div className="mx-auto max-w-xl">
            <button
              type="button"
              disabled={!canStart}
              onClick={onStartGame}
              data-testid="start-game-btn-mobile"
              className="zine-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-5 py-3 font-display text-base font-extrabold text-[#141413]"
            >
              <Play className="h-5 w-5 fill-current" />
              <span>
                {!canStart
                  ? room.players.length < 2
                    ? 'Aguardando +1 jogador...'
                    : 'Marque 1 categoria'
                  : room.settings.mode === 'deck'
                    ? 'Sortear testas e começar!'
                    : 'Iniciar Modo Livre (Raiz)'}
              </span>
            </button>
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-3 py-2.5 text-center text-xs font-bold text-[var(--ink-muted)]">
            Aguardando o Host iniciar a partida... 🎙️
          </div>
        )}
      </div>
    </main>
  );
}
