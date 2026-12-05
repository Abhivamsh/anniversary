import React, { useState } from 'react';
import { FloatingHeartsLayer, OrnamentalDivider } from './Decorations';
import { HeartIcon } from './Icons';
import { soundEngine } from '../utils/soundEngine';

/**
 * Section 5: Interactive Family Letter in simple, heartfelt everyday English.
 */
export function LoveMessage({ letterData }) {
  const [letterOpen, setLetterOpen] = useState(false);

  const toggleLetter = () => {
    const next = !letterOpen;
    setLetterOpen(next);
    if (next) {
      soundEngine.playCardOpen();
    } else {
      soundEngine.playSoftClick();
    }
  };

  return (
    <section
      id="stage-letter"
      className="stage-section theme-maroon-royal"
      aria-label="A Message from Our Family"
    >
      <FloatingHeartsLayer count={8} color="rgba(212, 175, 55, 0.24)" />

      <div className="stage-inner" style={{ textAlign: 'center', maxWidth: '820px' }}>
        <h2 className="section-heading">{letterData.heading}</h2>

        <OrnamentalDivider compact />

        <div style={{ marginTop: '1.5rem' }}>
          <button
            type="button"
            className="btn-gold"
            onClick={toggleLetter}
            aria-expanded={letterOpen}
          >
            <HeartIcon size={16} />
            {letterOpen ? letterData.closeButton : letterData.openButton}
          </button>

          {letterOpen && (
            <article
              className="ornate-card anim-fade-up"
              style={{
                marginTop: '1.75rem',
                padding: 'clamp(1.65rem, 4.5vw, 2.85rem)',
                textAlign: 'left',
                background: 'linear-gradient(160deg, #fffaf0 0%, #f8ebd4 100%)',
                color: '#340914',
                border: '2px solid #d4af37',
                boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  borderBottom: '1px solid rgba(158, 123, 34, 0.35)',
                  paddingBottom: '0.85rem',
                  marginBottom: '1.25rem',
                }}
              >
                <h3
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.15rem, 2.6vw, 1.45rem)',
                    color: '#5a0e21',
                  }}
                >
                  {letterData.heading}
                </h3>
                <span style={{ color: '#b41b4b' }}>
                  <HeartIcon size={22} />
                </span>
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.25rem, 2.8vw, 1.45rem)',
                  fontWeight: 600,
                  color: '#7a122e',
                  margin: '0 0 1.15rem',
                }}
              >
                {letterData.salutation}
              </p>

              {letterData.paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: 'clamp(1rem, 2.2vw, 1.12rem)',
                    lineHeight: 1.78,
                    color: '#3d0b18',
                    margin: '0 0 1.1rem',
                  }}
                >
                  {para}
                </p>
              ))}

              <div style={{ marginTop: '1.75rem', textAlign: 'right' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.05rem',
                    fontWeight: 500,
                    color: '#5a0e21',
                  }}
                >
                  {letterData.signOff}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#8f1738',
                    marginTop: '0.25rem',
                  }}
                >
                  {letterData.signature}
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
