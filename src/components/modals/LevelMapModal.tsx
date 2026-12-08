import { useState } from 'react';
import { ExternalLink, Lock, RotateCcw, Star, X } from 'lucide-react';
import { CAMPAIGNS } from '../../data/campaigns';
import { LANGUAGE_LIST, LANGUAGE_META_MAP } from '../../data/languageMeta';
import { useGame } from '../../context/GameContext';
import type { LanguageId } from '../../types/game';

export function LevelMapModal() {
  const { activeModal, setActiveModal, progress, typingState, selectLevel, resetProgress } =
    useGame();
  const [viewLang, setViewLang] = useState<LanguageId>(typingState.lang);
  const [confirmReset, setConfirmReset] = useState(false);

  if (activeModal !== 'map') return null;

  const levels = CAMPAIGNS[viewLang];
  const viewMeta = LANGUAGE_META_MAP[viewLang];
  const unlockedIdx = progress.unlocked[viewLang] ?? 0;
  const starsArr = progress.stars[viewLang] ?? Array(30).fill(0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      style={{ backgroundColor: 'color-mix(in srgb, var(--bg-base) 72%, rgba(0,0,0,0.45))' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-map-title"
    >
      <div className="neu-raised rounded-2xl w-full max-w-3xl max-h-[88vh] p-5 sm:p-6 flex flex-col gap-4 overflow-hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="level-map-title" className="font-display text-lg font-bold">
              180-Level Campaign Map
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Easy (01–10 · 30s) · Moderate (11–20 · 25s) · Hard (21–30 · 20s)
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setConfirmReset(false);
              setActiveModal(null);
            }}
            aria-label="Close level map"
            className="neu-keycap rounded-xl p-2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Language Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {LANGUAGE_LIST.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setViewLang(tab.id)}
                className={`neu-keycap rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                  viewLang === tab.id ? 'active-lang' : ''
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={viewMeta.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-keycap rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
              style={{ color: 'var(--cyber-cyan)' }}
            >
              <span>{viewMeta.docsLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* 2-step Reset Save */}
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="neu-keycap rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                style={{ color: 'var(--laser-pink)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Save</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold" style={{ color: 'var(--laser-pink)' }}>
                  Clear all stars?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetProgress();
                    setConfirmReset(false);
                  }}
                  className="neu-keycap rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer"
                  style={{ color: 'var(--laser-pink)' }}
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="neu-keycap rounded-lg px-3 py-1.5 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 30-Level Keycap Grid */}
        <div className="neu-inset rounded-2xl p-4 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {levels.map((lvl) => {
            const isUnlocked = lvl.index <= unlockedIdx;
            const isCurrent =
              typingState.lang === viewLang && typingState.levelIndex === lvl.index;
            const earnedStars = starsArr[lvl.index] || 0;

            return (
              <button
                key={lvl.index}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  selectLevel(viewLang, lvl.index);
                  setActiveModal(null);
                }}
                className={`neu-keycap rounded-xl p-3 text-left flex flex-col justify-between gap-2 min-h-[82px] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  isCurrent ? 'active-lang' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full">
                  <span className="font-code text-xs font-bold tabular-nums">
                    #{String(lvl.index + 1).padStart(2, '0')}
                  </span>
                  {!isUnlocked ? (
                    <Lock className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                  ) : (
                    <span
                      className="font-code text-[11px] font-semibold"
                      style={{
                        color:
                          lvl.tier === 'Hard'
                            ? 'var(--laser-pink)'
                            : lvl.tier === 'Moderate'
                              ? 'var(--amber-warn)'
                              : 'var(--neon-green)',
                      }}
                    >
                      {lvl.timeLimitSec}s
                    </span>
                  )}
                </div>

                <span className="text-xs font-medium line-clamp-2 leading-snug">
                  {lvl.title.replace(/^\d+\.\s*/, '')}
                </span>

                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((slot) => (
                    <Star
                      key={slot}
                      className="w-3 h-3"
                      style={{
                        color: slot <= earnedStars ? 'var(--amber-warn)' : 'var(--text-muted)',
                        fill: slot <= earnedStars ? 'var(--amber-warn)' : 'transparent',
                        opacity: slot <= earnedStars ? 1 : 0.35,
                      }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
