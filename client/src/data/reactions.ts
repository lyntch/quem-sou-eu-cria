export interface QuickReaction {
  id: string;
  emoji: string;
  label: string;
}

export const QUICK_REACTIONS: QuickReaction[] = [
  { id: 'quente', emoji: '🔥', label: 'Tá quente!' },
  { id: 'frio', emoji: '🧊', label: 'Frio demais!' },
  { id: 'laele', emoji: '👀', label: 'Lá ele...' },
  { id: 'chuta', emoji: '🎯', label: 'Chuta logo!' },
  { id: 'genial', emoji: '🧠', label: 'Genial, cria!' },
  { id: 'risada', emoji: '😂', label: 'Kkkkkkkk' },
];

export const RANDOM_NICKNAMES: string[] = [
  'CriaDaCall',
  'ZecaDetetive',
  'CarameloBrabo',
  'MestreDoChute',
  'JulietOn',
  'CapivaraPro',
  'ReiDaResenha',
  'FofocaNet',
  'PatoLendario',
  'SaciTurbo',
  'CafeinaPura',
  'BolaQuadrada',
];

export function pickRandomNickname(): string {
  return RANDOM_NICKNAMES[Math.floor(Math.random() * RANDOM_NICKNAMES.length)];
}
