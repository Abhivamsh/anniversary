/**
 * Web Audio API sound effects & ambient fallback engine.
 * Never autoplays before user gesture. Provides:
 *  - Soft chimes for countdown, heart bloom, card open, and stage transitions
 *  - Gentle serene pentatonic/Kalyani-inspired ambient fallback when
 *    public/assets/anniversary-music.mp3 is not yet provided.
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.ambientInterval = null;
    this.ambientGain = null;
    this.isAmbientPlaying = false;
    this.volume = 0.55;
    this.muted = false;
    this.sfxEnabled = true;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setVolume(vol) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.16,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.ambientGain && this.ctx) {
      this.ambientGain.gain.setTargetAtTime(
        this.muted ? 0 : this.volume * 0.16,
        this.ctx.currentTime,
        0.08
      );
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
  }

  playTone(freq, duration = 0.35, type = 'sine', peakGain = 0.12, delay = 0) {
    if (this.muted || !this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    const effectiveGain = peakGain * Math.max(0.2, this.volume);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(effectiveGain, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  playCountdownTick(step) {
    // 3 -> 2 -> 1 ascending warm bell
    const notes = { 3: 523.25, 2: 587.33, 1: 659.25 };
    this.playTone(notes[step] || 523.25, 0.45, 'triangle', 0.1);
  }

  playHeartBloom() {
    // Warm major arpeggio chord
    this.playTone(523.25, 0.9, 'sine', 0.1, 0);
    this.playTone(659.25, 1.0, 'sine', 0.09, 0.08);
    this.playTone(783.99, 1.15, 'sine', 0.09, 0.16);
    this.playTone(1046.5, 1.4, 'triangle', 0.07, 0.26);
  }

  playCardOpen() {
    this.playTone(440, 0.55, 'sine', 0.08, 0);
    this.playTone(554.37, 0.65, 'sine', 0.08, 0.09);
    this.playTone(659.25, 0.85, 'triangle', 0.08, 0.18);
  }

  playSoftClick() {
    this.playTone(698.46, 0.18, 'sine', 0.05, 0);
  }

  startAmbientFallback() {
    const ctx = this.ensureContext();
    if (!ctx || this.isAmbientPlaying) return;

    this.isAmbientPlaying = true;
    this.ambientGain = ctx.createGain();
    this.ambientGain.gain.setValueAtTime(
      this.muted ? 0 : this.volume * 0.16,
      ctx.currentTime
    );
    this.ambientGain.connect(ctx.destination);

    // Gentle auspicious pentatonic melody (C5, D5, E5, G5, A5, C6)
    const scale = [261.63, 329.63, 392.0, 440.0, 523.25, 392.0, 329.63, 293.66];

    const triggerNote = () => {
      if (!this.isAmbientPlaying || !this.ctx || !this.ambientGain) return;
      const now = this.ctx.currentTime;
      const freq = scale[this.noteIndex % scale.length];
      this.noteIndex += 1;

      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.45, now + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

      osc.connect(noteGain);
      noteGain.connect(this.ambientGain);
      osc.start(now);
      osc.stop(now + 2.5);
    };

    triggerNote();
    this.ambientInterval = window.setInterval(triggerNote, 1900);
  }

  stopAmbientFallback() {
    this.isAmbientPlaying = false;
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }
}

export const soundEngine = new SoundEngine();
