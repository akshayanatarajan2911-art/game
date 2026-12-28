/**
 * Lightweight Web Audio synthesizer for BOAT SPRINT (G0253).
 * Generates SFX (checkpoint, collision, victory, game over) and gentle ambient music.
 */

export class AudioManager {
  constructor() {
    this.ctx = null;
    this.sfxEnabled = true;
    this.musicEnabled = true;
    this.musicTimer = null;
    this.noteIndex = 0;
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = Boolean(enabled);
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (this.musicEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }

  _playTone(freq, duration, type = "sine", volume = 0.08, endFreq = null) {
    if (!this.ctx || !this.sfxEnabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCollision() {
    this.unlock();
    this._playTone(170, 0.14, "sawtooth", 0.09, 65);
  }

  playCheckpoint() {
    this.unlock();
    this._playTone(523.25, 0.12, "triangle", 0.1);
    setTimeout(() => this._playTone(659.25, 0.16, "triangle", 0.1), 85);
  }

  playVictory() {
    this.unlock();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this._playTone(n, 0.22, "triangle", 0.11), idx * 100);
    });
  }

  playGameOver() {
    this.unlock();
    this._playTone(280, 0.22, "sawtooth", 0.08, 180);
    setTimeout(() => this._playTone(180, 0.3, "sawtooth", 0.08, 110), 180);
  }

  startMusic() {
    if (!this.musicEnabled || this.musicTimer) return;
    this.unlock();
    const melody = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    this.musicTimer = setInterval(() => {
      if (!this.ctx || !this.musicEnabled) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(melody[this.noteIndex % melody.length], now);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
      this.noteIndex += 1;
    }, 450);
  }

  stopMusic() {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }
}
