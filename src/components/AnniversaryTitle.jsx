import React from 'react';
import { FloatingHeartsLayer, OrnamentalDivider } from './Decorations';
import { HeartIcon } from './Icons';

/**
 * Section 2: Clean, readable 25th Wedding Anniversary Title Section.
 */
export function AnniversaryTitle({ headings, parents, onContinue }) {
  return (
    <section
      id="stage-title"
      className="stage-section theme-intro-to-title"
      aria-label="Happy Wedding Anniversary Title"
      style={{ paddingTop: '6.5rem', paddingBottom: '5rem' }}
    >
      <FloatingHeartsLayer count={8} color="rgba(255, 118, 168, 0.25)" />

      <div className="stage-inner" style={{ textAlign: 'center', maxWidth: '860px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '62px',
            height: '62px',
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255, 77, 141, 0.28), rgba(212, 175, 55, 0.14) 65%, transparent)',
            border: '1px solid rgba(255, 158, 194, 0.45)',
            color: '#ff6ba3',
            marginBottom: '1.25rem',
          }}
          className="anim-small-heart"
        >
          <HeartIcon size={28} />
        </div>

        <h2
          className="gold-shimmer-text"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.1rem, 6vw, 4rem)',
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: '0.06em',
            margin: '0 auto 1rem',
            maxWidth: '860px',
          }}
        >
          {headings.mainTitle}
        </h2>

        {/* Parents' Names: Father first, Mother second */}
        <div
          style={{
            display: 'inline-block',
            padding: '0.6rem 1.65rem',
            borderRadius: '999px',
            background: 'rgba(58, 8, 20, 0.82)',
            border: '1px solid rgba(212, 175, 55, 0.52)',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.25rem, 2.8vw, 1.7rem)',
            fontWeight: 600,
            color: '#fffcf5',
            letterSpacing: '0.04em',
            marginBottom: '1rem',
          }}
        >
          {parents.coupleTitle}
        </div>

        <p
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(1.9rem, 4.4vw, 2.8rem)',
            color: '#ff9ec2',
            margin: '0 0 0.65rem',
          }}
        >
          {headings.subtitle}
        </p>

        <p
          className="section-subtitle"
          style={{ marginBottom: '0.5rem' }}
        >
          {headings.supportingText}
        </p>

        <OrnamentalDivider compact />

        <div style={{ marginTop: '1.75rem' }}>
          <button type="button" className="btn-gold" onClick={onContinue}>
            Continue ↓
          </button>
        </div>
      </div>
    </section>
  );
}
