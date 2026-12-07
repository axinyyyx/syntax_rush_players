import { useGame } from '../context/GameContext';
import { getStreakMultiplier } from '../utils/formulas';

export function HudGrid() {
  const { progress, typingState, sessionPoints, liveWpm, liveAccuracy } = useGame();
  const multiplier = getStreakMultiplier(typingState.streak);

  const cards = [
    {
      label: 'Speed',
      value: `${liveWpm.toFixed(1)}`,
      sub: 'WPM',
      color: 'var(--cyber-cyan)',
    },
    {
      label: 'Accuracy',
      value: `${liveAccuracy.toFixed(1)}%`,
      sub: `${typingState.errors} typo${typingState.errors === 1 ? '' : 's'}`,
      color: liveAccuracy >= 92 ? 'var(--neon-green)' : 'var(--laser-pink)',
    },
    {
      label: 'Streak',
      value: `${typingState.streak}`,
      sub: `${multiplier}x Multiplier`,
      color: multiplier >= 3 ? 'var(--amber-warn)' : 'var(--accent-primary)',
    },
    {
      label: 'Index',
      value: `${typingState.charIndex}/${typingState.targetCode.length}`,
      sub: 'Characters',
      color: 'var(--text-primary)',
    },
    {
      label: 'Score',
      value: `${(progress.totalScore + sessionPoints).toLocaleString()}`,
      sub: `+${sessionPoints} round`,
      color: 'var(--neon-green)',
    },
  ];

  return (
    <section
      aria-label="Live telemetry"
      className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4"
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className="neu-raised rounded-2xl px-4 py-3 flex flex-col justify-between gap-1"
        >
          <span className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            {card.label}
          </span>
          <div
            className="font-code text-xl sm:text-2xl font-bold tabular-nums leading-tight"
            style={{ color: card.color }}
          >
            {card.value}
          </div>
          <span
            className="font-code text-xs tabular-nums whitespace-nowrap"
            style={{ color: 'var(--text-muted)' }}
          >
            {card.sub}
          </span>
        </div>
      ))}
    </section>
  );
}
