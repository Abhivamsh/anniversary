import React from 'react';

/**
 * Stage 1 Countdown display (3 - 2 - 1) with pink/gold digital glow.
 */
export function Countdown({ count }) {
  if (count === null || count === undefined) return null;

  return (
    <div
      key={count}
      className="anim-countdown-pop"
      aria-live="polite"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        userSelect: 'none',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(5.5rem, 18vw, 10.5rem)',
          fontWeight: 700,
          lineHeight: 1,
          color: '#ffd1e3',
          textShadow:
            '0 0 24px rgba(255, 77, 141, 0.95), 0 0 58px rgba(255, 77, 141, 0.6), 0 0 90px rgba(212, 175, 55, 0.35)',
        }}
      >
        {count}
      </div>
      <div
        style={{
          fontSize: '0.88rem',
          letterSpacing: '0.24em',
          textTransform: 'uppercase',
          color: '#ff9ec2',
        }}
      >
        Getting Ready...
      </div>
    </div>
  );
}
