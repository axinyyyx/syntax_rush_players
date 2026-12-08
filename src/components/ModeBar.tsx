import { ChevronLeft, ChevronRight, ExternalLink, RotateCcw, Star } from 'lucide-react';
import { CAMPAIGNS } from '../data/campaigns';
import { LANGUAGE_LIST, LANGUAGE_META_MAP } from '../data/languageMeta';
import { useGame } from '../context/GameContext';

export function ModeBar() {
  const { progress, typingState, selectLanguage, selectLevel, retryLevel } = useGame();
  const { lang, levelIndex } = typingState;

  const currentLevel = CAMPAIGNS[lang][levelIndex];
  const currentMeta = LANGUAGE_META_MAP[lang];
  const levelStars = progress.stars[lang]?.[levelIndex] ?? 0;
  const maxUnlocked = progress.unlocked[lang] ?? 0;

  const tierColor =
    currentLevel.tier === 'Hard'
      ? 'var(--laser-pink)'
      : currentLevel.tier === 'Moderate'
        ? 'var(--amber-warn)'
        : 'var(--neon-green)';

  return (
    <section
      aria-label="Language and level controls"
      className="neu-raised rounded-2xl px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3"
    >
      {/* Language Tabs */}
      <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Programming language">
        {LANGUAGE_LIST.map((opt) => {
          const isActive = opt.id === lang;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => selectLanguage(opt.id)}
              className={`neu-keycap rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                isActive ? 'active-lang' : ''
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Level Meta & Navigation */}
      <div className="flex flex-wrap items-center gap-3 ml-auto">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="font-semibold whitespace-nowrap">{currentLevel.title}</span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
            ·
          </span>
          <span className="font-semibold whitespace-nowrap" style={{ color: tierColor }}>
            {currentLevel.tier}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
            ·
          </span>
          <span
            className="font-code tabular-nums whitespace-nowrap"
            style={{ color: 'var(--text-muted)' }}
          >
            {currentLevel.timeLimitSec}s
          </span>
        </div>

        {/* Earned Stars */}
        <div
          className="flex items-center gap-1"
          aria-label={`Earned ${levelStars} of 3 stars`}
          title={`Best rating: ${levelStars}/3 stars`}
        >
          {[1, 2, 3].map((slot) => (
            <Star
              key={slot}
              className="w-4 h-4"
              style={{
                color: slot <= levelStars ? 'var(--amber-warn)' : 'var(--text-muted)',
                fill: slot <= levelStars ? 'var(--amber-warn)' : 'transparent',
                opacity: slot <= levelStars ? 1 : 0.4,
              }}
            />
          ))}
        </div>

        {/* Prev / Next / Retry */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={levelIndex <= 0}
            onClick={() => selectLevel(lang, levelIndex - 1)}
            aria-label="Previous level"
            className="neu-keycap rounded-xl p-2 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="font-code text-xs font-semibold tabular-nums whitespace-nowrap px-1">
            {String(levelIndex + 1).padStart(2, '0')}/30
          </span>

          <button
            type="button"
            disabled={levelIndex >= 29 || levelIndex >= maxUnlocked}
            onClick={() => selectLevel(lang, levelIndex + 1)}
            aria-label="Next unlocked level"
            title={
              levelIndex >= maxUnlocked
                ? 'Clear this level to unlock the next one'
                : 'Next level'
            }
            className="neu-keycap rounded-xl p-2 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={retryLevel}
            className="neu-keycap rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>

          <a
            href={currentMeta.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${currentMeta.docsLabel}`}
            title={`Open ${currentMeta.docsLabel}`}
            className="neu-keycap rounded-xl px-3 py-2 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0 min-h-[40px]"
            style={{ color: 'var(--cyber-cyan)' }}
          >
            <span>Docs</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
