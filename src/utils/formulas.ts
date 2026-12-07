import type { LanguageId, PlayerProgress, RankTier } from '../types/game';

export function calculateLiveWpm(correctKeystrokes: number, elapsedSeconds: number): number {
  if (correctKeystrokes <= 0) return 0;
  const raw = (correctKeystrokes / (5 * Math.max(0.15, elapsedSeconds))) * 60;
  return Math.round(raw * 10) / 10;
}

export function calculateAccuracy(totalKeystrokes: number, errors: number): number {
  if (totalKeystrokes <= 0) return 100;
  const raw = ((totalKeystrokes - errors) / totalKeystrokes) * 100;
  return Math.max(0, Math.min(100, Math.round(raw * 10) / 10));
}

export function getStreakMultiplier(streak: number): 1 | 2 | 3 | 4 {
  if (streak >= 40) return 4;
  if (streak >= 25) return 3;
  if (streak >= 10) return 2;
  return 1;
}

export function calculateKeystrokePoints(streak: number): number {
  return 10 * getStreakMultiplier(streak);
}

export function calculateCompletionBonus(timeRemainingSec: number): number {
  return 150 + Math.round(Math.max(0, timeRemainingSec) * 15);
}

export function calculateStars(accuracy: number, wpm: number): 1 | 2 | 3 {
  if (accuracy >= 96 && wpm >= 26) return 3;
  if (accuracy >= 88 && wpm >= 16) return 2;
  return 1;
}

export function countClearedLevels(progress: PlayerProgress): number {
  const langs: LanguageId[] = ['python', 'javascript', 'htmlcss'];
  return langs.reduce(
    (sum, lang) => sum + (progress.stars[lang]?.filter((s) => s > 0).length ?? 0),
    0,
  );
}

export function countTotalStars(progress: PlayerProgress): number {
  const langs: LanguageId[] = ['python', 'javascript', 'htmlcss'];
  return langs.reduce(
    (sum, lang) => sum + (progress.stars[lang]?.reduce((acc, s) => acc + s, 0) ?? 0),
    0,
  );
}

export function calculateRankRp(
  totalScore: number,
  bestWpm: number,
  bestAccuracy: number,
  clearedCount: number,
): number {
  return Math.round(totalScore + bestWpm * 18 + bestAccuracy * 8 + clearedCount * 120);
}

export function getRankTier(bestAccuracy: number, bestWpm: number): RankTier {
  if (bestAccuracy >= 98 && bestWpm >= 55) return 'S+';
  if (bestAccuracy >= 95 && bestWpm >= 40) return 'S';
  if (bestAccuracy >= 90 && bestWpm >= 28) return 'A';
  if (bestAccuracy >= 82 && bestWpm >= 18) return 'B';
  return 'C';
}

export function formatMistakeKeyLabel(expectedChar: string): string {
  if (expectedChar === ' ') return 'Space';
  if (expectedChar === '\n') return 'Enter';
  if (expectedChar === '\t') return 'Tab';
  return expectedChar;
}
