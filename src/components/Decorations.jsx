import React from 'react';
import { HeartIcon } from './Icons';

/**
 * Traditional South Indian ornamental lotus & gold-filigree divider.
 */
export function OrnamentalDivider({ compact = false }) {
  return (
    <div
      aria-hidden="true"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.85rem',
        margin: compact ? '1rem auto' : '1.65rem auto',
        maxWidth: '340px',
        opacity: 0.92,
      }}
    >
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.75))',
        }}
      />
      <svg width="46" height="22" viewBox="0 0 46 22" fill="none">
        <path
          d="M23 2C25.5 6.5 29 9.5 34 11C29 12.5 25.5 15.5 23 20C20.5 15.5 17 12.5 12 11C17 9.5 20.5 6.5 23 2Z"
          fill="#d4af37"
          fillOpacity="0.88"
        />
        <circle cx="7" cy="11" r="2.2" fill="#fffcf5" fillOpacity="0.85" />
        <circle cx="39" cy="11" r="2.2" fill="#fffcf5" fillOpacity="0.85" />
      </svg>
      <span
        style={{
          flex: 1,
          height: '1px',
          background: 'linear-gradient(90deg, rgba(212,175,55,0.75), transparent)',
        }}
      />
    </div>
  );
}

/**
 * Hanging jasmine flower garland (mallipoo toranam) SVG border for South Indian wedding charm.
 */
export function JasmineGarlandBorder() {
  const loops = Array.from({ length: 12 }, (_, idx) => idx);
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '46px',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: 0.85,
      }}
    >
      <svg
        viewBox="0 0 1200 60"
        preserveAspectRatio="none"
        style={{ width: '100%', height: '100%' }}
      >
        {loops.map((i) => {
          const x1 = i * 100;
          const xm = x1 + 50;
          const x2 = x1 + 100;
          return (
            <g key={i}>
              <path
                d={`M ${x1} 4 Q ${xm} 38 ${x2} 4`}
                fill="none"
                stroke="#d4af37"
                strokeWidth="1.4"
                strokeOpacity="0.65"
              />
              {/* Jasmine buds */}
              <circle cx={x1 + 22} cy="16" r="4" fill="#fffcf5" />
              <circle cx={x1 + 36} cy="21" r="4.5" fill="#fffcf5" />
              <circle cx={xm} cy="24" r="5" fill="#ff9ec2" />
              <circle cx={x1 + 64} cy="21" r="4.5" fill="#fffcf5" />
              <circle cx={x1 + 78} cy="16" r="4" fill="#fffcf5" />
              {/* Gold bell tassel */}
              <circle cx={xm} cy="34" r="2.6" fill="#f7de8a" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Traditional South Indian Brass Lamp (Kuthuvilakku) icon with animated warm flame.
 */
export function BrassLamp({ size = 44 }) {
  return (
    <svg
      width={size}
      height={size * 1.35}
      viewBox="0 0 60 82"
      fill="none"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 0 12px rgba(247, 222, 138, 0.35))' }}
    >
      {/* Flame */}
      <path
        d="M30 4C34 11 36 17 30 23C24 17 26 11 30 4Z"
        fill="#ffbe44"
        style={{ transformOrigin: '30px 22px', animation: 'lampFlame 1.6s ease-in-out infinite' }}
      />
      <path d="M30 10C32 14 33 18 30 22C27 18 28 14 30 10Z" fill="#fff7d6" />
      {/* Oil bowl */}
      <path d="M16 26H44L38 35H22L16 26Z" fill="#d4af37" />
      <ellipse cx="30" cy="26" rx="14" ry="3" fill="#f7de8a" />
      {/* Stem */}
      <rect x="27.5" y="35" width="5" height="28" rx="2" fill="#b99024" />
      <ellipse cx="30" cy="48" rx="6.5" ry="2.5" fill="#f7de8a" />
      {/* Base */}
      <path d="M18 72L24 63H36L42 72H18Z" fill="#d4af37" />
      <rect x="14" y="72" width="32" height="4" rx="2" fill="#f7de8a" />
    </svg>
  );
}

/**
 * Subtle ambient floating hearts & stars layer for romantic sections.
 */
export function FloatingHeartsLayer({ count = 10, color = 'rgba(255, 158, 194, 0.35)' }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(i * 19 + 7) % 92}%`,
    bottom: `${(i * 13) % 35}%`,
    delay: `${(i * 0.85) % 6}s`,
    duration: `${6 + (i % 4) * 1.8}s`,
    size: 10 + (i % 3) * 5,
  }));

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            position: 'absolute',
            left: p.left,
            bottom: p.bottom,
            color,
            animation: `floatParticle ${p.duration} ease-in-out ${p.delay} infinite`,
          }}
        >
          <HeartIcon size={p.size} />
        </span>
      ))}
    </div>
  );
}
