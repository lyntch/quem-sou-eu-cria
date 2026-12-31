import React, { useEffect, useState } from 'react';
import { ArrowRight, Dices, Layers, Loader2, Plus, Sparkles, Ticket, Users } from 'lucide-react';
import { AVATARS, PlayerAvatar } from '../data/avatars';
import { pickRandomNickname } from '../data/reactions';

interface HomeViewProps {
  initialNickname: string;
  initialAvatarId: string;
  invitedRoomCode: string;
  connected: boolean;
  totalDeckCards: number;
  onOpenDeckBrowser: (deckId?: string | null) => void;
  onCreateRoom: (nickname: string, avatarId: string) => Promise<{ ok: boolean }>;
  onJoinRoom: (roomCode: string, nickname: string, avatarId: string) => Promise<{ ok: boolean }>;
}

export function HomeView({
  initialNickname,
  initialAvatarId,
  invitedRoomCode,
  connected,
  totalDeckCards,
  onOpenDeckBrowser,
  onCreateRoom,
  onJoinRoom,
}: HomeViewProps) {
  const [nickname, setNickname] = useState(initialNickname);
  const [avatarId, setAvatarId] = useState(initialAvatarId || 'juliet');
  const [roomCode, setRoomCode] = useState(invitedRoomCode);
  const [busyAction, setBusyAction] = useState<'create' | 'join' | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);
  const [showWakeBanner, setShowWakeBanner] = useState(false);

  useEffect(() => {
    if (connected) {
      setShowWakeBanner(false);
      return;
    }
    const timer = window.setTimeout(() => setShowWakeBanner(true), 1800);
    return () => window.clearTimeout(timer);
  }, [connected]);

  const ensureNickname = (): string | null => {
    const clean = nickname.trim();
    if (!clean) {
      setLocalError('Bota um apelido brabo aí antes de entrar!');
      return null;
    }
    setLocalError(null);
    return clean;
  };

  const handleCreate = async () => {
    const clean = ensureNickname();
    if (!clean) return;
    setBusyAction('create');
    await onCreateRoom(clean, avatarId);
    setBusyAction(null);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = ensureNickname();
    if (!clean) return;
    if (!roomCode.trim()) {
      setLocalError('Digite o código da sala (ex: CRIA-4829).');
      return;
    }
    setBusyAction('join');
    await onJoinRoom(roomCode.trim(), clean, avatarId);
    setBusyAction(null);
  };

  const selectedAvatar = AVATARS.find((a) => a.id === avatarId) ?? AVATARS[0];

  return (
    <main className="mx-auto max-w-6xl px-3 py-4 pb-8 sm:px-6 sm:py-9">
      {/* Aviso amigável caso o servidor gratuito no Render esteja acordando */}
      {showWakeBanner && !connected && (
        <div className="mb-4 flex items-center gap-2.5 rounded-xl border-2 border-[#141413] bg-[var(--sticker)] px-3.5 py-2.5 text-[#141413] shadow-[3px_3px_0_var(--shadow)] animate-pop-in sm:mb-5 sm:px-4">
          <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
          <p className="text-xs font-bold sm:text-sm">
            Conectando e acordando o servidor gratuito... Na primeira abertura pode levar cerca de
            20–30 segundos; os botões liberam automaticamente assim que ficar Online!
          </p>
        </div>
      )}

      {/* Banner de convite via link ?sala=XXXX */}
      {invitedRoomCode && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[#141413] bg-[var(--lime)] px-3.5 py-2.5 text-[#141413] shadow-[4px_4px_0_var(--shadow)] animate-pop-in sm:mb-6 sm:px-4 sm:py-3">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 shrink-0" />
            <p className="text-xs font-bold sm:text-base">
              Convite pra sala{' '}
              <span className="rounded border border-[#141413] bg-white px-2 py-0.5 font-mono">
                {invitedRoomCode}
              </span>
              ! Escolha seu apelido e toque em Entrar.
            </p>
          </div>
        </div>
      )}

      {/* Hero compacto no celular, editorial assimétrico no desktop */}
      <section className="mb-5 grid items-center gap-5 sm:mb-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0_var(--shadow)] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[var(--coral)]" />
            <span>Edição BR • Multiplayer no celular & PC</span>
          </div>
          <h1 className="font-display text-3xl font-extrabold leading-[1.06] sm:text-5xl lg:text-6xl">
            Quem Sou Eu?{' '}
            <span className="inline-block -rotate-1 rounded-xl border-2 border-[#141413] bg-[var(--lime)] px-2.5 py-0.5 text-[#141413] shadow-[3px_3px_0_var(--shadow)] sm:px-3">
              Versão de cria
            </span>
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:mt-4 sm:text-lg">
            Todo mundo vê quem tá na sua testa (com foto!) —{' '}
            <strong className="text-[var(--ink)]">menos você</strong>. Faça perguntas de Sim/Não,
            anote suas pistas e acerte antes da galera.
          </p>

          <div className="mt-3.5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onOpenDeckBrowser(null)}
              data-testid="home-browse-decks-btn"
              className="zine-btn inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--sticker)] px-3.5 py-2 text-xs font-extrabold text-[#141413] sm:text-sm"
            >
              <Layers className="h-4 w-4" />
              <span>
                Ver baralhos prontos e fotos
                {totalDeckCards > 0 ? ` (${totalDeckCards})` : ''}
              </span>
            </button>
          </div>
        </div>

        {/* Ilustração editorial (oculta em telas pequenas para colocar o crachá acima da dobra) */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="zine-card relative rounded-2xl p-5">
            <div className="mb-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
              <span>Exemplo da mesa</span>
              <span className="font-mono text-[var(--cobalt-text)]">ANTI-TRAPAÇA ATIVO</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-3">
                <div className="forehead-sticker -rotate-2 rounded-lg px-2.5 py-2 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase opacity-75">
                    Cultura BR
                  </span>
                  <span className="font-display text-sm font-extrabold leading-tight">
                    Vira-Lata Caramelo
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <PlayerAvatar avatarId="caramelo" size={34} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">Léo</p>
                    <p className="text-[11px] text-[var(--ink-muted)]">Você vê foto + nome</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--surface-alt)] p-3">
                <div className="secret-sticker rotate-1 rounded-lg px-2.5 py-2 text-center">
                  <span className="block font-mono text-[10px] font-bold uppercase">
                    Sua testa
                  </span>
                  <span className="font-display text-sm font-extrabold leading-tight">
                    ??? Oculto
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <PlayerAvatar avatarId={avatarId} size={34} />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold">{nickname.trim() || 'Você'}</p>
                    <p className="text-[11px] text-[var(--ink-muted)]">Só você não sabe</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Grid principal: Crachá + Criar/Entrar */}
      <section className="grid gap-4 sm:gap-6 lg:grid-cols-12">
        {/* Coluna 1: Perfil / Apelido + 12 Avatares */}
        <div className="zine-card min-w-0 rounded-2xl p-4 sm:p-6 lg:col-span-7">
          <div className="mb-3.5 flex items-center justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt-text)]">
                Passo 01
              </span>
              <h2 className="font-display text-xl font-extrabold sm:text-2xl">Monte seu crachá</h2>
            </div>
            <div className="flex items-center gap-2 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1.5">
              <PlayerAvatar avatarId={avatarId} size={34} />
              <span className="hidden text-xs font-bold sm:inline">{selectedAvatar.name}</span>
            </div>
          </div>

          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            Seu apelido na mesa
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={20}
              value={nickname}
              onChange={(e) => {
                setNickname(e.target.value);
                if (localError) setLocalError(null);
              }}
              placeholder="Ex: ZecaDetetive, Bia, Lukinhas..."
              data-testid="nickname-input"
              className="zine-input min-h-[48px] w-full rounded-xl px-3.5 py-2.5 text-base font-semibold placeholder:text-[var(--ink-muted)] placeholder:opacity-75"
            />
            <button
              type="button"
              onClick={() => {
                setNickname(pickRandomNickname());
                setLocalError(null);
              }}
              title="Gerar apelido aleatório"
              aria-label="Gerar apelido aleatório"
              className="zine-btn flex min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-xl bg-[var(--surface-alt)] px-3 text-[var(--ink)]"
            >
              <Dices className="h-5 w-5" />
            </button>
          </div>

          {localError && (
            <p className="mt-2 rounded-lg border-2 border-[#141413] bg-[var(--coral-soft)] px-3 py-1.5 text-xs font-bold text-[var(--ink)]">
              {localError}
            </p>
          )}

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                Avatar ({AVATARS.length} opções)
              </span>
              <span className="font-mono text-xs font-bold text-[var(--ink)]">
                {selectedAvatar.name}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 sm:gap-2.5">
              {AVATARS.map((av) => {
                const active = av.id === avatarId;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => setAvatarId(av.id)}
                    aria-label={`Selecionar avatar ${av.name}`}
                    className={`group flex flex-col items-center rounded-xl border-2 p-1.5 transition-all sm:p-2 ${
                      active
                        ? 'border-[#141413] bg-[var(--lime)] text-[#141413] shadow-[3px_3px_0_var(--shadow)] -translate-y-0.5'
                        : 'border-[var(--border-soft)] bg-[var(--surface-alt)] hover:border-[var(--border)]'
                    }`}
                  >
                    <PlayerAvatar avatarId={av.id} size={42} />
                    <span className="mt-1 w-full truncate text-center text-[10px] font-bold sm:text-[11px]">
                      {av.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Coluna 2: Criar Sala / Entrar em Sala */}
        <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
          {/* Se veio de convite, coloca Entrar primeiro no mobile */}
          <div className={invitedRoomCode ? 'order-2 lg:order-1' : 'order-1'}>
            <div className="zine-card rounded-2xl p-4 sm:p-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--coral)]">
                Passo 02 • Opção A
              </span>
              <h2 className="mt-0.5 font-display text-xl font-extrabold sm:text-2xl">
                Criar uma sala
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
                Você vira o Host, escolhe os baralhos (ou Modo Livre) e manda o link no zap ou Discord.
              </p>
              <button
                type="button"
                disabled={!connected || busyAction !== null}
                onClick={handleCreate}
                data-testid="create-room-btn"
                className="zine-btn mt-3.5 flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-5 py-3 font-display text-lg font-extrabold text-[#141413]"
              >
                <Plus className="h-5 w-5 stroke-[2.8]" />
                <span>{busyAction === 'create' ? 'Abrindo sala...' : 'Criar Nova Sala'}</span>
              </button>
            </div>
          </div>

          <div className={invitedRoomCode ? 'order-1 lg:order-2' : 'order-2'}>
            <form onSubmit={handleJoin} className="zine-card rounded-2xl p-4 sm:p-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--cobalt-text)]">
                Passo 02 • Opção B
              </span>
              <h2 className="mt-0.5 font-display text-xl font-extrabold sm:text-2xl">
                Entrar com código
              </h2>
              <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
                Cola o código da sala (ex: <code className="font-mono font-bold">CRIA-4829</code>).
              </p>
              <div className="mt-3.5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={roomCode}
                  onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                  placeholder="CRIA-4829"
                  maxLength={12}
                  data-testid="room-code-input"
                  className="zine-input min-h-[48px] w-full rounded-xl px-3.5 py-2.5 font-mono text-base font-bold uppercase tracking-wider"
                />
                <button
                  type="submit"
                  disabled={!connected || busyAction !== null}
                  data-testid="join-room-btn"
                  className="zine-btn flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[var(--cobalt)] px-5 py-2.5 font-display text-base font-extrabold text-white"
                >
                  <span>{busyAction === 'join' ? 'Entrando...' : 'Entrar'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Como jogar compacto */}
      <section className="mt-6 grid gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3">
        {[
          {
            step: '01',
            title: 'Foto e nome na testa',
            desc: 'Baralho "De Cria" com 10 categorias (24 cartas com foto e resumo cada) ou Modo Livre raiz.',
          },
          {
            step: '02',
            title: 'Perguntas & Votação',
            desc: 'Mande no chat ou clique em "Fiz a pergunta na call" pra galera votar na hora.',
          },
          {
            step: '03',
            title: 'Arrisque o palpite',
            desc: 'Já matou a charada? Chuta! A mesa valida e quem acertar sobe no pódio.',
          },
        ].map((item) => (
          <div
            key={item.step}
            className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface)] p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-[#141413] bg-[var(--sticker)] px-2 py-0.5 font-mono text-xs font-bold text-[#141413]">
                {item.step}
              </span>
              <h3 className="font-display text-base font-bold">{item.title}</h3>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      <footer className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-[var(--ink-muted)]">
        <Users className="h-3.5 w-3.5 shrink-0" />
        <span>De 2 a 10 jogadores • Otimizado para celular e PC junto com call no Discord.</span>
      </footer>
    </main>
  );
}
