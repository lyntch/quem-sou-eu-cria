import { useEffect, useMemo, useState } from 'react';
import { Check, Layers, Search, X } from 'lucide-react';
import { DeckWithCards } from '../types';
import { IdentityPhoto, PhotoZoomModal, ZoomPhotoData } from './IdentityPhoto';

interface DeckBrowserModalProps {
  open: boolean;
  onClose: () => void;
  decks: DeckWithCards[];
  initialDeckId?: string | null;
  selectedCategories?: string[];
  canToggleCategories?: boolean;
  onToggleCategory?: (deckId: string) => void;
}

export function DeckBrowserModal({
  open,
  onClose,
  decks,
  initialDeckId = null,
  selectedCategories,
  canToggleCategories = false,
  onToggleCategory,
}: DeckBrowserModalProps) {
  const [activeTab, setActiveTab] = useState<string>(initialDeckId || 'all');
  const [search, setSearch] = useState('');
  const [zoomPhoto, setZoomPhoto] = useState<ZoomPhotoData | null>(null);

  useEffect(() => {
    if (open) {
      setActiveTab(initialDeckId || 'all');
      setSearch('');
    }
  }, [open, initialDeckId]);

  const totalCount = useMemo(
    () => decks.reduce((sum, d) => sum + d.cards.length, 0),
    [decks]
  );

  const visibleCards = useMemo(() => {
    const query = search.trim().toLowerCase();
    const targetDecks =
      activeTab === 'all' ? decks : decks.filter((d) => d.id === activeTab);

      const list: Array<{
      name: string;
      imageUrl: string;
      bio: string;
      deckId: string;
      deckName: string;
      deckEmoji: string;
    }> = [];

    for (const d of targetDecks) {
      for (const card of d.cards) {
        if (
          !query ||
          card.name.toLowerCase().includes(query) ||
          d.name.toLowerCase().includes(query) ||
          (card.bio && card.bio.toLowerCase().includes(query))
        ) {
          list.push({
            name: card.name,
            imageUrl: card.imageUrl,
            bio: card.bio,
            deckId: d.id,
            deckName: d.name,
            deckEmoji: d.emoji,
          });
        }
      }
    }
    return list;
  }, [decks, activeTab, search]);

  const activeDeckObj = decks.find((d) => d.id === activeTab) ?? null;
  const isCurrentDeckSelected = Boolean(
    activeDeckObj && selectedCategories?.includes(activeDeckObj.id)
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-label="Baralhos prontos e personagens"
    >
      <div
        data-testid="deck-browser-modal"
        className="flex h-[90dvh] w-full max-w-4xl flex-col overflow-hidden rounded-t-2xl border-2 border-[var(--border)] bg-[var(--surface)] shadow-2xl sm:h-[85dvh] sm:rounded-2xl animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between gap-2 border-b-2 border-[var(--border)] bg-[var(--lime)] px-4 py-3 text-[#141413]">
          <div className="flex min-w-0 items-center gap-2">
            <Layers className="h-5 w-5 shrink-0" />
            <div className="min-w-0">
              <h2 className="truncate font-display text-lg font-extrabold leading-tight sm:text-xl">
                Baralhos Prontos (&ldquo;De Cria&rdquo;)
              </h2>
              <p className="text-[11px] font-bold opacity-80">
                {totalCount} personagens com foto distribuídos em {decks.length} categorias
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar baralhos"
            data-testid="close-deck-browser"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-[#141413] bg-white text-[#141413]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Barra de categorias rolável + Busca */}
        <div className="space-y-2.5 border-b-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-3.5 py-3 sm:px-4">
          {/* Tabs das categorias (scroll horizontal suave no celular) */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`shrink-0 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition ${
                activeTab === 'all'
                  ? 'border-[#141413] bg-[var(--sticker)] text-[#141413] shadow-[2px_2px_0_var(--shadow)]'
                  : 'border-[var(--border-soft)] bg-[var(--surface)] text-[var(--ink)]'
              }`}
            >
              Todos ({totalCount})
            </button>
            {decks.map((d) => {
              const active = activeTab === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveTab(d.id)}
                  data-testid={`deck-tab-${d.id}`}
                  className={`shrink-0 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition ${
                    active
                      ? 'border-[#141413] bg-[var(--sticker)] text-[#141413] shadow-[2px_2px_0_var(--shadow)]'
                      : 'border-[var(--border-soft)] bg-[var(--surface)] text-[var(--ink)]'
                  }`}
                >
                  {d.emoji} {d.name} ({d.cards.length})
                </button>
              );
            })}
          </div>

          {/* Input de busca + toggle de categoria (se Host no Lobby) */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar nome (ex: Neymar, Naruto, Faustão...)"
                data-testid="deck-search-input"
                className="zine-input w-full rounded-xl py-2.5 pl-9 pr-3 text-base font-medium sm:text-sm"
              />
            </div>

            {canToggleCategories && activeDeckObj && onToggleCategory && (
              <button
                type="button"
                onClick={() => onToggleCategory(activeDeckObj.id)}
                className={`zine-btn flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-extrabold ${
                  isCurrentDeckSelected
                    ? 'bg-[var(--lime)] text-[#141413]'
                    : 'bg-[var(--surface)] text-[var(--ink)]'
                }`}
              >
                {isCurrentDeckSelected && <Check className="h-4 w-4 stroke-[3]" />}
                <span>
                  {isCurrentDeckSelected ? 'Categoria ativa na sala' : 'Ativar categoria na sala'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Grade de cartas com foto + nome */}
        <div className="flex-1 overflow-y-auto p-3.5 pb-safe sm:p-4">
          {visibleCards.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-lg font-bold">Nenhum personagem encontrado</p>
              <p className="mt-1 text-xs text-[var(--ink-muted)]">
                Tente buscar outro nome ou trocar de categoria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 sm:gap-3">
              {visibleCards.map((card) => (
                <article
                  key={`${card.deckId}-${card.name}`}
                  data-testid="deck-card-item"
                  className="flex flex-col overflow-hidden rounded-xl border-2 border-[var(--border)] bg-[var(--surface-alt)] shadow-[2px_2px_0_var(--shadow)]"
                >
                  <div className="p-2 pb-1.5">
                    <IdentityPhoto
                      src={card.imageUrl}
                      alt={card.name}
                      className="aspect-[4/3] w-full"
                      onZoom={() =>
                        setZoomPhoto({
                          name: card.name,
                          imageUrl: card.imageUrl,
                          subtitle: `${card.deckEmoji} ${card.deckName}`,
                          bio: card.bio,
                        })
                      }
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between px-2.5 pb-2.5 pt-1">
                    <div>
                      <h3 className="font-display text-sm font-extrabold leading-tight break-words">
                        {card.name}
                      </h3>
                      {card.bio && (
                        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--ink-muted)]">
                          {card.bio}
                        </p>
                      )}
                    </div>
                    {activeTab === 'all' && (
                      <span className="mt-1.5 inline-block truncate font-mono text-[10px] font-bold text-[var(--cobalt-text)]">
                        {card.deckEmoji} {card.deckName}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <PhotoZoomModal photo={zoomPhoto} onClose={() => setZoomPhoto(null)} />
    </div>
  );
}
