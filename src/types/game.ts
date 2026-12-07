export type LanguageId = 'python' | 'javascript' | 'htmlcss';

export type DifficultyTier = 'Easy' | 'Moderate' | 'Hard';

export interface CampaignLevel {
  index: number;
  title: string;
  code: string;
  tier: DifficultyTier;
  timeLimitSec: 30 | 25 | 20;
}

export interface TopicKnowledgeEntry {
  concept: string;
  syntaxRule: string;
  targetPattern: string;
}

export interface RunHistoryItem {
  mode: 'PYTHON' | 'JAVASCRIPT' | 'HTMLCSS';
  title: string;
  wpm: number;
  acc: number;
  errors: number;
  mistakes: Record<string, number>;
  streak: number;
  pts: number;
  at: string;
}

export interface PlayerProgress {
  callsign: string;
  passwordHash: string;
  soundEnabled: boolean;
  crtEnabled: boolean; // true = Light Ceramic Soft UI, false = Dark Obsidian
  totalScore: number;
  bestWpm: number;
  bestAccuracy: number;
  bestStreak: number;
  unlocked: Record<LanguageId, number>;
  stars: Record<LanguageId, number[]>;
  runHistory: RunHistoryItem[];
}

export interface TypingState {
  lang: LanguageId;
  levelIndex: number;
  targetCode: string;
  snippetTitle: string;
  charIndex: number;
  totalKeystrokes: number;
  correctKeystrokes: number;
  errors: number;
  streak: number;
  bestSessionStreak: number;
  startTimeMs: number | null;
  elapsedSeconds: number;
  timeLimitSec: number;
  timeRemainingSec: number;
  timedOut: boolean;
  completed: boolean;
  errorFlashIndex: number;
  roundMistakes: Record<string, number>;
}

export type RankTier = 'S+' | 'S' | 'A' | 'B' | 'C';

export interface PlayerLeaderboardEntry {
  usernameKey: string;
  callsign: string;
  totalScore: number;
  bestWpm: number;
  bestAccuracy: number;
  bestStreak: number;
  clearedCount: number;
  starsTotal: number;
  rankRp: number;
  source: 'cloud' | 'local';
  updatedAt?: string;
}

export type CoachLanguage = 'en' | 'hinglish';

export interface CoachInsight {
  ready: boolean;
  roundsCompleted: number;
  minRounds: number;
  avgWpm: number;
  avgAccuracy: number;
  wpmDelta: number;
  topMistakes: Array<{ key: string; count: number }>;
  headline: string;
  speedTip: string;
  accuracyTip: string;
  streakTip: string;
  aiEnhanced: boolean;
  aiSummary?: string;
  aiError?: string;
}
