import React from 'react';
import { SmartImage } from './SmartImage';
import { FloatingHeartsLayer, OrnamentalDivider } from './Decorations';

/**
 * Coordinates forming a recognizable heart silhouette on desktop/tablet
 * for all 10 family photographs.
 */
const HEART_SLOTS = [
  { left: '50%', top: '24%', rot: '-2deg', delay: '0s' },
  { left: '29%', top: '13%', rot: '-7deg', delay: '0.4s' },
  { left: '71%', top: '13%', rot: '7deg', delay: '0.8s' },
  { left: '12%', top: '31%', rot: '-9deg', delay: '1.2s' },
  { left: '88%', top: '31%', rot: '9deg', delay: '1.6s' },
  { left: '17%', top: '54%', rot: '-6deg', delay: '2.0s' },
  { left: '83%', top: '54%', rot: '6deg', delay: '2.4s' },
  { left: '32%', top: '73%', rot: '-4deg', delay: '2.8s' },
  { left: '68%', top: '73%', rot: '4deg', delay: '3.2s' },
  { left: '50%', top: '87%', rot: '0deg', delay: '3.6s' },
];

/**
 * Section 4: Heart of Our Family (10-photo animated heart collage).
 * - Desktop: Floating heart arrangement with dotted connecting outline.
 * - Mobile: Clean, non-overlapping 2-3-2-2-1 heart layout.
 */
export function HeartCollage({ memoriesData, onOpenImage }) {
  const collagePhotos = memoriesData.photos.slice(0, 10);

  const mobileRows = [
    collagePhotos.slice(0, 2),
    collagePhotos.slice(2, 5),
    collagePhotos.slice(5, 7),
    collagePhotos.slice(7, 9),
    collagePhotos.slice(9, 10),
  ];

  return (
    <section
      id="stage-memories"
      className="stage-section theme-collage-night"
      aria-label="Heart of Our Family"
    >
      <FloatingHeartsLayer count={10} color="rgba(255, 77, 141, 0.28)" />

      <div className="stage-inner" style={{ textAlign: 'center' }}>
        <h2 className="section-heading">{memoriesData.heading}</h2>
        <p className="section-subtitle">{memoriesData.subtitle}</p>

        <OrnamentalDivider compact />

        {/* Desktop / Tablet Floating Heart Canvas */}
        <div className="heart-collage-desktop">
          <svg
            viewBox="0 0 800 660"
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          >
            <path
              d="M400 165 C355 72 195 55 118 175 C55 275 110 420 400 590 C690 420 745 275 682 175 C605 55 445 72 400 165 Z"
              fill="rgba(255, 77, 141, 0.05)"
              stroke="rgba(255, 118, 168, 0.45)"
              strokeWidth="2.5"
              strokeDasharray="8 8"
            />
          </svg>

          {collagePhotos.map((photo, idx) => {
            const slot = HEART_SLOTS[idx];
            return (
              <div
                key={photo.id}
                className="heart-tile"
                style={{
                  left: slot.left,
                  top: slot.top,
                  '--tile-rot': slot.rot,
                  animationDelay: slot.delay,
                }}
              >
                <SmartImage
                  src={photo.src}
                  alt={photo.title}
                  label={photo.title}
                  aspectRatio="1 / 1"
                  onClick={() => onOpenImage(photo, idx)}
                />
              </div>
            );
          })}
        </div>

        {/* Mobile Symmetrical Non-Overlapping Heart Layout */}
        <div className="heart-collage-mobile">
          {mobileRows.map((row, rowIdx) => (
            <div
              key={rowIdx}
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: rowIdx === 0 ? '1.35rem' : '0.65rem',
                width: '100%',
              }}
            >
              {row.map((photo) => {
                const idx = collagePhotos.findIndex((p) => p.id === photo.id);
                return (
                  <div
                    key={photo.id}
                    className="heart-tile-mobile"
                    style={{
                      width: row.length === 3 ? '30%' : row.length === 2 ? '37%' : '44%',
                      maxWidth: '150px',
                    }}
                  >
                    <SmartImage
                      src={photo.src}
                      alt={photo.title}
                      label={photo.title}
                      aspectRatio="1 / 1"
                      onClick={() => onOpenImage(photo, idx)}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .heart-collage-desktop {
          position: relative;
          width: 100%;
          max-width: 800px;
          height: clamp(470px, 76vw, 640px);
          margin: 2rem auto 0;
        }

        .heart-tile {
          position: absolute;
          width: clamp(84px, 13.5vw, 118px);
          transform: translate(-50%, -50%) rotate(var(--tile-rot, 0deg));
          border-radius: 14px;
          padding: 4px;
          background: linear-gradient(135deg, rgba(255, 77, 141, 0.85), rgba(212, 175, 55, 0.85));
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.55), 0 0 18px rgba(255, 77, 141, 0.35);
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease, z-index 0s;
          animation: heartTileFloat 4.8s ease-in-out infinite;
          z-index: 2;
        }

        .heart-tile .smart-image-wrap,
        .heart-tile .smart-image-fallback {
          border-radius: 10px;
        }

        .heart-tile:hover {
          z-index: 10;
          transform: translate(-50%, -50%) scale(1.14) rotate(0deg);
          box-shadow: 0 18px 36px rgba(0, 0, 0, 0.7), 0 0 28px rgba(247, 222, 138, 0.6);
        }

        @keyframes heartTileFloat {
          0%, 100% {
            margin-top: 0px;
          }
          50% {
            margin-top: -8px;
          }
        }

        .heart-collage-mobile {
          display: none;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1.75rem;
        }

        .heart-tile-mobile {
          border-radius: 12px;
          padding: 3px;
          background: linear-gradient(135deg, rgba(255, 77, 141, 0.85), rgba(212, 175, 55, 0.85));
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.45), 0 0 12px rgba(255, 77, 141, 0.25);
          cursor: pointer;
          transition: transform 0.25s ease;
        }

        .heart-tile-mobile:active {
          transform: scale(0.97);
        }

        .heart-tile-mobile .smart-image-wrap,
        .heart-tile-mobile .smart-image-fallback {
          border-radius: 9px;
        }

        @media (max-width: 767px) {
          .heart-collage-desktop {
            display: none;
          }
          .heart-collage-mobile {
            display: flex;
          }
        }
      `}</style>
    </section>
  );
}
