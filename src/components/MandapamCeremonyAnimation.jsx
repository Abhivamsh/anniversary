import React, { useEffect, useRef, useState } from 'react';
import { BrassLamp, JasmineGarlandBorder, OrnamentalDivider } from './Decorations';
import { HeartIcon, PauseIcon, PlayIcon, ReplayIcon } from './Icons';
import { soundEngine } from '../utils/soundEngine';

const CYCLE_DURATION_MS = 8600;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeInOut(t) {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function GarlandLoop({ scaleX = 1, scaleY = 1, flipColor = false }) {
  const beads = [
    { x: -28, y: -12, c: '#fffcf5', r: 4.5 },
    { x: -24, y: 2, c: flipColor ? '#ff9ec2' : '#ff4d8d', r: 4.8 },
    { x: -16, y: 15, c: '#fffcf5', r: 5 },
    { x: -6, y: 23, c: '#f7de8a', r: 4.4 },
    { x: 0, y: 25, c: flipColor ? '#ff4d8d' : '#ff6ba3', r: 5.8 },
    { x: 6, y: 23, c: '#f7de8a', r: 4.4 },
    { x: 16, y: 15, c: '#fffcf5', r: 5 },
    { x: 24, y: 2, c: flipColor ? '#ff9ec2' : '#ff4d8d', r: 4.8 },
    { x: 28, y: -12, c: '#fffcf5', r: 4.5 },
  ];

  return (
    <g transform={`scale(${scaleX}, ${scaleY})`}>
      <path
        d="M -29 -14 Q 0 38 29 -14"
        fill="none"
        stroke="#d4af37"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {beads.map((b, idx) => (
        <circle
          key={idx}
          cx={b.x}
          cy={b.y}
          r={b.r}
          fill={b.c}
          stroke="rgba(45, 5, 14, 0.35)"
          strokeWidth="0.6"
        />
      ))}
    </g>
  );
}

/**
 * Section 3: The Garland Exchange (Animated Ceremony only).
 * Retains the traditional South Indian mandap, jasmine garlands, brass lamps,
 * smooth bride & groom garland exchange, heart burst, and Pause/Replay/Continue controls.
 */
export function MandapamCeremonyAnimation({ ceremonyData, parentsTitle, onContinue }) {
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const elapsedRef = useRef(0);
  const lastTimeRef = useRef(null);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return undefined;
    }

    let rafId = null;

    const tick = (now) => {
      if (lastTimeRef.current !== null) {
        const dt = now - lastTimeRef.current;
        elapsedRef.current = (elapsedRef.current + dt) % CYCLE_DURATION_MS;
      }
      lastTimeRef.current = now;
      setProgress(elapsedRef.current / CYCLE_DURATION_MS);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  const handleReplay = () => {
    soundEngine.playSoftClick();
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setIsPlaying(true);
  };

  const groomStep =
    progress < 0.12
      ? 0
      : progress < 0.38
      ? easeInOut((progress - 0.12) / 0.14) * (1 - clamp01((progress - 0.32) / 0.08))
      : 0;

  const brideStep =
    progress < 0.38
      ? 0
      : progress < 0.64
      ? easeInOut((progress - 0.38) / 0.14) * (1 - clamp01((progress - 0.58) / 0.08))
      : 0;

  const groomShiftX = groomStep * 34;
  const brideShiftX = -brideStep * 34;

  // Groom's garland -> travels onto Bride
  let g1X = 296 + groomShiftX;
  let g1Y = 226;
  let g1Scale = 0.92;
  let g1Opacity = 1;

  if (progress >= 0.12 && progress < 0.38) {
    const t = easeInOut((progress - 0.12) / 0.22);
    if (t < 0.55) {
      const sub = t / 0.55;
      g1X = lerp(296 + groomShiftX, 510 + brideShiftX, sub);
      g1Y = lerp(226, 116, sub) - Math.sin(sub * Math.PI) * 38;
      g1Scale = lerp(0.92, 1.12, sub);
    } else {
      const sub = (t - 0.55) / 0.45;
      g1X = 510 + brideShiftX;
      g1Y = lerp(116, 204, sub);
      g1Scale = lerp(1.12, 1.0, sub);
    }
  } else if (progress >= 0.38 && progress < 0.94) {
    g1X = 510 + brideShiftX;
    g1Y = 204;
    g1Scale = 1.0;
  } else if (progress >= 0.94) {
    g1Opacity = 1 - (progress - 0.94) / 0.06;
    g1X = 510;
    g1Y = 204;
  }

  // Bride's garland -> travels onto Groom
  let g2X = 464 + brideShiftX;
  let g2Y = 230;
  let g2Scale = 0.92;
  let g2Opacity = 1;

  if (progress >= 0.38 && progress < 0.64) {
    const t = easeInOut((progress - 0.38) / 0.22);
    if (t < 0.55) {
      const sub = t / 0.55;
      g2X = lerp(464 + brideShiftX, 250 + groomShiftX, sub);
      g2Y = lerp(230, 110, sub) - Math.sin(sub * Math.PI) * 38;
      g2Scale = lerp(0.92, 1.12, sub);
    } else {
      const sub = (t - 0.55) / 0.45;
      g2X = 250 + groomShiftX;
      g2Y = lerp(110, 198, sub);
      g2Scale = lerp(1.12, 1.0, sub);
    }
  } else if (progress >= 0.64 && progress < 0.94) {
    g2X = 250 + groomShiftX;
    g2Y = 198;
    g2Scale = 1.0;
  } else if (progress >= 0.94) {
    g2Opacity = 1 - (progress - 0.94) / 0.06;
    g2X = 250;
    g2Y = 198;
  }

  const unionBurst =
    progress >= 0.62 && progress < 0.96
      ? Math.sin(clamp01((progress - 0.62) / 0.34) * Math.PI)
      : 0;

  let statusText = ceremonyData.statusReady;
  if (progress >= 0.12 && progress < 0.38) {
    statusText = ceremonyData.statusGroom;
  } else if (progress >= 0.38 && progress < 0.64) {
    statusText = ceremonyData.statusBride;
  } else if (progress >= 0.64) {
    statusText = ceremonyData.statusComplete;
  }

  const petals = [
    { x: 240, offset: 0.0, c: '#fffcf5' },
    { x: 295, offset: 0.15, c: '#ff9ec2' },
    { x: 345, offset: 0.05, c: '#f7de8a' },
    { x: 380, offset: 0.22, c: '#ff4d8d' },
    { x: 425, offset: 0.08, c: '#fffcf5' },
    { x: 470, offset: 0.18, c: '#ff9ec2' },
    { x: 520, offset: 0.04, c: '#f7de8a' },
  ];

  return (
    <section
      id="stage-garland"
      className="stage-section theme-maroon-royal"
      aria-label="The Garland Exchange"
    >
      <JasmineGarlandBorder />

      <div className="stage-inner" style={{ textAlign: 'center', maxWidth: '880px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.85rem',
            marginBottom: '0.5rem',
          }}
        >
          <BrassLamp size={28} />
          <h2 className="section-heading" style={{ margin: 0 }}>
            {ceremonyData.heading}
          </h2>
          <BrassLamp size={28} />
        </div>

        <p className="section-subtitle" style={{ marginBottom: '0.5rem' }}>
          {ceremonyData.subtitle}
        </p>
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-serif)',
            fontSize: '1.12rem',
            color: '#f7de8a',
            letterSpacing: '0.04em',
          }}
        >
          {parentsTitle}
        </p>

        <OrnamentalDivider compact />

        <div
          className="ornate-card"
          style={{
            padding: 'clamp(0.85rem, 2.5vw, 1.35rem)',
            marginTop: '1.5rem',
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '2px solid rgba(212, 175, 55, 0.55)',
              background:
                'radial-gradient(circle at 50% 35%, rgba(255, 77, 141, 0.18), transparent 60%), linear-gradient(180deg, #3c0816 0%, #1c030a 100%)',
              boxShadow: 'inset 0 0 40px rgba(0, 0, 0, 0.55)',
            }}
          >
            <svg
              viewBox="0 0 760 400"
              role="img"
              aria-label="Animated South Indian bride and groom exchanging jasmine and rose garlands"
              style={{ width: '100%', height: 'auto', display: 'block' }}
            >
              <defs>
                <radialGradient id="mandapGlow" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#ff7aa8" stopOpacity="0.24" />
                  <stop offset="55%" stopColor="#d4af37" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#1b030a" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="pillarGold" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#8a6513" />
                  <stop offset="50%" stopColor="#f7de8a" />
                  <stop offset="100%" stopColor="#8a6513" />
                </linearGradient>
                <linearGradient id="sareeMaroon" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9c1034" />
                  <stop offset="100%" stopColor="#56091d" />
                </linearGradient>
              </defs>

              <rect x="0" y="0" width="760" height="400" fill="url(#mandapGlow)" />

              <rect x="44" y="65" width="22" height="282" rx="4" fill="url(#pillarGold)" opacity="0.82" />
              <rect x="694" y="65" width="22" height="282" rx="4" fill="url(#pillarGold)" opacity="0.82" />
              <path d="M 55 90 Q 380 8 705 90" fill="none" stroke="#d4af37" strokeWidth="5" opacity="0.88" />
              <path
                d="M 68 104 Q 380 28 692 104"
                fill="none"
                stroke="#ff9ec2"
                strokeWidth="2"
                strokeDasharray="6 6"
                opacity="0.7"
              />

              {[140, 220, 300, 380, 460, 540, 620].map((cx, idx) => (
                <g key={idx} opacity="0.9">
                  <line
                    x1={cx}
                    y1={idx === 3 ? 46 : idx === 2 || idx === 4 ? 52 : 66}
                    x2={cx}
                    y2={idx === 3 ? 82 : 95}
                    stroke="#d4af37"
                    strokeWidth="1.4"
                  />
                  <circle cx={cx} cy={idx === 3 ? 62 : 76} r="4" fill="#fffcf5" />
                  <circle cx={cx} cy={idx === 3 ? 74 : 88} r="4.5" fill="#fffcf5" />
                  <circle cx={cx} cy={idx === 3 ? 84 : 98} r="4" fill="#ff4d8d" />
                </g>
              ))}

              <rect x="30" y="344" width="700" height="14" rx="7" fill="url(#pillarGold)" opacity="0.85" />
              <rect x="15" y="358" width="730" height="42" fill="#2a0510" />

              {[104, 656].map((lx, idx) => (
                <g key={idx} transform={`translate(${lx}, 268)`}>
                  <ellipse cx="0" cy="-2" rx="18" ry="18" fill="rgba(255, 196, 70, 0.22)" />
                  <path d="M 0 -14 C 5 -6 6 2 0 7 C -6 2 -5 -6 0 -14 Z" fill="#ffbe44" />
                  <path d="M -12 10 H 12 L 7 18 H -7 Z" fill="#d4af37" />
                  <rect x="-2.5" y="18" width="5" height="46" fill="#b99024" />
                  <path d="M -14 74 L -7 64 H 7 L 14 74 Z" fill="#d4af37" />
                </g>
              ))}

              {/* Groom (Left) */}
              <g transform={`translate(${groomShiftX}, 0)`}>
                <ellipse cx="250" cy="346" rx="46" ry="7" fill="rgba(0,0,0,0.42)" />
                <path d="M 218 256 L 282 256 L 290 342 L 210 342 Z" fill="#fff7e6" />
                <rect x="210" y="328" width="80" height="8" fill="#d4af37" />
                <line x1="250" y1="256" x2="250" y2="342" stroke="#e4cfa0" strokeWidth="1.5" />
                <path d="M 214 192 Q 250 182 286 192 L 286 258 L 214 258 Z" fill="#fffaf0" />
                <path d="M 218 192 L 246 190 L 282 254 L 258 256 Z" fill="#7a0d29" opacity="0.92" />
                <path d="M 222 192 L 230 191 L 266 255 L 258 256 Z" fill="#f7de8a" />
                <path d="M 276 202 Q 294 214 296 226" fill="none" stroke="#d99b6c" strokeWidth="10" strokeLinecap="round" />
                <path d="M 266 202 Q 284 216 290 226" fill="none" stroke="#fffaf0" strokeWidth="12" strokeLinecap="round" />
                <rect x="241" y="168" width="18" height="22" rx="6" fill="#d99b6c" />
                <ellipse cx="250" cy="144" rx="26" ry="30" fill="#d99b6c" />
                <path d="M 223 138 Q 226 108 252 110 Q 277 110 276 138 Q 264 122 250 123 Q 236 122 223 138 Z" fill="#1d1215" />
                <line x1="250" y1="127" x2="250" y2="134" stroke="#f7de8a" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="250" cy="134" r="2" fill="#d9264e" />
                <circle cx="241" cy="143" r="2.2" fill="#1e0b10" />
                <circle cx="260" cy="143" r="2.2" fill="#1e0b10" />
                <path d="M 243 156 Q 252 162 260 155" fill="none" stroke="#632620" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Bride (Right) */}
              <g transform={`translate(${brideShiftX}, 0)`}>
                <ellipse cx="510" cy="346" rx="48" ry="7" fill="rgba(0,0,0,0.42)" />
                <path d="M 476 254 L 544 254 L 558 342 L 464 342 Z" fill="url(#sareeMaroon)" />
                <path d="M 465 326 L 556 326 L 558 342 L 464 342 Z" fill="#d4af37" />
                <line x1="498" y1="254" x2="494" y2="342" stroke="#f7de8a" strokeWidth="1.2" opacity="0.6" />
                <line x1="512" y1="254" x2="512" y2="342" stroke="#f7de8a" strokeWidth="1.2" opacity="0.6" />
                <line x1="526" y1="254" x2="530" y2="342" stroke="#f7de8a" strokeWidth="1.2" opacity="0.6" />
                <path d="M 476 196 Q 510 186 544 196 L 544 256 L 476 256 Z" fill="#6b0a24" />
                <path d="M 480 198 L 538 254 L 516 256 L 476 212 Z" fill="#d4af37" opacity="0.92" />
                <path d="M 495 196 Q 510 212 525 196" fill="none" stroke="#f7de8a" strokeWidth="3.2" />
                <path d="M 484 206 Q 466 218 464 230" fill="none" stroke="#e0a374" strokeWidth="9" strokeLinecap="round" />
                <circle cx="536" cy="156" r="14" fill="#1d1215" />
                <path d="M 530 138 Q 548 148 544 168" fill="none" stroke="#fffcf5" strokeWidth="6" strokeLinecap="round" strokeDasharray="3 6" />
                <rect x="502" y="174" width="16" height="20" rx="6" fill="#e0a374" />
                <ellipse cx="510" cy="152" rx="24" ry="28" fill="#e0a374" />
                <path d="M 485 148 Q 486 118 512 118 Q 536 118 536 148 Q 524 132 510 134 Q 496 132 485 148 Z" fill="#1d1215" />
                <circle cx="510" cy="133" r="3" fill="#f7de8a" />
                <circle cx="510" cy="142" r="2.3" fill="#d9264e" />
                <circle cx="534" cy="158" r="4" fill="#f7de8a" />
                <circle cx="501" cy="151" r="2.1" fill="#1e0b10" />
                <circle cx="519" cy="151" r="2.1" fill="#1e0b10" />
                <path d="M 502 164 Q 510 170 518 164" fill="none" stroke="#8c2638" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Animated Garlands */}
              <g transform={`translate(${g1X}, ${g1Y})`} opacity={g1Opacity}>
                <GarlandLoop scaleX={g1Scale} scaleY={g1Scale} flipColor={false} />
              </g>
              <g transform={`translate(${g2X}, ${g2Y})`} opacity={g2Opacity}>
                <GarlandLoop scaleX={g2Scale} scaleY={g2Scale} flipColor={true} />
              </g>

              {/* Union Burst Petals & Heart */}
              {unionBurst > 0.02 && (
                <g opacity={unionBurst}>
                  <g transform={`translate(380, ${172 - unionBurst * 26}) scale(${0.8 + unionBurst * 0.35})`}>
                    <path
                      d="M0 16 C-2 16 -4 15 -6 13 C-19 2 -28 -8 -28 -18 C-28 -26 -21 -33 -13 -33 C-8 -33 -3 -30 0 -25 C3 -30 8 -33 13 -33 C21 -33 28 -26 28 -18 C28 -8 19 2 6 13 C4 15 2 16 0 16 Z"
                      fill="#ff4d8d"
                      stroke="#f7de8a"
                      strokeWidth="2"
                    />
                  </g>
                  {petals.map((p, idx) => {
                    const fallT = clamp01((progress - 0.62) / 0.34 + p.offset);
                    const py = 78 + fallT * 185;
                    const px = p.x + Math.sin(fallT * 8 + idx) * 10;
                    return (
                      <ellipse
                        key={idx}
                        cx={px}
                        cy={py}
                        rx="4.2"
                        ry="2.6"
                        transform={`rotate(${fallT * 140}, ${px}, ${py})`}
                        fill={p.c}
                      />
                    );
                  })}
                </g>
              )}
            </svg>

            <div
              style={{
                padding: '0.7rem 1rem',
                background: 'rgba(18, 2, 7, 0.88)',
                borderTop: '1px solid rgba(212, 175, 55, 0.32)',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.65rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1rem, 2.2vw, 1.15rem)',
                  color: '#f7de8a',
                  textAlign: 'left',
                }}
              >
                {statusText}
              </span>

              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-outline-gold"
                  style={{ padding: '0.38rem 0.82rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setIsPlaying((p) => !p);
                  }}
                >
                  {isPlaying ? <PauseIcon size={13} /> : <PlayIcon size={13} />}
                  {isPlaying ? 'Pause' : 'Resume'}
                </button>

                <button
                  type="button"
                  className="btn-outline-gold"
                  style={{ padding: '0.38rem 0.82rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                  onClick={handleReplay}
                >
                  <ReplayIcon size={13} /> Replay
                </button>

                {onContinue && (
                  <button
                    type="button"
                    className="btn-gold"
                    style={{ padding: '0.38rem 0.88rem', fontSize: '0.78rem', whiteSpace: 'nowrap' }}
                    onClick={onContinue}
                  >
                    <HeartIcon size={13} /> Continue ↓
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
