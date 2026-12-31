import { useEffect, useState } from 'react';
import { DeckWithCards } from '../types';

let cachedDecks: DeckWithCards[] | null = null;
let inflightPromise: Promise<DeckWithCards[]> | null = null;

async function fetchDecksOnce(): Promise<DeckWithCards[]> {
  if (cachedDecks && cachedDecks.length > 0) return cachedDecks;
  if (!inflightPromise) {
    const baseUrl = (import.meta.env.VITE_SERVER_URL || '').replace(/\/+$/, '');
    inflightPromise = fetch(`${baseUrl}/api/decks`)
      .then((res) => {
        if (!res.ok) throw new Error('Falha ao carregar baralhos');
        return res.json();
      })
      .then((data: { decks?: DeckWithCards[] }) => {
        const list = Array.isArray(data.decks) ? data.decks : [];
        if (list.length > 0) cachedDecks = list;
        inflightPromise = null;
        return list;
      })
      .catch((err) => {
        inflightPromise = null;
        throw err;
      });
  }
  return inflightPromise;
}

export function useDecks(connected = true) {
  const [decks, setDecks] = useState<DeckWithCards[]>(cachedDecks ?? []);
  const [loading, setLoading] = useState(!cachedDecks);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (cachedDecks && cachedDecks.length > 0) {
      setDecks(cachedDecks);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetchDecksOnce()
      .then((list) => {
        if (!active) return;
        setDecks(list);
        setError(null);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError('Aguardando o servidor acordar para carregar os baralhos...');
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [connected]);

  const totalCards = decks.reduce((sum, d) => sum + d.cards.length, 0);

  return { decks, totalCards, loading, error };
}
