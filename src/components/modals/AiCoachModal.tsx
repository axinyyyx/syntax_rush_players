import React, { useState } from 'react';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useGame } from '../../context/GameContext';

const PRESET_DRILLS = [
  {
    label: 'Brackets & Symbols',
    prompt:
      'How can I stop mistyping brackets, quotes, and colons while coding fast under a 25s timer?',
  },
  {
    label: 'Boost WPM Safely',
    prompt:
      'How do I push my WPM above 40 without breaking my accuracy and losing my 4x streak multiplier?',
  },
  {
    label: 'Tab & Newlines',
    prompt:
      'Give me a finger-placement rhythm tip for handling Tab indentation and Enter newlines smoothly.',
  },
  {
    label: 'Weak-Key Drill',
    prompt:
      'Look at my top mistyped keys in telemetry and design a 60-second warm-up drill for me.',
  },
];

export function AiCoachModal() {
  const { activeModal, setActiveModal, aiCoach } = useGame();
  const [question, setQuestion] = useState('');

  if (activeModal !== 'coach') return null;

  const {
    coachLang,
    setCoachLang,
    insight,
    aiLoading,
    qaReply,
    qaLoading,
    qaError,
    requestGeminiCoach,
  } = aiCoach;

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    await requestGeminiCoach(question.trim());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-base) 72%, rgba(0,0,0,0.45))' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ai-coach-title"
    >
      <div className="neu-raised rounded-2xl w-full max-w-2xl max-h-[90vh] p-5 sm:p-6 flex flex-col gap-4 overflow-y-auto">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bot className="w-5 h-5" style={{ color: 'var(--accent-primary)' }} />
            <h2 id="ai-coach-title" className="font-display text-lg font-bold">
              AI Syntax & Speed Mentor
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setCoachLang('en')}
              className={`neu-keycap rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                coachLang === 'en' ? 'active-lang' : ''
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setCoachLang('hinglish')}
              className={`neu-keycap rounded-lg px-2.5 py-1.5 text-xs font-semibold cursor-pointer ${
                coachLang === 'hinglish' ? 'active-lang' : ''
              }`}
            >
              Hinglish
            </button>
            <button
              type="button"
              onClick={() => setActiveModal(null)}
              aria-label="Close AI Coach"
              className="neu-keycap rounded-xl p-2 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Calibration / Telemetry Summary */}
        <div className="neu-inset rounded-2xl p-4 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-code text-xs font-semibold" style={{ color: 'var(--cyber-cyan)' }}>
              {insight.roundsCompleted}/{insight.minRounds} calibration runs · Avg{' '}
              {insight.avgWpm.toFixed(1)} WPM · {insight.avgAccuracy.toFixed(1)}% Acc
            </span>
            {insight.ready && (
              <button
                type="button"
                disabled={aiLoading}
                onClick={() => void requestGeminiCoach()}
                className="neu-keycap rounded-lg px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                style={{ color: 'var(--accent-primary)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{aiLoading ? 'Analyzing...' : 'Refresh Gemini Plan'}</span>
              </button>
            )}
          </div>

          {!insight.ready ? (
            <p className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
              {insight.headline}
            </p>
          ) : (
            <div className="space-y-1.5 text-xs sm:text-sm">
              <p>
                <strong style={{ color: 'var(--laser-pink)' }}>Weak Keys:</strong>{' '}
                {insight.accuracyTip}
              </p>
              <p>
                <strong style={{ color: 'var(--cyber-cyan)' }}>Speed Trend:</strong>{' '}
                {insight.speedTip}
              </p>
              <p>
                <strong style={{ color: 'var(--amber-warn)' }}>Streak Plan:</strong>{' '}
                {insight.streakTip}
              </p>
              {insight.aiSummary && (
                <div className="pt-2 border-t border-black/10 dark:border-white/10 whitespace-pre-line">
                  {insight.aiSummary}
                </div>
              )}
              {insight.aiError && (
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {insight.aiError}
                </p>
              )}
            </div>
          )}
        </div>

        {/* 4 Preset Drills */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
            4 Preset Coaching Drills
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PRESET_DRILLS.map((drill) => (
              <button
                key={drill.label}
                type="button"
                disabled={qaLoading}
                onClick={() => {
                  setQuestion(drill.prompt);
                  void requestGeminiCoach(drill.prompt);
                }}
                className="neu-keycap rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold cursor-pointer min-h-[42px]"
              >
                {drill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Custom Q&A Mentor Form */}
        <form onSubmit={handleAsk} className="flex gap-2.5">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask your coach about syntax, finger placement, or WPM..."
            className="neu-input flex-1 rounded-xl px-4 py-2.5 text-xs sm:text-sm min-h-[44px]"
          />
          <button
            type="submit"
            disabled={qaLoading || !question.trim()}
            className="neu-keycap rounded-xl px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50 min-h-[44px]"
            style={{ color: 'var(--accent-primary)' }}
          >
            <Send className="w-3.5 h-3.5" />
            <span>{qaLoading ? 'Sending...' : 'Ask'}</span>
          </button>
        </form>

        {qaReply && (
          <div className="neu-inset rounded-xl p-4 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
            {qaReply}
          </div>
        )}
        {qaError && (
          <p className="text-xs font-semibold" style={{ color: 'var(--laser-pink)' }}>
            {qaError}
          </p>
        )}
      </div>
    </div>
  );
}
