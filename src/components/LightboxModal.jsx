import React, { useEffect, useState } from 'react';
import { SmartImage } from './SmartImage';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';

/**
 * Accessible Lightbox modal with smooth opening & closing transitions
 * for viewing photos up close from Heart of Our Family and Finale.
 */
export function LightboxModal({ item, index, total, hasMultiple, onClose, onPrev, onNext }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!item) {
      setVisible(false);
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => setVisible(true));
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
      if (hasMultiple && e.key === 'ArrowLeft') onPrev();
      if (hasMultiple && e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, hasMultiple, onPrev, onNext]);

  const handleClose = () => {
    setVisible(false);
    window.setTimeout(() => {
      onClose();
    }, 220);
  };

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title || 'Family photo'}
      onClick={handleClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        background: 'rgba(8, 2, 5, 0.9)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.22s ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ornate-card"
        style={{
          width: '100%',
          maxWidth: '820px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '1.2rem',
          background: 'linear-gradient(155deg, #3b0816, #1b0309)',
          border: '1px solid rgba(212, 175, 55, 0.65)',
          transform: visible ? 'scale(1) translateY(0)' : 'scale(0.94) translateY(10px)',
          opacity: visible ? 1 : 0,
          transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease',
        }}
      >
        {/* Top Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            marginBottom: '0.85rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: '#f7de8a',
            }}
          >
            {hasMultiple && index !== null ? `${index + 1} of ${total}` : item.title || 'Family Photo'}
          </span>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close photo"
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              background: 'rgba(24, 3, 9, 0.85)',
              color: '#fffcf5',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        {/* Enlarged Image */}
        <div
          style={{
            position: 'relative',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '1px solid rgba(212, 175, 55, 0.45)',
            background: '#120207',
          }}
        >
          <SmartImage
            src={item.src}
            alt={item.title || 'Family memory'}
            label={item.title || 'Add Family Photo'}
            aspectRatio="auto"
            objectFit="contain"
            style={{ maxHeight: '68vh', width: '100%' }}
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '0.65rem',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  border: '1px solid rgba(212, 175, 55, 0.6)',
                  background: 'rgba(20, 3, 8, 0.82)',
                  color: '#f7de8a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronLeftIcon size={22} />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                style={{
                  position: 'absolute',
                  top: '50%',
                  right: '0.65rem',
                  transform: 'translateY(-50%)',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  border: '1px solid rgba(212, 175, 55, 0.6)',
                  background: 'rgba(20, 3, 8, 0.82)',
                  color: '#f7de8a',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ChevronRightIcon size={22} />
              </button>
            </>
          )}
        </div>

        {(item.title || item.caption) && (
          <div style={{ textAlign: 'center', marginTop: '0.9rem', padding: '0 0.5rem' }}>
            {item.title && (
              <h3
                style={{
                  margin: '0 0 0.25rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.15rem',
                  color: '#f7de8a',
                }}
              >
                {item.title}
              </h3>
            )}
            {item.caption && (
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.08rem',
                  color: 'rgba(255, 245, 232, 0.88)',
                }}
              >
                {item.caption}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
