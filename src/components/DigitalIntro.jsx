import React, { useEffect, useRef, useState } from 'react';
import { Countdown } from './Countdown';
import { HeartAnimation } from './HeartAnimation';
import { HeartIcon, PauseIcon, PlayIcon, SkipIcon } from './Icons';
import { soundEngine } from '../utils/soundEngine';

/**
 * Stage 1: Full-screen black background with falling pink digital code canvas,
 * interactive start trigger, 3-2-1 countdown, glowing pink heart, and smooth transition.
 */
export function DigitalIntro({
  parentsTitle,
  introText,
  onStartExperience,
  onIntroComplete,
  onSkipIntro,
  replayKey,
}) {
  const canvasRef = useRef(null);
  // phase: 'ready' | 'countdown' | 'heart' | 'done'
  const [phase, setPhase] = useState('ready');
  const [count, setCount] = useState(3);
  const [isPaused, setIsPaused] = useState(false);

  // Reset when replay is triggered
  useEffect(() => {
    setPhase('ready');
    setCount(3);
    setIsPaused(false);
  }, [replayKey]);

  // Responsive falling pink digital code rain
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let animationFrameId = null;
    let lastTick = 0;
    const glyphs = '♥♡✦✧★01HAPPYANNIVERSARYLOVEFOREVERॐ❀❁✿';
    let fontSize = 16;
    let columns = 0;
    let drops = [];

    const setupCanvas = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : window.innerWidth;
      const height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = width < 640 ? 14 : 16;
      columns = Math.max(12, Math.floor(width / (fontSize + 4)));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -35));
    };

    setupCanvas();

    const draw = (timestamp) => {
      animationFrameId = window.requestAnimationFrame(draw);
      // Throttle draw to ~24fps for smooth look and low CPU usage
      if (timestamp - lastTick < 42) return;
      lastTick = timestamp;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      // Soft translucent black trail
      ctx.fillStyle = 'rgba(5, 2, 7, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `600 ${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i += 1) {
        const char = glyphs[Math.floor(Math.random() * glyphs.length)];
        const x = i * (fontSize + 4);
        const y = drops[i] * fontSize;

        // Highlight leading glyph in bright jasmine-pink, trail in neon rose pink
        const isHead = Math.random() > 0.72;
        ctx.fillStyle = isHead ? '#ffd6e6' : i % 5 === 0 ? '#f7de8a' : '#ff4d8d';
        ctx.fillText(char, x, y);

        if (y > height && Math.random() > 0.965) {
          drops[i] = 0;
        }
        drops[i] += 1;
      }
    };

    animationFrameId = window.requestAnimationFrame(draw);

    const handleResize = () => setupCanvas();
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Countdown & glowing heart sequence timer
  useEffect(() => {
    if (isPaused) return undefined;

    if (phase === 'countdown') {
      soundEngine.playCountdownTick(count);
      const timer = window.setTimeout(() => {
        if (count > 1) {
          setCount((c) => c - 1);
        } else {
          setPhase('heart');
          soundEngine.playHeartBloom();
        }
      }, 1000);
      return () => window.clearTimeout(timer);
    }

    if (phase === 'heart') {
      const timer = window.setTimeout(() => {
        setPhase('done');
        onIntroComplete();
      }, 2400);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [phase, count, isPaused, onIntroComplete]);

  const handleBegin = () => {
    soundEngine.ensureContext();
    if (onStartExperience) onStartExperience();
    setCount(3);
    setIsPaused(false);
    setPhase('countdown');
  };

  return (
    <section
      id="stage-intro"
      aria-label="Digital Anniversary Introduction"
      style={{
        position: 'relative',
        minHeight: '100vh',
        width: '100%',
        backgroundColor: '#050207',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6.5rem 1.1rem 3.5rem',
        overflow: 'hidden',
      }}
    >
      {/* Falling Pink Digital Code Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'block',
          zIndex: 0,
        }}
      />

      {/* Subtle radial vignette so center text remains crisp */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, rgba(5,2,7,0.42) 0%, rgba(5,2,7,0.78) 80%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Center Stage Content */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          maxWidth: '640px',
          width: '100%',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {phase === 'ready' && (
          <div className="anim-fade-up" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.2rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 1rem',
                borderRadius: '999px',
                border: '1px solid rgba(255, 77, 141, 0.48)',
                background: 'rgba(20, 4, 14, 0.72)',
                color: '#ff9ec2',
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              <HeartIcon size={13} /> {introText.badgeText}
            </div>

            <h1
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.85rem, 5.2vw, 3.2rem)',
                lineHeight: 1.2,
                letterSpacing: '0.06em',
                color: '#fffcf5',
                textShadow: '0 0 28px rgba(255, 77, 141, 0.5)',
              }}
            >
              {parentsTitle}
            </h1>

            <p
              style={{
                margin: 0,
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.1rem, 2.5vw, 1.38rem)',
                color: 'rgba(255, 226, 238, 0.9)',
                maxWidth: '480px',
                lineHeight: 1.6,
              }}
            >
              {introText.description}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '0.85rem',
                marginTop: '0.5rem',
              }}
            >
              <button
                type="button"
                className="btn-pink-glow"
                onClick={handleBegin}
              >
                <PlayIcon size={17} /> {introText.startButton}
              </button>

              <button
                type="button"
                className="btn-outline-gold"
                onClick={onSkipIntro}
              >
                <SkipIcon size={15} /> {introText.skipButton}
              </button>
            </div>
          </div>
        )}

        {phase === 'countdown' && <Countdown count={count} />}

        {(phase === 'heart' || phase === 'done') && (
          <HeartAnimation
            size={156}
            subtitle={introText.heartMessage}
          />
        )}

        {/* Active playback controls during countdown/heart */}
        {(phase === 'countdown' || phase === 'heart') && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.75rem',
              marginTop: '0.75rem',
            }}
          >
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Continue countdown' : 'Pause countdown'}
            >
              {isPaused ? <PlayIcon size={15} /> : <PauseIcon size={15} />}
              {isPaused ? introText.continueButton : introText.pauseButton}
            </button>

            <button
              type="button"
              className="btn-outline-gold"
              onClick={onSkipIntro}
            >
              <SkipIcon size={15} /> {introText.skipButton}
            </button>
          </div>
        )}

        {phase === 'done' && (
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <button type="button" className="btn-gold" onClick={onIntroComplete}>
              {introText.nextButton}
            </button>
            <button type="button" className="btn-outline-gold" onClick={handleBegin}>
              {introText.replayButton}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
