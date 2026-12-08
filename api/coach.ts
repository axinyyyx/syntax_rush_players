import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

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
  coachLang?: 'both' | 'en' | 'hinglish';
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
  const coachLang =
    rawBody.coachLang === 'hinglish' || rawBody.coachLang === 'en' ? rawBody.coachLang : 'both';
  const activeLang =
    typeof rawBody.activeLang === 'string' ? rawBody.activeLang.slice(0, 20) : 'python';
  const avgWpm = Number(rawBody.avgWpm || 0);
  const avgAccuracy = Number(rawBody.avgAccuracy || 100);
  const wpmDelta = Number(rawBody.wpmDelta || 0);
  const topMistakes = Array.isArray(rawBody.topMistakes) ? rawBody.topMistakes.slice(0, 5) : [];
  const runHistory = Array.isArray(rawBody.runHistory) ? rawBody.runHistory.slice(0, 8) : [];
  const question = typeof rawBody.question === 'string' ? rawBody.question.trim().slice(0, 500) : '';

  if (mode === 'qa' && !question) {
    res.status(400).json({ error: 'Please enter a coaching question or pick a preset.' });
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
        ? `Student telemetry: ${telemetryContext}\n\nStudent question: ${question}\n\nAnswer the student's question thoroughly and practically for someone learning ${activeLang} and syntax typing speed. Provide the complete answer in BOTH clear English and natural Hinglish (Hindi in Roman script mixed with English coding terms).`
        : `Student telemetry: ${telemetryContext}\n\nGive a concise 3-bullet coaching plan covering: (1) their top mistyped keys, (2) speed vs accuracy balance based on their WPM delta, and (3) one micro-drill for the next round. Keep each language version under 95 words.`;

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          'You are the SYNTAX RUSH AI Coding & Typing Coach for beginner programmers. Always return JSON with two fields: "english" and "hinglish". Never invent stats not present in telemetry.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            english: {
              type: Type.STRING,
              description: 'Clear, practical coaching answer in English.',
            },
            hinglish: {
              type: Type.STRING,
              description:
                'Same coaching answer in natural Hinglish (Hindi words written in Roman script + English coding terms).',
            },
          },
          required: ['english', 'hinglish'],
        },
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const rawText = response.text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Empty response from Gemini Coach.' });
      return;
    }

    const parsed = JSON.parse(rawText) as { english?: string; hinglish?: string };
    const english = (parsed.english || '').trim();
    const hinglish = (parsed.hinglish || '').trim();

    if (!english && !hinglish) {
      res.status(502).json({ error: 'Incomplete response from Gemini Coach.' });
      return;
    }

    const advice =
      coachLang === 'hinglish'
        ? hinglish || english
        : coachLang === 'en'
          ? english || hinglish
          : `${english}\n\nHinglish:\n${hinglish}`;

    res.status(200).json({ english, hinglish, advice });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Gemini request failed.';
    res.status(502).json({ error: message });
  }
}
