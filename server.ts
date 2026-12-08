import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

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

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/config', (_req, res) => {
    const supabaseUrl = (
      process.env.VITE_SUPABASE_URL ||
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      process.env.SUPABASE_URL ||
      ''
    ).trim();
    const supabaseAnonKey = (
      process.env.VITE_SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      ''
    ).trim();

    res.json({ supabaseUrl, supabaseAnonKey });
  });

  app.post('/api/coach', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'Gemini API key is not configured in Settings > Secrets. Using offline telemetry coach.',
      });
      return;
    }

    const body = (req.body || {}) as CoachRequestBody;
    const mode = body.mode === 'qa' ? 'qa' : 'telemetry';
    const coachLang =
      body.coachLang === 'hinglish' || body.coachLang === 'en' ? body.coachLang : 'both';
    const activeLang = typeof body.activeLang === 'string' ? body.activeLang.slice(0, 20) : 'python';
    const avgWpm = Number(body.avgWpm || 0);
    const avgAccuracy = Number(body.avgAccuracy || 100);
    const wpmDelta = Number(body.wpmDelta || 0);
    const topMistakes = Array.isArray(body.topMistakes) ? body.topMistakes.slice(0, 5) : [];
    const runHistory = Array.isArray(body.runHistory) ? body.runHistory.slice(0, 8) : [];
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 500) : '';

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

      res.json({ english, hinglish, advice });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Gemini request failed.';
      res.status(502).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SYNTAX RUSH server listening on http://localhost:${PORT}`);
  });
}

void startServer();
