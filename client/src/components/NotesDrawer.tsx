import React, { useEffect, useState } from 'react';
import { Lock, NotebookPen, Plus, Trash2, X } from 'lucide-react';

type ClueTag = 'yes' | 'no' | 'maybe';

interface ClueItem {
  id: string;
  tag: ClueTag;
  text: string;
}

interface StoredNotes {
  clues: ClueItem[];
  freeText: string;
}

const TAG_META: Record<ClueTag, { label: string; badgeClass: string }> = {
  yes: {
    label: 'Sim ✓',
    badgeClass: 'border-[#141413] bg-[var(--lime)] text-[#141413]',
  },
  no: {
    label: 'Não ✕',
    badgeClass: 'border-[#141413] bg-[var(--coral)] text-[#141413]',
  },
  maybe: {
    label: 'Talvez ~',
    badgeClass: 'border-[#141413] bg-[var(--sticker)] text-[#141413]',
  },
};

export function usePrivateNotes(roomCode: string, roundNumber: number) {
  const storageKey = `qse-notes-${roomCode}-r${roundNumber}`;
  const [clues, setClues] = useState<ClueItem[]>([]);
  const [freeText, setFreeText] = useState('');

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredNotes;
        setClues(Array.isArray(parsed.clues) ? parsed.clues : []);
        setFreeText(typeof parsed.freeText === 'string' ? parsed.freeText : '');
      } else {
        setClues([]);
        setFreeText('');
      }
    } catch {
      setClues([]);
      setFreeText('');
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      const payload: StoredNotes = { clues, freeText };
      window.sessionStorage.setItem(storageKey, JSON.stringify(payload));
    } catch {
      // ignore
    }
  }, [clues, freeText, storageKey]);

  const addClue = (tag: ClueTag, text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setClues((prev) => [
      { id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`, tag, text: clean },
      ...prev,
    ]);
  };

  const removeClue = (id: string) => {
    setClues((prev) => prev.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    setClues([]);
    setFreeText('');
  };

  const count = clues.length + (freeText.trim() ? 1 : 0);

  return { clues, freeText, setFreeText, addClue, removeClue, clearAll, count };
}

export function NotesEditor({
  clues,
  freeText,
  setFreeText,
  addClue,
  removeClue,
  clearAll,
}: {
  clues: ClueItem[];
  freeText: string;
  setFreeText: (v: string) => void;
  addClue: (tag: ClueTag, text: string) => void;
  removeClue: (id: string) => void;
  clearAll: () => void;
}) {
  const [draft, setDraft] = useState('');
  const [tag, setTag] = useState<ClueTag>('yes');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    addClue(tag, draft);
    setDraft('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          Registrar pista descoberta
        </label>
        <div className="flex gap-1.5">
          {(['yes', 'no', 'maybe'] as ClueTag[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              className={`min-h-[40px] flex-1 rounded-lg border-2 px-2 py-1.5 text-xs font-extrabold transition ${
                tag === t
                  ? TAG_META[t].badgeClass + ' shadow-[2px_2px_0_var(--shadow)]'
                  : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink-muted)]'
              }`}
            >
              {TAG_META[t].label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            maxLength={80}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ex: é vivo, brasileiro, joga futebol..."
            data-testid="notes-clue-input"
            className="zine-input min-h-[44px] w-full rounded-xl px-3 py-2 text-base font-medium sm:text-sm"
          />
          <button
            type="submit"
            className="zine-btn flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-[var(--cobalt)] px-3.5 text-white"
            aria-label="Adicionar pista"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </form>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
            Pistas coletadas ({clues.length})
          </span>
          {(clues.length > 0 || freeText.trim()) && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 text-xs font-bold text-[var(--coral)] hover:underline"
            >
              <Trash2 className="h-3.5 w-3.5" /> Limpar tudo
            </button>
          )}
        </div>

        {clues.length === 0 ? (
          <div className="rounded-xl border-2 border-dashed border-[var(--border-soft)] p-4 text-center text-xs text-[var(--ink-muted)]">
            Adicione pistas rápidas conforme a galera responde suas perguntas.
          </div>
        ) : (
          <ul className="space-y-2">
            {clues.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-3 py-2"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className={`shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-extrabold ${TAG_META[item.tag].badgeClass}`}
                  >
                    {TAG_META[item.tag].label}
                  </span>
                  <span className="truncate text-sm font-semibold">{item.text}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeClue(item.id)}
                  aria-label="Remover pista"
                  className="p-1 text-[var(--ink-muted)] hover:text-[var(--coral)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)]">
          Rascunho livre / suspeitos
        </label>
        <textarea
          rows={4}
          value={freeText}
          onChange={(e) => setFreeText(e.target.value)}
          placeholder="Anota aqui seus palpites, suspeitas ou conexões..."
          className="zine-input w-full resize-none rounded-xl p-3 text-base leading-relaxed sm:text-sm"
        />
      </div>
    </div>
  );
}

export function NotesDrawer({
  open,
  onClose,
  clues,
  freeText,
  setFreeText,
  addClue,
  removeClue,
  clearAll,
}: {
  open: boolean;
  onClose: () => void;
  clues: ClueItem[];
  freeText: string;
  setFreeText: (v: string) => void;
  addClue: (tag: ClueTag, text: string) => void;
  removeClue: (id: string) => void;
  clearAll: () => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col border-l-2 border-[var(--border)] bg-[var(--surface)] shadow-2xl animate-pop-in"
        role="dialog"
        aria-label="Minhas Anotações"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[var(--border)] bg-[var(--sticker)] px-4 py-3.5 text-[#141413]">
          <div className="flex items-center gap-2">
            <NotebookPen className="h-5 w-5" />
            <div>
              <h2 className="font-display text-lg font-extrabold leading-tight">
                Minhas Anotações
              </h2>
              <p className="flex items-center gap-1 text-[11px] font-bold opacity-80">
                <Lock className="h-3 w-3" /> Só você vê — salvo só no seu navegador
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar anotações"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#141413] bg-white text-[#141413] hover:bg-[#f6f2e9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 pb-safe">
          <NotesEditor
            clues={clues}
            freeText={freeText}
            setFreeText={setFreeText}
            addClue={addClue}
            removeClue={removeClue}
            clearAll={clearAll}
          />
        </div>
      </div>
    </div>
  );
}
