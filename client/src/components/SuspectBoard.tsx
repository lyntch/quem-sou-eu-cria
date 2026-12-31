import { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, RotateCcw, Search, Sparkles } from 'lucide-react';
import { ClientPlayer, DeckWithCards } from '../types';
import { BioInfoButton, IdentityPhoto, ZoomPhotoData } from './IdentityPhoto';

interface SuspectBoardProps {
  roomCode: string;
  roundNumber: number;
  mode: 'deck' | 'custom';
  activeCategoryIds: string[];
  allDecks: DeckWithCards[];
  otherPlayers: ClientPlayer[];
  onOpenBioModal: (data: ZoomPhotoData) => void;
}

export function SuspectBoard({
  roomCode,
  roundNumber,
  mode,
  activeCategoryIds,
  allDecks,
  otherPlayers,
  onOpenBioModal,
}: SuspectBoardProps) {
  const storageKey = `qse-board-${roomCode}-r${roundNumber}`;

  const [eliminated, setEliminated] = useState<string[]>([]);
  const [selectedDeckFilter, setSelectedDeckFilter] = useState<string>('all');
  const [hideEliminated, setHideEliminated] = useState(false);
  const [search, setSearch] = useState('');

  // Carrega cartas abaixadas da sessão atual (privado do jogador)
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        setEliminated(Array.isArray(parsed) ? parsed : []);
      } else {
        setEliminated([]);
      }
    } catch {
      setEliminated([]);
    }
    setSelectedDeckFilter('all');
    setSearch('');
  }, [storageKey]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(storageKey, JSON.stringify(eliminated));
    } catch {
      // ignore
    }
  }, [eliminated, storageKey]);

  const activeDecks = useMemo(() => {
    const filtered = allDecks.filter((d) => activeCategoryIds.includes(d.id));
    return filtered.length > 0 ? filtered : allDecks;
  }, [allDecks, activeCategoryIds]);

  const allBoardCards = useMemo(() => {
    const list: Array<{
      key: string;
      name: string;
      imageUrl: string;
      bio: string;
      deckId: string;
      deckName: string;
      deckEmoji: string;
    }> = [];
    for (const d of activeDecks) {
      for (const card of d.cards) {
        list.push({
          key: `${d.id}::${card.name}`,
          name: card.name,
          imageUrl: card.imageUrl,
          bio: card.bio,
          deckId: d.id,
          deckName: d.name,
          deckEmoji: d.emoji,
        });
      }
    }
    return list;
  }, [activeDecks]);

  const eliminatedSet = useMemo(() => new Set(eliminated), [eliminated]);

  const visibleCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allBoardCards.filter((card) => {
      if (selectedDeckFilter !== 'all' && card.deckId !== selectedDeckFilter) return false;
      if (hideEliminated && eliminatedSet.has(card.name)) return false;
      if (q && !card.name.toLowerCase().includes(q) && !card.bio.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allBoardCards, selectedDeckFilter, hideEliminated, eliminatedSet, search]);

  const totalCount = allBoardCards.length;
  const eliminatedCount = allBoardCards.filter((c) => eliminatedSet.has(c.name)).length;
  const standingCount = Math.max(0, totalCount - eliminatedCount);

  const toggleCard = (name: string) => {
    setEliminated((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const resetAllUp = () => {
    setEliminated([]);
  };

  // Atalho útil: abaixar automaticamente as identidades visíveis na testa dos OUTROS jogadores
  const otherVisibleIdentities = useMemo(
    () =>
      otherPlayers
        .map((p) => p.identity)
        .filter((id): id is string => Boolean(id)),
    [otherPlayers]
  );

  const eliminateTableIdentities = () => {
    if (otherVisibleIdentities.length === 0) return;
    setEliminated((prev) => Array.from(new Set([...prev, ...otherVisibleIdentities])));
  };

  if (mode === 'custom') {
    return (
      <section className="zine-card rounded-2xl p-6 text-center">
        <p className="font-display text-lg font-extrabold">Modo Livre (Raiz)</p>
        <p className="mt-1.5 text-xs text-[var(--ink-muted)] sm:text-sm">
          Nesta rodada cada jogador inventou uma identidade livre — não há cartela fixa de 24
          personagens. Use a aba <strong>Pistas</strong> para anotar suas deduções!
        </p>
      </section>
    );
  }

  return (
    <section
      data-testid="suspect-board"
      className="zine-card rounded-2xl p-3.5 sm:p-4"
    >
      {/* Cabeçalho da Cartela */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-lg font-extrabold sm:text-xl">
              Tabuleiro de Suspeitos
            </h2>
            <span
              data-testid="board-standing-count"
              className="rounded-lg border-2 border-[#141413] bg-[var(--lime)] px-2 py-0.5 font-mono text-xs font-extrabold text-[#141413]"
            >
              {standingCount}/{totalCount} de pé
            </span>
          </div>
          <p className="mt-0.5 text-[11px] font-medium text-[var(--ink-muted)] sm:text-xs">
            Toque em uma carta para <strong>abaixar</strong> ou <strong>levantar</strong>. Toque no{' '}
            <strong>i</strong> para ver quem é.
          </p>
        </div>

        {/* Botões rápidos */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setHideEliminated((v) => !v)}
            data-testid="board-toggle-hide-btn"
            className={`inline-flex min-h-[34px] items-center gap-1 rounded-lg border-2 px-2.5 py-1 text-[11px] font-extrabold transition ${
              hideEliminated
                ? 'border-[#141413] bg-[var(--sticker)] text-[#141413]'
                : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)]'
            }`}
          >
            {hideEliminated ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            <span>{hideEliminated ? 'Mostrar todos' : 'Só de pé'}</span>
          </button>

          {otherVisibleIdentities.length > 0 && (
            <button
              type="button"
              onClick={eliminateTableIdentities}
              data-testid="board-eliminate-others-btn"
              title="Abaixar automaticamente os personagens que já estão na testa dos outros jogadores"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--cobalt-text)] hover:border-[var(--border)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Abaixar mesa</span>
            </button>
          )}

          <button
            type="button"
            disabled={eliminatedCount === 0}
            onClick={resetAllUp}
            data-testid="board-reset-btn"
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--ink)] disabled:opacity-45"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Levantar todos</span>
          </button>
        </div>
      </div>

      {/* Filtro por categoria (quando há mais de 1 baralho ativo) + busca rápida */}
      {(activeDecks.length > 1 || totalCount > 24) && (
        <div className="mb-3 space-y-2">
          {activeDecks.length > 1 && (
            <div className="flex w-full min-w-0 max-w-full gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedDeckFilter('all')}
                className={`shrink-0 rounded-lg border-2 px-2.5 py-1 text-[11px] font-extrabold ${
                  selectedDeckFilter === 'all'
                    ? 'border-[#141413] bg-[var(--sticker)] text-[#141413]'
                    : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)]'
                }`}
              >
                Todos ({totalCount})
              </button>
              {activeDecks.map((d) => {
                const deckStanding = d.cards.filter((c) => !eliminatedSet.has(c.name)).length;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setSelectedDeckFilter(d.id)}
                    className={`shrink-0 rounded-lg border-2 px-2.5 py-1 text-[11px] font-extrabold ${
                      selectedDeckFilter === d.id
                        ? 'border-[#141413] bg-[var(--sticker)] text-[#141413]'
                        : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)]'
                    }`}
                  >
                    {d.emoji} {d.name} ({deckStanding}/{d.cards.length})
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filtrar suspeito por nome ou característica..."
              className="zine-input min-h-[40px] w-full rounded-xl py-2 pl-9 pr-3 text-base font-medium sm:text-xs"
            />
          </div>
        </div>
      )}

      {/* Grade tátil estilo Quem Sou Eu / Cara a Cara (3 cols mobile, 4-6 cols desktop!) */}
      {visibleCards.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-[var(--border-soft)] p-6 text-center text-xs text-[var(--ink-muted)]">
          Nenhuma carta encontrada com este filtro.
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-4 xl:grid-cols-6 sm:gap-2.5">
          {visibleCards.map((card, idx) => {
            const isDown = eliminatedSet.has(card.name);
            return (
              <div
                key={card.key}
                data-testid="board-tile"
                data-eliminated={isDown ? 'true' : 'false'}
                className={`board-tile-stage relative ${isDown ? 'board-tile-down' : ''}`}
              >
                {/* Botão flutuante ⓘ para ver resumo sem abaixar a carta */}
                <div className="absolute right-1.5 top-1.5 z-20">
                  <BioInfoButton
                    name={card.name}
                    bio={card.bio}
                    imageUrl={card.imageUrl}
                    subtitle={`${card.deckEmoji} ${card.deckName}`}
                    compact
                    align={idx % 6 < 2 ? 'left' : 'right'}
                    onOpenModal={onOpenBioModal}
                  />
                </div>

                {/* Carta clicável que abaixa / levanta a cabeça */}
                <button
                  type="button"
                  onClick={() => toggleCard(card.name)}
                  aria-pressed={isDown}
                  aria-label={`${isDown ? 'Levantar' : 'Abaixar'} ${card.name}`}
                  className={`flex h-full w-full flex-col overflow-hidden rounded-xl border-2 text-left transition ${
                    isDown
                      ? 'border-dashed border-[var(--border-soft)] bg-[var(--bg-subtle)]'
                      : 'border-[var(--border)] bg-[var(--surface-alt)] shadow-[2px_2px_0_var(--shadow)] hover:-translate-y-0.5'
                  }`}
                >
                  {/* Cabeça / Foto articulada */}
                  <div className="relative p-1.5 pb-1">
                    <div className="board-tile-head">
                      <IdentityPhoto
                        src={card.imageUrl}
                        alt={card.name}
                        className="aspect-[4/3] w-full"
                      />
                    </div>
                    {isDown && (
                      <div className="pointer-events-none absolute inset-1.5 flex items-center justify-center rounded-lg bg-black/35">
                        <span className="-rotate-6 rounded border-2 border-[#141413] bg-[var(--coral)] px-1.5 py-0.5 font-mono text-[9px] font-extrabold uppercase text-[#141413]">
                          ✕ Abaixo
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Base dobradiça com nome */}
                  <div
                    className={`flex flex-1 items-center justify-center border-t px-1.5 py-1.5 text-center ${
                      isDown
                        ? 'border-[var(--border-soft)] bg-[var(--bg-subtle)]'
                        : 'border-[#141413] bg-[var(--sticker)] text-[#141413]'
                    }`}
                  >
                    <span
                      className={`line-clamp-2 font-display text-[11px] font-extrabold leading-tight sm:text-xs ${
                        isDown ? 'text-[var(--ink-muted)] line-through opacity-75' : ''
                      }`}
                    >
                      {card.name}
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
