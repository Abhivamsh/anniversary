import React from 'react';
import { SmartImage } from './SmartImage';
import {
  BrassLamp,
  FloatingHeartsLayer,
  JasmineGarlandBorder,
  OrnamentalDivider,
} from './Decorations';
import { ExpandIcon, HeartIcon, ReplayIcon } from './Icons';

/**
 * Section 7: Final Maroon-and-Gold Celebration Screen.
 */
export function FinalCelebration({
  finaleData,
  parents,
  finalPhotoSrc,
  onOpenImage,
  onReplay,
}) {
  return (
    <section
      id="stage-finale"
      className="stage-section theme-finale"
      aria-label="Final Celebration"
      style={{ paddingTop: '5.5rem', paddingBottom: '5rem' }}
    >
      <JasmineGarlandBorder />
      <FloatingHeartsLayer count={10} color="rgba(255, 118, 168, 0.3)" />

      <div className="stage-inner" style={{ textAlign: 'center', maxWidth: '840px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            marginBottom: '1rem',
          }}
        >
          <BrassLamp size={34} />
          <div className="anim-heart-pulse" style={{ color: '#ff6ba3' }}>
            <HeartIcon size={40} />
          </div>
          <BrassLamp size={34} />
        </div>

        <h2
          className="gold-shimmer-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 5.2vw, 3.4rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            margin: '0 0 0.75rem',
            letterSpacing: '0.04em',
          }}
        >
          {finaleData.heading}
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
            fontWeight: 600,
            color: '#ff9ec2',
            margin: '0 0 1.25rem',
          }}
        >
          {parents.coupleTitle}
        </p>

        <OrnamentalDivider compact />

        {/* Traditional South Indian Celebration Scene */}
        <div
          className="ornate-card"
          style={{
            maxWidth: '560px',
            margin: '1.75rem auto',
            padding: '0.9rem',
            background:
              'linear-gradient(155deg, rgba(84, 12, 30, 0.92), rgba(32, 4, 12, 0.96))',
          }}
        >
          <div
            style={{
              position: 'relative',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '2px solid rgba(212, 175, 55, 0.65)',
              cursor: 'pointer',
            }}
          >
            <SmartImage
              src={finalPhotoSrc}
              alt="Traditional South Indian wedding celebration lamps and jasmine"
              label="Wedding Celebration"
              aspectRatio="16 / 10"
              onClick={() =>
                onOpenImage({
                  src: finalPhotoSrc,
                  title: finaleData.heading,
                  caption: finaleData.closingMessage,
                })
              }
            />

            <button
              type="button"
              onClick={() =>
                onOpenImage({
                  src: finalPhotoSrc,
                  title: finaleData.heading,
                  caption: finaleData.closingMessage,
                })
              }
              aria-label="Enlarge celebration image"
              style={{
                position: 'absolute',
                bottom: '0.7rem',
                right: '0.7rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.38rem',
                padding: '0.4rem 0.8rem',
                borderRadius: '999px',
                border: '1px solid rgba(212, 175, 55, 0.6)',
                background: 'rgba(24, 3, 9, 0.85)',
                color: '#f7de8a',
                fontSize: '0.76rem',
              }}
            >
              <ExpandIcon size={13} /> Enlarge
            </button>
          </div>
        </div>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(1.05rem, 2.3vw, 1.22rem)',
            lineHeight: 1.75,
            color: '#fffcf5',
            maxWidth: '660px',
            margin: '1.5rem auto 0.75rem',
          }}
        >
          {finaleData.closingMessage}
        </p>

        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.15rem, 2.4vw, 1.35rem)',
            color: '#f7de8a',
            margin: '0 0 2rem',
          }}
        >
          {finaleData.additionalLine}
        </p>

        <button type="button" className="btn-gold" onClick={onReplay}>
          <ReplayIcon size={17} /> {finaleData.replayButtonText}
        </button>
      </div>
    </section>
  );
}
