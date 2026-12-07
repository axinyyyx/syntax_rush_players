import { GoogleGenAI, ThinkingLevel } from '@google/genai';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

interface CoachRequestBody {
  mode?: 'telemetry' | 'qa';
  coachLang?: 'en' | 'hinglish';
  activeLang?: string;
  avgWpm?: number;
  avgAccuracy?: number;
  wpmDelta?: number;
  topMistakes?: Array<{ key: string; count: number }>;
  runHistory?: Array<{
    mode?: string;
    title?: string;
    wpm?: number;
    acc?: number;
    errors?: number;
    streak?: number;
  }>;
  question?: string;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      error: 'Gemini API key is not configured. Using offline telemetry coach.',
    });
    return;
  }

  const rawBody =
    typeof req.body === 'string'
      ? (JSON.parse(req.body || '{}') as CoachRequestBody)
      : ((req.body || {}) as CoachRequestBody);

  const mode = rawBody.mode === 'qa' ? 'qa' : 'telemetry';
  const coachLang = rawBody.coachLang === 'hinglish' ? 'hinglish' : 'en';
  const activeLang =
    typeof rawBody.activeLang === 'string' ? rawBody.activeLang.slice(0, 20) : 'python';
  const avgWpm = Number(rawBody.avgWpm || 0);
  const avgAccuracy = Number(rawBody.avgAccuracy || 100);
  const wpmDelta = Number(rawBody.wpmDelta || 0);
  const topMistakes = Array.isArray(rawBody.topMistakes) ? rawBody.topMistakes.slice(0, 5) : [];
  const runHistory = Array.isArray(rawBody.runHistory) ? rawBody.runHistory.slice(0, 8) : [];
  const question = typeof rawBody.question === 'string' ? rawBody.question.trim().slice(0, 400) : '';

  if (mode === 'qa' && !question) {
    res.status(400).json({ error: 'Please enter a coaching question or pick a drill.' });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const languageInstruction =
      coachLang === 'hinglish'
        ? 'Respond in crisp, encouraging Hinglish (natural mix of Hindi words in Roman script and English coding terms).'
        : 'Respond in crisp, encouraging English.';

    const telemetryContext = JSON.stringify({
      activeLanguage: activeLang,
      avgWpm,
      avgAccuracy,
      wpmDelta,
      topMistakes,
      recentRuns: runHistory.map((r) => ({
        mode: r.mode,
        title: r.title,
        wpm: r.wpm,
        acc: r.acc,
        errors: r.errors,
        streak: r.streak,
      })),
    });

    const prompt =
      mode === 'qa'
        ? `Student telemetry: ${telemetryContext}\n\nStudent question: ${question}\n\nGive a practical 3-4 sentence answer tailored to rookie developers practicing typing ${activeLang} syntax cleanly and quickly.`
        : `Student telemetry: ${telemetryContext}\n\nGive a concise 3-bullet coaching plan covering: (1) their top mistyped keys, (2) speed vs accuracy balance based on their WPM delta, and (3) one micro-drill for the next round. Keep it under 90 words total.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction: `You are the SYNTAX RUSH AI Typing & Syntax Coach for beginner programmers. ${languageInstruction} Never invent stats not present in telemetry.`,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const advice = response.text?.trim();
    if (!advice) {
      res.status(502).json({ error: 'Empty response from Gemini Coach.' });
      return;
    }

    res.status(200).json({ advice });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gemini request failed.';
    res.status(502).json({ error: message });
  }
}
