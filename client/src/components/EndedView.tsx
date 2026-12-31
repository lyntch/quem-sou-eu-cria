import { useState } from 'react';
import { Award, HelpCircle, PenTool, RotateCcw, Settings2, Trophy } from 'lucide-react';
import { ClientRoomState } from '../types';
import { PlayerAvatar } from '../data/avatars';
import { ChatPanel } from './ChatPanel';
import { BioInfoButton, IdentityPhoto, PhotoZoomModal, ZoomPhotoData } from './IdentityPhoto';

interface EndedViewProps {
  room: ClientRoomState;
  onPlayAgain: (backToLobby?: boolean) => void;
  onSendChat: (text: string) => void;
  onSendReaction: (reactionId: string) => void;
}

export function EndedView({
  room,
  onPlayAgain,
  onSendChat,
  onSendReaction,
}: EndedViewProps) {
  const [zoomPhoto, setZoomPhoto] = useState<ZoomPhotoData | null>(null);

  const me = room.players.find((p) => p.id === room.youId);
  const isHost = Boolean(me?.isHost);

  const winners = [...room.players]
    .filter((p) => p.status === 'guessed' && p.guessRank !== null)
    .sort((a, b) => (a.guessRank ?? 99) - (b.guessRank ?? 99));

  const unresolved = room.players.filter((p) => p.status !== 'guessed');

  const medalColor = (rank: number) => {
    if (rank === 1) return 'bg-[var(--sticker)] text-[#141413]';
    if (rank === 2) return 'bg-slate-200 text-[#141413]';
    if (rank === 3) return 'bg-amber-300 text-[#141413]';
    return 'bg-[var(--surface-alt)] text-[var(--ink)]';
  };

  return (
    <main className="mx-auto max-w-6xl px-3 py-5 pb-10 sm:px-6 sm:py-8">
      {/* Cabeçalho editorial de encerramento */}
      <section className="zine-card mb-5 rounded-2xl p-4 sm:mb-6 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-[#141413] bg-[var(--lime)] px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase text-[#141413]">
              <Trophy className="h-3.5 w-3.5" /> Fim da Rodada #{room.roundNumber}
            </span>
            <h1
              data-testid="ended-heading"
              className="mt-2 font-display text-2xl font-extrabold sm:text-4xl"
            >
              Máscaras caídas! Hora do pódio.
            </h1>
            <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
              Agora todo mundo vê a foto e o nome que estavam na própria testa!
            </p>
          </div>

          {isHost ? (
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-2.5">
              <button
                type="button"
                onClick={() => onPlayAgain(false)}
                data-testid="play-again-btn"
                className="zine-btn flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-4 py-3 font-display text-sm font-extrabold text-[#141413] sm:px-5 sm:text-base"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Nova Rodada</span>
              </button>
              <button
                type="button"
                onClick={() => onPlayAgain(true)}
                className="zine-btn flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--surface-alt)] px-3.5 py-3 text-xs font-bold sm:px-4 sm:text-sm"
              >
                <Settings2 className="h-4 w-4" />
                <span>Voltar ao Lobby</span>
              </button>
            </div>
          ) : (
            <div className="rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-xs font-bold text-[var(--ink-muted)]">
              Aguardando o Host puxar uma nova rodada...
            </div>
          )}
        </div>
      </section>

      <div className="grid gap-5 sm:gap-6 lg:grid-cols-12">
        {/* Pódio + Revelação completa */}
        <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-8">
          {/* Pódio */}
          <section className="zine-card rounded-2xl p-4 sm:p-5">
            <h2 className="mb-3.5 flex items-center gap-2 font-display text-xl font-extrabold sm:mb-4 sm:text-2xl">
              <Award className="h-6 w-6 text-[var(--coral)]" />
              <span>Pódio da Rodada</span>
            </h2>

            {winners.length === 0 ? (
              <div className="rounded-xl border-2 border-dashed border-[var(--border-soft)] bg-[var(--surface-alt)] p-5 text-center text-sm font-semibold text-[var(--ink-muted)]">
                Ninguém cravou o palpite antes do fim desta rodada — bora pra revanche!
              </div>
            ) : (
              <ol className="space-y-2.5">
                {winners.map((p) => {
                  const rank = p.guessRank ?? 1;
                  return (
                    <li
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-2.5 rounded-xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-[#141413] font-mono text-sm font-extrabold ${medalColor(rank)}`}
                        >
                          {rank}º
                        </span>
                        <PlayerAvatar avatarId={p.avatarId} size={40} />
                        <div className="min-w-0">
                          <p className="truncate font-display text-base font-extrabold sm:text-lg">
                            {p.nickname}
                            {p.id === room.youId && (
                              <span className="ml-1.5 rounded bg-[var(--cobalt)] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                                você
                              </span>
                            )}
                          </p>
                          <p className="text-xs font-semibold text-[var(--ink-muted)]">
                            Era <strong className="text-[var(--ink)]">{p.identity}</strong>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-xs font-bold">
                        {p.identityImage && (
                          <IdentityPhoto
                            src={p.identityImage}
                            alt={p.identity || ''}
                            className="h-10 w-10 shrink-0"
                          />
                        )}
                        <span className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--surface)] px-2.5 py-1">
                          <HelpCircle className="h-3.5 w-3.5 text-[var(--cobalt-text)]" />
                          {p.questionsAsked} perg.
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}

            {unresolved.length > 0 && (
              <div className="mt-4 border-t-2 border-[var(--border-soft)] pt-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Ficaram no mistério 👀
                </p>
                <div className="flex flex-wrap gap-2">
                  {unresolved.map((p) => (
                    <span
                      key={p.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-bold"
                    >
                      {p.nickname} ({p.questionsAsked} perg.)
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {/* Mural de Revelação Completa com Fotos */}
          <section>
            <h2 className="mb-3 font-display text-xl font-extrabold sm:text-2xl">
              Revelação Completa das Testas
            </h2>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {room.players.map((p, idx) => (
                <article
                  key={p.id}
                  className="zine-card flex flex-col justify-between rounded-2xl p-3 sm:p-4"
                >
                  <div className="mb-3 space-y-2">
                    {p.identityImage && (
                      <IdentityPhoto
                        src={p.identityImage}
                        alt={p.identity || ''}
                        className="aspect-[4/3] w-full"
                        onZoom={() =>
                          setZoomPhoto({
                            name: p.identity || '',
                            imageUrl: p.identityImage,
                            subtitle: p.identityCategory || p.nickname,
                            bio: p.identityBio,
                          })
                        }
                      />
                    )}
                    <div
                      className={`forehead-sticker ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'} rounded-xl px-2.5 py-2.5 text-center sm:px-3`}
                    >
                      <span className="block truncate font-mono text-[9px] font-bold uppercase opacity-75 sm:text-[10px]">
                        {p.identityCategory || 'Identidade'}
                      </span>
                      <p
                        data-testid={`revealed-identity-${p.id === room.youId ? 'self' : 'other'}`}
                        className="mt-0.5 break-words font-display text-sm font-extrabold sm:text-xl"
                      >
                        {p.identity || '—'}
                      </p>
                      {p.identityBio && (
                        <div className="mt-1.5 flex justify-center">
                          <BioInfoButton
                            name={p.identity || ''}
                            bio={p.identityBio}
                            imageUrl={p.identityImage}
                            subtitle={p.identityCategory}
                            onOpenModal={setZoomPhoto}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border-soft)] pt-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <PlayerAvatar avatarId={p.avatarId} size={36} />
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-extrabold sm:text-base">
                          {p.nickname}
                        </p>
                        {p.assignedByName ? (
                          <p className="flex items-center gap-1 truncate text-[10px] font-semibold text-[var(--cobalt-text)] sm:text-xs">
                            <PenTool className="h-3 w-3 shrink-0" />
                            <span className="truncate">Por {p.assignedByName}</span>
                          </p>
                        ) : (
                          <p className="truncate text-[10px] text-[var(--ink-muted)] sm:text-xs">
                            {p.questionsAsked} {p.questionsAsked === 1 ? 'pergunta' : 'perguntas'} •{' '}
                            {p.guessesMade} {p.guessesMade === 1 ? 'palpite' : 'palpites'}
                          </p>
                        )}
                      </div>
                    </div>

                    {p.guessRank && (
                      <span className="shrink-0 rounded-lg border border-[#141413] bg-[var(--lime)] px-1.5 py-0.5 font-mono text-[11px] font-extrabold text-[#141413]">
                        #{p.guessRank}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Chat pós-jogo */}
        <aside className="min-w-0 lg:col-span-4">
          <ChatPanel
            messages={room.chat}
            youId={room.youId}
            onSendChat={onSendChat}
            onSendReaction={onSendReaction}
          />
        </aside>
      </div>

      <PhotoZoomModal photo={zoomPhoto} onClose={() => setZoomPhoto(null)} />
    </main>
  );
}
