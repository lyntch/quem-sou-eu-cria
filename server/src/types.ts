export type GameMode = 'deck' | 'custom';
export type TurnDuration = 30 | 60 | 90 | 0; // 0 = Sem limite
export type RoomPhase = 'lobby' | 'assigning' | 'playing' | 'ended';
export type PlayerStatus = 'playing' | 'guessed';
export type QuestionVote = 'yes' | 'no' | 'maybe';
export type GuessVerdict = 'correct' | 'wrong';

export interface DeckCard {
  name: string;
  imageUrl: string;
  bio: string;
}

export interface DeckCategory {
  id: string;
  name: string;
  emoji: string;
  description: string;
  accent: string;
  cards: DeckCard[];
}

export interface DeckSummary {
  id: string;
  name: string;
  emoji: string;
  description: string;
  accent: string;
  count: number;
}

export interface DeckWithCards extends DeckSummary {
  cards: DeckCard[];
}

export interface RoomSettings {
  mode: GameMode;
  categories: string[];
  turnDuration: TurnDuration;
  maxPlayers: number;
}

export interface InternalPlayer {
  id: string;
  sessionId: string;
  socketId: string | null;
  nickname: string;
  avatarId: string;
  isHost: boolean;
  connected: boolean;
  disconnectedAt: number | null;
  joinedAt: number;
  status: PlayerStatus;
  identity: string | null;
  identityImage: string | null;
  identityBio: string | null;
  identityCategory: string | null;
  assignedById: string | null;
  assignedByName: string | null;
  questionsAsked: number;
  guessesMade: number;
  guessedAt: number | null;
  guessRank: number | null;
}

export interface ClientPlayer {
  id: string;
  nickname: string;
  avatarId: string;
  isHost: boolean;
  connected: boolean;
  status: PlayerStatus;
  /** Sempre null para o próprio jogador enquanto ele não acertou e a rodada não terminou. */
  identity: string | null;
  /** Sempre null para o próprio jogador enquanto ele não acertou e a rodada não terminou. */
  identityImage: string | null;
  /** Sempre null para o próprio jogador enquanto ele não acertou e a rodada não terminou. */
  identityBio: string | null;
  identityCategory: string | null;
  /** Revelado apenas no encerramento da rodada (Modo Livre). */
  assignedByName: string | null;
  questionsAsked: number;
  guessesMade: number;
  guessedAt: number | null;
  guessRank: number | null;
}

export interface ActiveQuestion {
  id: string;
  askerId: string;
  askerName: string;
  text: string;
  isVoiceCall: boolean;
  votes: Record<string, QuestionVote>;
  createdAt: number;
}

export interface QuestionHistoryItem {
  id: string;
  askerId: string;
  askerName: string;
  text: string;
  isVoiceCall: boolean;
  summary: {
    yes: number;
    no: number;
    maybe: number;
  };
  createdAt: number;
}

export interface ActiveGuess {
  id: string;
  guesserId: string;
  guesserName: string;
  guessText: string;
  isVoiceCall: boolean;
  votes: Record<string, GuessVerdict>;
  tieDetected: boolean;
  createdAt: number;
}

export interface CustomAssignment {
  authorId: string;
  targetId: string;
  submitted: boolean;
  identity: string | null;
}

export interface ChatMessage {
  id: string;
  type: 'user' | 'system' | 'question' | 'guess';
  playerId?: string;
  playerName?: string;
  avatarId?: string;
  text: string;
  createdAt: number;
}

export interface ReactionEvent {
  id: string;
  playerId: string;
  playerName: string;
  reactionId: string;
  emoji: string;
  label: string;
  createdAt: number;
}

export interface Room {
  code: string;
  phase: RoomPhase;
  roundNumber: number;
  settings: RoomSettings;
  players: Map<string, InternalPlayer>;
  turnOrder: string[];
  currentTurnIndex: number;
  turnEndsAt: number | null;
  turnTimer: NodeJS.Timeout | null;
  activeQuestion: ActiveQuestion | null;
  activeGuess: ActiveGuess | null;
  questionHistory: QuestionHistoryItem[];
  assignments: Map<string, CustomAssignment>; // keyed by authorId
  usedIdentities: Set<string>;
  chat: ChatMessage[];
  lastActivityAt: number;
  createdAt: number;
}

export interface ClientAssigningState {
  targetPlayerId: string;
  targetNickname: string;
  targetAvatarId: string;
  submitted: boolean;
  progress: Array<{
    playerId: string;
    nickname: string;
    avatarId: string;
    submitted: boolean;
  }>;
}

export interface ClientRoomState {
  code: string;
  phase: RoomPhase;
  roundNumber: number;
  settings: RoomSettings;
  youId: string;
  serverNow: number;
  players: ClientPlayer[];
  assigning: ClientAssigningState | null;
  currentTurnPlayerId: string | null;
  turnEndsAt: number | null;
  activeQuestion: ActiveQuestion | null;
  activeGuess: ActiveGuess | null;
  questionHistory: QuestionHistoryItem[];
  chat: ChatMessage[];
  decks: DeckSummary[];
}
