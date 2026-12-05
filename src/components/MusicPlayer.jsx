import React, { useEffect, useRef, useState } from 'react';
import {
  MusicNoteIcon,
  PauseIcon,
  PlayIcon,
  VolumeOffIcon,
  VolumeOnIcon,
} from './Icons';
import { soundEngine } from '../utils/soundEngine';

/**
 * Floating Music Player supporting public/assets/anniversary-music.mp3
 * with automatic serene Web Audio API chime fallback when no MP3 is placed yet.
 * Never autoplays before user interaction.
 */
export function MusicPlayer({ musicConfig, externalPlayTrigger }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(musicConfig.defaultVolume ?? 0.55);
  const [usingFallback, setUsingFallback] = useState(false);
  const [sfxOn, setSfxOn] = useState(true);
  const [expanded, setExpanded] = useState(false);

  // Sync volume & mute to both HTMLAudioElement and Web Audio fallback
  useEffect(() => {
    soundEngine.setVolume(volume);
    soundEngine.setMuted(isMuted);
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  useEffect(() => {
    soundEngine.setSfxEnabled(sfxOn);
  }, [sfxOn]);

  // Cleanup ambient sound on unmount
  useEffect(() => {
    return () => {
      soundEngine.stopAmbientFallback();
    };
  }, []);

  const startPlayback = async () => {
    soundEngine.ensureContext();
    const audio = audioRef.current;

    if (audio && !usingFallback) {
      try {
        // If duration is not loaded yet, wait briefly for metadata
        if (audio.readyState < 1) {
          await new Promise((resolve) => {
            const onReady = () => {
              audio.removeEventListener('loadedmetadata', onReady);
              audio.removeEventListener('error', onReady);
              resolve();
            };
            audio.addEventListener('loadedmetadata', onReady);
            audio.addEventListener('error', onReady);
            audio.load();
            window.setTimeout(onReady, 800);
          });
        }

        // Placeholder MP3 is < 1 second; use serene Web Audio melody until replaced
        if (!Number.isFinite(audio.duration) || audio.duration < 1) {
          setUsingFallback(true);
          soundEngine.startAmbientFallback();
          setIsPlaying(true);
          return;
        }

        audio.volume = volume;
        audio.muted = isMuted;
        await audio.play();
        setIsPlaying(true);
        return;
      } catch {
        setUsingFallback(true);
      }
    }

    soundEngine.startAmbientFallback();
    setUsingFallback(true);
    setIsPlaying(true);
  };

  const pausePlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    soundEngine.stopAmbientFallback();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pausePlayback();
    } else {
      startPlayback();
    }
  };

  // Triggered when user clicks "Start Experience" in Stage 1
  useEffect(() => {
    if (externalPlayTrigger > 0 && !isPlaying) {
      startPlayback();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPlayTrigger]);

  return (
    <aside
      aria-label="Background music controls"
      style={{
        position: 'fixed',
        bottom: '1rem',
        right: '1rem',
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '0.5rem',
      }}
    >
      <audio
        ref={audioRef}
        src={musicConfig.src}
        loop
        preload="none"
        onError={() => {
          setUsingFallback(true);
        }}
      />

      {expanded && (
        <div
          className="ornate-card anim-fade-up"
          style={{
            padding: '0.85rem 1rem',
            width: '250px',
            background: 'rgba(26, 4, 10, 0.92)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(212, 175, 55, 0.58)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#f7de8a' }}>
              {musicConfig.trackTitle}
            </span>
            <span style={{ fontSize: '0.68rem', color: '#ff9ec2' }}>
              {usingFallback ? 'Gentle Melody' : 'Song Playing'}
            </span>
          </div>

          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.55rem',
              fontSize: '0.75rem',
              color: 'var(--jasmine-cream)',
            }}
          >
            <span>Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={isMuted ? 0 : volume}
              aria-label="Music volume"
              onChange={(e) => {
                const nextVol = parseFloat(e.target.value);
                setVolume(nextVol);
                if (nextVol > 0 && isMuted) setIsMuted(false);
              }}
              style={{ flex: 1, accentColor: '#d4af37' }}
            />
          </label>

          <button
            type="button"
            onClick={() => setSfxOn((s) => !s)}
            style={{
              background: 'rgba(212, 175, 55, 0.12)',
              border: '1px solid rgba(212, 175, 55, 0.38)',
              borderRadius: '8px',
              color: '#fffcf5',
              padding: '0.35rem 0.6rem',
              fontSize: '0.74rem',
              textAlign: 'left',
            }}
          >
            Sound Effects: {sfxOn ? 'On' : 'Off'}
          </button>
        </div>
      )}

      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.35rem',
          padding: '0.4rem 0.55rem',
          borderRadius: '999px',
          background: 'rgba(24, 3, 9, 0.88)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(212, 175, 55, 0.6)',
          boxShadow: '0 10px 28px rgba(0, 0, 0, 0.5)',
        }}
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            border: 'none',
            background: isPlaying
              ? 'linear-gradient(135deg, #ff4d8d, #c82563)'
              : 'linear-gradient(135deg, #d4af37, #a77a14)',
            color: isPlaying ? '#fff' : '#1c050a',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isPlaying ? <PauseIcon size={16} /> : <PlayIcon size={16} />}
        </button>

        <button
          type="button"
          onClick={() => setIsMuted((m) => !m)}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            background: 'transparent',
            color: isMuted ? '#ff9ec2' : '#f7de8a',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {isMuted ? <VolumeOffIcon size={16} /> : <VolumeOnIcon size={16} />}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-label="Toggle music settings"
          style={{
            padding: '0.35rem 0.65rem',
            borderRadius: '999px',
            border: 'none',
            background: 'rgba(212, 175, 55, 0.14)',
            color: '#fffcf5',
            fontSize: '0.76rem',
            fontWeight: 500,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
          }}
        >
          <MusicNoteIcon size={14} />
          <span className="music-label-text">{isPlaying ? 'Playing' : 'Music'}</span>
        </button>
      </div>
    </aside>
  );
}
