import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CoachInsight, CoachLanguage, LanguageId, RunHistoryItem } from '../types/game';

export const MIN_COACH_QUESTIONS = 5;

function computeLocalTelemetry(
  runHistory: RunHistoryItem[],
  coachLang: CoachLanguage,
): CoachInsight {
  const roundsCompleted = runHistory.length;
  if (roundsCompleted === 0) {
    return {
      ready: false,
      roundsCompleted: 0,
      minRounds: MIN_COACH_QUESTIONS,
      avgWpm: 0,
      avgAccuracy: 100,
      wpmDelta: 0,
      topMistakes: [],
      headline:
        coachLang === 'hinglish'
          ? 'Pehle 5 rounds complete karo — AI Coach aapki keystrokes calibrate kar raha hai.'
          : 'Complete 5 rounds to unlock personalized keystroke & speed diagnostics.',
      speedTip: '',
      accuracyTip: '',
      streakTip: '',
      aiEnhanced: false,
    };
  }

  const totalWpm = runHistory.reduce((sum, r) => sum + r.wpm, 0);
  const totalAcc = runHistory.reduce((sum, r) => sum + r.acc, 0);
  const avgWpm = Math.round((totalWpm / roundsCompleted) * 10) / 10;
  const avgAccuracy = Math.round((totalAcc / roundsCompleted) * 10) / 10;

  // Compare newest 2 rounds vs older rounds (runHistory is stored newest-first)
  let wpmDelta = 0;
  if (roundsCompleted >= 4) {
    const newest = runHistory.slice(0, 2);
    const older = runHistory.slice(2);
    const newestAvg = newest.reduce((s, r) => s + r.wpm, 0) / newest.length;
    const olderAvg = older.reduce((s, r) => s + r.wpm, 0) / older.length;
    wpmDelta = Math.round((newestAvg - olderAvg) * 10) / 10;
  }

  const mistakeTotals: Record<string, number> = {};
  runHistory.forEach((run) => {
    Object.entries(run.mistakes || {}).forEach(([k, count]) => {
      mistakeTotals[k] = (mistakeTotals[k] || 0) + count;
    });
  });

  const topMistakes = Object.entries(mistakeTotals)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([key, count]) => ({ key, count }));

  if (roundsCompleted < MIN_COACH_QUESTIONS) {
    return {
      ready: false,
      roundsCompleted,
      minRounds: MIN_COACH_QUESTIONS,
      avgWpm,
      avgAccuracy,
      wpmDelta,
      topMistakes,
      headline:
        coachLang === 'hinglish'
          ? `Calibration chal raha hai (${roundsCompleted}/${MIN_COACH_QUESTIONS} rounds). Steady rhythm rakho!`
          : `Calibrating telemetry (${roundsCompleted}/${MIN_COACH_QUESTIONS} rounds). Keep a steady rhythm!`,
      speedTip: '',
      accuracyTip: '',
      streakTip: '',
      aiEnhanced: false,
    };
  }

  const weakKeyStr =
    topMistakes.length > 0
      ? topMistakes.map((m) => `'${m.key}' (${m.count}x)`).join(', ')
      : coachLang === 'hinglish'
        ? 'koi major weak key nahi'
        : 'no recurring weak keys';

  const deltaText =
    wpmDelta >= 1.5
      ? coachLang === 'hinglish'
        ? `+${wpmDelta} WPM speed badh rahi hai — rhythm solid hai!`
        : `+${wpmDelta} WPM trend up — your muscle memory is locking in.`
      : wpmDelta <= -1.5
        ? coachLang === 'hinglish'
          ? `${wpmDelta} WPM dip aaya hai — syntax symbols par thoda pause lo.`
          : `${wpmDelta} WPM dip vs earlier rounds — slow down slightly before brackets.`
        : coachLang === 'hinglish'
          ? 'Speed steady hai — ab 4x streak sustain karne par focus karo.'
          : 'Pace is steady — push for cleaner transitions into 4x streak.';

  const accuracyTip =
    topMistakes.length > 0
      ? coachLang === 'hinglish'
        ? `Sabse zyada typos ${weakKeyStr} par aa rahe hain. Shift/symbol keys pe finger anchor rakho.`
        : `Top mistyped keys: ${weakKeyStr}. Anchor your pinky and ring fingers before hitting symbols.`
      : coachLang === 'hinglish'
        ? `${avgAccuracy}% accuracy clean hai! Bina backspace pressure ke flow maintain karo.`
        : `Clean ${avgAccuracy}% accuracy with minimal recurring typos — maintain deliberate finger placement.`;

  const streakTip =
    avgAccuracy < 92
      ? coachLang === 'hinglish'
        ? 'Accuracy 95%+ le jaane se 3x/4x multiplier automatically double score dega.'
        : 'Aim for 95%+ accuracy first; preserving streaks unlocks 3x and 4x point multipliers.'
      : coachLang === 'hinglish'
        ? 'Har round mein 25+ streak hit karo taaki 3x/4x multiplier active rahe.'
        : 'Target 25+ unbroken keystrokes each round to keep 3x and 4x multipliers active.';

  return {
    ready: true,
    roundsCompleted,
    minRounds: MIN_COACH_QUESTIONS,
    avgWpm,
    avgAccuracy,
    wpmDelta,
    topMistakes,
    headline:
      coachLang === 'hinglish'
        ? `${roundsCompleted} rounds analyzed · Avg ${avgWpm} WPM · ${avgAccuracy}% Acc`
        : `${roundsCompleted} rounds analyzed · Avg ${avgWpm} WPM · ${avgAccuracy}% Acc`,
    speedTip: deltaText,
    accuracyTip,
    streakTip,
    aiEnhanced: false,
  };
}

export function useAiCoach(runHistory: RunHistoryItem[], activeLang: LanguageId) {
  const [coachLang, setCoachLang] = useState<CoachLanguage>('en');
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [qaReply, setQaReply] = useState<string | null>(null);
  const [qaLoading, setQaLoading] = useState(false);
  const [qaError, setQaError] = useState<string | null>(null);

  const localInsight = useMemo(
    () => computeLocalTelemetry(runHistory, coachLang),
    [runHistory, coachLang],
  );

  const requestGeminiCoach = useCallback(
    async (customQuestion?: string) => {
      if (customQuestion) {
        setQaLoading(true);
        setQaError(null);
      } else {
        setAiLoading(true);
        setAiError(null);
      }

      try {
        const res = await fetch('/api/coach', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: customQuestion ? 'qa' : 'telemetry',
            coachLang,
            activeLang,
            runHistory: runHistory.slice(0, 8),
            topMistakes: localInsight.topMistakes,
            avgWpm: localInsight.avgWpm,
            avgAccuracy: localInsight.avgAccuracy,
            wpmDelta: localInsight.wpmDelta,
            question: customQuestion || '',
          }),
        });

        const payload = (await res.json()) as { advice?: string; error?: string };
        if (!res.ok || !payload.advice) {
          throw new Error(payload.error || 'AI Coach service unavailable');
        }

        if (customQuestion) {
          setQaReply(payload.advice);
        } else {
          setAiSummary(payload.advice);
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Unable to reach AI Coach';
        if (customQuestion) {
          setQaError(message);
        } else {
          setAiError(message);
        }
      } finally {
        if (customQuestion) {
          setQaLoading(false);
        } else {
          setAiLoading(false);
        }
      }
    },
    [
      activeLang,
      coachLang,
      localInsight.avgAccuracy,
      localInsight.avgWpm,
      localInsight.topMistakes,
      localInsight.wpmDelta,
      runHistory,
    ],
  );

  // Auto-refresh coach telemetry when Round 5+ completes
  const latestRunTimestamp = runHistory[0]?.at ?? '';
  const totalRuns = runHistory.length;

  useEffect(() => {
    if (totalRuns >= MIN_COACH_QUESTIONS && latestRunTimestamp) {
      setAiSummary(null);
      setAiError(null);
    }
  }, [totalRuns, latestRunTimestamp, coachLang]);

  const insight: CoachInsight = useMemo(
    () => ({
      ...localInsight,
      aiEnhanced: Boolean(aiSummary),
      aiSummary: aiSummary || undefined,
      aiError: aiError || undefined,
    }),
    [localInsight, aiSummary, aiError],
  );

  return {
    coachLang,
    setCoachLang,
    insight,
    aiLoading,
    qaReply,
    qaLoading,
    qaError,
    requestGeminiCoach,
    clearQa: () => {
      setQaReply(null);
      setQaError(null);
    },
  };
}
