import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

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
    const coachLang = body.coachLang === 'hinglish' ? 'hinglish' : 'en';
    const activeLang = typeof body.activeLang === 'string' ? body.activeLang.slice(0, 20) : 'python';
    const avgWpm = Number(body.avgWpm || 0);
    const avgAccuracy = Number(body.avgAccuracy || 100);
    const wpmDelta = Number(body.wpmDelta || 0);
    const topMistakes = Array.isArray(body.topMistakes) ? body.topMistakes.slice(0, 5) : [];
    const runHistory = Array.isArray(body.runHistory) ? body.runHistory.slice(0, 8) : [];
    const question = typeof body.question === 'string' ? body.question.trim().slice(0, 400) : '';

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

      res.json({ advice });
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
