/**
 * Web Audio API Sound Synthesizer
 * Memberikan feedback audio instan tanpa file eksternal.
 */

class SoundEffects {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
  }

  playTone(frequency, type, duration, startTime = 0, gainValue = 0.15) {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, this.ctx.currentTime + startTime);

      gain.gain.setValueAtTime(gainValue, this.ctx.currentTime + startTime);
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        this.ctx.currentTime + startTime + duration
      );

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(this.ctx.currentTime + startTime);
      osc.stop(this.ctx.currentTime + startTime + duration);
    } catch {
      // Audio error handled gracefully
    }
  }

  // Suara jawaban benar: nada tinggi segar (nada C5 -> G5)
  playCorrect() {
    if (this.isMuted) return;
    this.playTone(523.25, 'sine', 0.12, 0, 0.2);
    this.playTone(659.25, 'sine', 0.18, 0.08, 0.2);
  }

  // Suara combo streak: arpeggio naik cepat
  playCombo(level = 1) {
    if (this.isMuted) return;
    const baseFreq = Math.min(523.25 + level * 50, 900);
    this.playTone(baseFreq, 'triangle', 0.1, 0, 0.2);
    this.playTone(baseFreq * 1.25, 'triangle', 0.15, 0.06, 0.22);
    this.playTone(baseFreq * 1.5, 'triangle', 0.2, 0.12, 0.25);
  }

  // Suara jawaban salah / jebakan: nada rendah tegas
  playWrong() {
    if (this.isMuted) return;
    this.playTone(220, 'sawtooth', 0.15, 0, 0.18);
    this.playTone(164.81, 'sawtooth', 0.25, 0.08, 0.18);
  }

  // Suara tick peringatan saat sisa waktu < 10 detik
  playTick() {
    if (this.isMuted) return;
    this.playTone(880, 'sine', 0.05, 0, 0.08);
  }

  // Suara game over / waktu habis
  playGameOver() {
    if (this.isMuted) return;
    this.playTone(392, 'sine', 0.2, 0, 0.2);
    this.playTone(349.23, 'sine', 0.2, 0.15, 0.2);
    this.playTone(329.63, 'sine', 0.2, 0.3, 0.2);
    this.playTone(261.63, 'sine', 0.45, 0.45, 0.25);
  }

  // Suara victory fanfare
  playVictory() {
    if (this.isMuted) return;
    this.playTone(523.25, 'triangle', 0.15, 0, 0.2);
    this.playTone(659.25, 'triangle', 0.15, 0.12, 0.2);
    this.playTone(783.99, 'triangle', 0.15, 0.24, 0.2);
    this.playTone(1046.5, 'triangle', 0.35, 0.36, 0.25);
  }
}

export const sound = new SoundEffects();
