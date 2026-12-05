import React from 'react';

/**
 * Glowing pulsing pink-and-gold SVG heart revealed right after the 3-2-1 countdown.
 */
export function HeartAnimation({ size = 148, subtitle = '25 Years of Love' }) {
  return (
    <div
      className="anim-fade-up"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1.25rem',
        textAlign: 'center',
      }}
    >
      <div
        className="anim-heart-pulse"
        style={{
          position: 'relative',
          width: size,
          height: size,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="glowingHeartGrad" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#ffc2da" />
              <stop offset="45%" stopColor="#ff4d8d" />
              <stop offset="100%" stopColor="#9e0b40" />
            </radialGradient>
            <linearGradient id="heartRimGrad" x1="0" y1="0" x2="120" y2="120">
              <stop offset="0%" stopColor="#ffd1e3" />
              <stop offset="50%" stopColor="#ff4d8d" />
              <stop offset="100%" stopColor="#f7de8a" />
            </linearGradient>
          </defs>
          <path
            d="M60 104C58.2 104 56.5 103.3 55.2 102.1C33.4 82.8 14 66.2 14 43.8C14 27.6 26.8 15 42.8 15C50.7 15 58.1 18.6 60 24.1C61.9 18.6 69.3 15 77.2 15C93.2 15 106 27.6 106 43.8C106 66.2 86.6 82.8 64.8 102.1C63.5 103.3 61.8 104 60 104Z"
            fill="url(#glowingHeartGrad)"
            stroke="url(#heartRimGrad)"
            strokeWidth="2.6"
          />
        </svg>
      </div>

      {subtitle && (
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
            letterSpacing: '0.08em',
            color: '#ffdce9',
            textShadow: '0 0 16px rgba(255, 77, 141, 0.65)',
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
