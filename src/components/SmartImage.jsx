import React, { useState, useEffect } from 'react';
import { HeartIcon } from './Icons';

/**
 * SmartImage renders family photos cleanly and falls back to an
 * ornate maroon-and-gold "Add Family Photo" frame if a file is missing.
 */
export function SmartImage({
  src,
  alt,
  label = 'Add Family Photo',
  className = '',
  style = {},
  onClick,
  aspectRatio = '4 / 3',
  objectFit = 'cover',
  badgeText,
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={(e) => {
          if (onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
        className={`smart-image-fallback ${className}`}
        style={{
          aspectRatio,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem',
          textAlign: 'center',
          background:
            'radial-gradient(circle at top, rgba(212,175,55,0.18), transparent 65%), linear-gradient(155deg, #4b0b1c, #23040c)',
          border: '1px solid rgba(212,175,55,0.45)',
          color: '#fffcf5',
          ...style,
        }}
      >
        <div style={{ color: '#f7de8a', marginBottom: '0.4rem' }}>
          <HeartIcon size={24} />
        </div>
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '0.95rem',
            color: '#f7de8a',
          }}
        >
          {label}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`smart-image-wrap ${className}`}
      style={{
        position: 'relative',
        overflow: 'hidden',
        aspectRatio,
        ...style,
      }}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setHasError(true)}
        style={{
          width: objectFit === 'contain' ? 'auto' : '100%',
          height: objectFit === 'contain' ? 'auto' : '100%',
          maxWidth: '100%',
          maxHeight: objectFit === 'contain' ? '68vh' : '100%',
          margin: objectFit === 'contain' ? '0 auto' : undefined,
          objectFit,
          display: 'block',
        }}
      />
      {badgeText && (
        <span
          style={{
            position: 'absolute',
            top: '0.65rem',
            left: '0.65rem',
            padding: '0.24rem 0.65rem',
            borderRadius: '999px',
            background: 'rgba(24, 3, 9, 0.78)',
            border: '1px solid rgba(212, 175, 55, 0.55)',
            color: '#f7de8a',
            fontSize: '0.72rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            backdropFilter: 'blur(6px)',
            pointerEvents: 'none',
          }}
        >
          {badgeText}
        </span>
      )}
    </div>
  );
}
