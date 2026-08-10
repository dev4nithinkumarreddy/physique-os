/* ============================================================
   PHYSIQUE OS - WORKOUT REST & PLANK COUNTDOWN TIMER
   ============================================================ */

class WorkoutTimer {
  constructor() {
    this.secondsLeft = 45;
    this.initialSeconds = 45;
    this.intervalId = null;
    this.isRunning = false;
    this.onTick = null;
    this.onFinish = null;
    this.audioCtx = null;
  }

  setDuration(sec) {
    this.initialSeconds = Math.max(5, sec);
    this.secondsLeft = this.initialSeconds;
    if (this.onTick) this.onTick(this.secondsLeft, this.initialSeconds);
  }

  addSeconds(sec) {
    this.secondsLeft = Math.max(0, this.secondsLeft + sec);
    this.initialSeconds = Math.max(this.secondsLeft, this.initialSeconds);
    if (this.onTick) this.onTick(this.secondsLeft, this.initialSeconds);
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.intervalId = setInterval(() => {
      if (this.secondsLeft > 0) {
        this.secondsLeft--;
        if (this.onTick) this.onTick(this.secondsLeft, this.initialSeconds);
      } else {
        this.pause();
        this.playChime();
        if (this.onFinish) this.onFinish();
      }
    }, 1000);
  }

  pause() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  reset() {
    this.pause();
    this.secondsLeft = this.initialSeconds;
    if (this.onTick) this.onTick(this.secondsLeft, this.initialSeconds);
  }

  toggle() {
    if (this.isRunning) {
      this.pause();
    } else {
      this.start();
    }
  }

  playChime() {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, this.audioCtx.currentTime); // A5 note
      osc.frequency.exponentialRampToValueAtTime(1760, this.audioCtx.currentTime + 0.3);

      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.4);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.4);
    } catch (e) {
      console.warn('Audio chime unsupported or blocked', e);
    }
  }
}

export const timer = new WorkoutTimer();
