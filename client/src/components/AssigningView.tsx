import React, { useState } from 'react';
import { CheckCircle2, Clock, PenTool, Send, ShieldAlert } from 'lucide-react';
import { ClientRoomState } from '../types';
import { PlayerAvatar } from '../data/avatars';

interface AssigningViewProps {
  room: ClientRoomState;
  onSubmitIdentity: (identity: string) => Promise<{ ok: boolean }>;
  onEndRound: () => void;
}

const IDEAS = [
  'Vira-Lata Caramelo',
  'Neymar Jr.',
  'Agostinho Carrara',
  'Casimiro (Cazé)',
  'Shrek',
  'Silvio Santos',
];

export function AssigningView({ room, onSubmitIdentity, onEndRound }: AssigningViewProps) {
  const [identity, setIdentity] = useState('');
  const [busy, setBusy] = useState(false);

  const me = room.players.find((p) => p.id === room.youId);
  const assigning = room.assigning;

  if (!assigning) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-12 text-center">
        <p className="font-display text-xl font-bold">Preparando os pares secretos...</p>
      </main>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity.trim()) return;
    setBusy(true);
    await onSubmitIdentity(identity.trim());
    setBusy(false);
  };

  const doneCount = assigning.progress.filter((p) => p.submitted).length;

  return (
    <main className="mx-auto max-w-4xl px-3 py-6 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="rounded-md border border-[#141413] bg-[var(--lime)] px-2.5 py-0.5 font-mono text-xs font-extrabold uppercase text-[#141413]">
            Modo Livre (Raiz) • Rodada #{room.roundNumber}
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
            Escreva a identidade em segredo!
          </h1>
        </div>
        {me?.isHost && (
          <button
            type="button"
            onClick={onEndRound}
            className="zine-btn rounded-xl bg-[var(--surface-alt)] px-3.5 py-2 text-xs font-bold"
          >
            Cancelar etapa
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        {/* Card principal de envio */}
        <section className="zine-card rounded-2xl p-5 sm:p-6 md:col-span-7">
          <div className="mb-4 flex items-center gap-3.5 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-3.5">
            <PlayerAvatar avatarId={assigning.targetAvatarId} size={56} />
            <div>
              <span className="font-mono text-[11px] font-bold uppercase text-[var(--cobalt-text)]">
                Você vai colar na testa de:
              </span>
              <p className="font-display text-2xl font-extrabold">{assigning.targetNickname}</p>
            </div>
          </div>

          {!assigning.submitted ? (
            <form onSubmit={handleSubmit}>
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                <PenTool className="h-3.5 w-3.5" />
                <span>Quem {assigning.targetNickname} vai ser nesta rodada?</span>
              </label>
              <input
                type="text"
                maxLength={60}
                value={identity}
                onChange={(e) => setIdentity(e.target.value)}
                placeholder="Ex: Faustão, Homem-Aranha, Seu Madruga..."
                className="zine-input min-h-[48px] w-full rounded-xl px-4 py-3 text-base font-bold"
              />

              <div className="mt-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Sem ideia? Pega uma sugestão rápida:
                </span>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {IDEAS.map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      onClick={() => setIdentity(idea)}
                      className="rounded-lg border border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-semibold hover:border-[var(--border)]"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-alt)] p-3 text-xs text-[var(--ink-muted)]">
                <ShieldAlert className="h-4 w-4 shrink-0 text-[var(--coral)]" />
                <span>
                  Segredo total: {assigning.targetNickname} NÃO vai ver o que você escreveu — só o
                  resto da mesa!
                </span>
              </div>

              <button
                type="submit"
                disabled={busy || identity.trim().length < 2}
                className="zine-btn mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-5 py-3.5 font-display text-lg font-extrabold text-[#141413]"
              >
                <Send className="h-5 w-5" />
                <span>{busy ? 'Colando...' : 'Colar na testa!'}</span>
              </button>
            </form>
          ) : (
            <div className="rounded-xl border-2 border-[#141413] bg-[var(--lime-soft)] p-5 text-center animate-pop-in">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600 dark:text-[var(--lime)]" />
              <h2 className="mt-2 font-display text-xl font-extrabold">
                Etiqueta colada em segredo! 🤫
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Assim que o resto da galera enviar, a partida começa automaticamente.
              </p>
            </div>
          )}
        </section>

        {/* Progresso da galera */}
        <section className="zine-card rounded-2xl p-5 md:col-span-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">Quem já enviou</h2>
            <span className="rounded-md border border-[var(--border)] bg-[var(--sticker)] px-2 py-0.5 font-mono text-xs font-bold text-[#141413]">
              {doneCount}/{assigning.progress.length}
            </span>
          </div>

          <ul className="space-y-2">
            {assigning.progress.map((item) => (
              <li
                key={item.playerId}
                className="flex items-center justify-between gap-2 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <PlayerAvatar avatarId={item.avatarId} size={34} />
                  <span className="truncate text-sm font-bold">{item.nickname}</span>
                </div>
                {item.submitted ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#141413] bg-[var(--lime)] px-2 py-0.5 text-[11px] font-extrabold text-[#141413]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Pronto
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-muted)]">
                    <Clock className="h-3.5 w-3.5 animate-pulse" /> Pensando
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
