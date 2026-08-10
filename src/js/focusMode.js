/* ============================================================
   PHYSIQUE OS - FULLSCREEN WORKOUT "FOCUS MODE" OVERLAY
   ============================================================ */

import { getAnimationSVG } from './animations.js';
import { timer } from './timer.js';
import { store } from './store.js';

class FocusModeController {
  constructor() {
    this.overlay = null;
    this.currentIndex = 0;
    this.exercises = [];
    this.initDOM();
  }

  initDOM() {
    let overlay = document.getElementById('focusModeOverlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'focusModeOverlay';
      overlay.className = 'focus-overlay';
      overlay.innerHTML = `
        <div class="focus-container">
          <header class="focus-header">
            <button class="focus-close-btn" id="btnFocusClose">✕ Exit Focus Mode</button>
            <div class="focus-routine-title" id="focusRoutineTitle">Full Body Burn</div>
            <div class="focus-progress-badge" id="focusProgressBadge">1 / 5</div>
          </header>

          <main class="focus-body">
            <div class="focus-anim-box" id="focusAnimBox"></div>
            <h2 class="focus-ex-name" id="focusExName">Bodyweight Squat</h2>
            <div class="focus-ex-sets" id="focusExSets">3 × 15 reps</div>
            <div class="focus-cue-box" id="focusCueBox">Sit back into heels, chest tall.</div>

            <!-- Focus Mode Rest Timer -->
            <div class="focus-timer-box">
              <div class="focus-timer-val" id="focusTimerVal">00:45</div>
              <div class="focus-timer-btns">
                <button class="btn-focus-timer" id="btnFocusTimerStart">Start Rest</button>
                <button class="btn-focus-timer" id="btnFocusTimerPlus">+15s</button>
                <button class="btn-focus-timer" id="btnFocusTimerReset">↺</button>
              </div>
            </div>

            <div class="focus-action-row">
              <button class="btn-focus-nav" id="btnFocusPrev">← Previous</button>
              <button class="btn-focus-check" id="btnFocusCheck">✓ Mark Completed</button>
              <button class="btn-focus-nav" id="btnFocusNext">Next →</button>
            </div>
          </main>
        </div>
      `;
      document.body.appendChild(overlay);
      this.overlay = overlay;
      this.bindEvents();
    }
  }

  bindEvents() {
    document.getElementById('btnFocusClose')?.addEventListener('click', () => this.close());
    document.getElementById('btnFocusPrev')?.addEventListener('click', () => this.prev());
    document.getElementById('btnFocusNext')?.addEventListener('click', () => this.next());
    
    document.getElementById('btnFocusCheck')?.addEventListener('click', () => {
      if (this.exercises[this.currentIndex]) {
        store.toggleExercise(this.exercises[this.currentIndex].id);
        this.renderCurrent();
        timer.setDuration(45);
        timer.start();
      }
    });

    document.getElementById('btnFocusTimerStart')?.addEventListener('click', () => {
      timer.toggle();
      const btn = document.getElementById('btnFocusTimerStart');
      if (btn) btn.textContent = timer.isRunning ? 'Pause' : 'Start Rest';
    });

    document.getElementById('btnFocusTimerPlus')?.addEventListener('click', () => timer.addSeconds(15));
    document.getElementById('btnFocusTimerReset')?.addEventListener('click', () => {
      timer.reset();
      const btn = document.getElementById('btnFocusTimerStart');
      if (btn) btn.textContent = 'Start Rest';
    });

    // Sync timer tick with focus mode
    const oldTick = timer.onTick;
    timer.onTick = (left, initial) => {
      if (oldTick) oldTick(left, initial);
      const mins = Math.floor(left / 60);
      const secs = left % 60;
      const str = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      const el = document.getElementById('focusTimerVal');
      if (el) el.textContent = str;
    };
  }

  open() {
    this.exercises = store.state.daily.exercises || [];
    const activeId = store.state.daily.activeExerciseId;
    const foundIndex = this.exercises.findIndex(e => e.id === activeId);
    this.currentIndex = foundIndex >= 0 ? foundIndex : 0;
    
    this.renderCurrent();
    this.overlay.classList.add('active');
  }

  close() {
    this.overlay.classList.remove('active');
    timer.pause();
  }

  next() {
    if (this.currentIndex < this.exercises.length - 1) {
      this.currentIndex++;
      store.setActiveExercise(this.exercises[this.currentIndex].id);
      this.renderCurrent();
    }
  }

  prev() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      store.setActiveExercise(this.exercises[this.currentIndex].id);
      this.renderCurrent();
    }
  }

  renderCurrent() {
    const ex = this.exercises[this.currentIndex];
    if (!ex) return;

    document.getElementById('focusExName').textContent = ex.name;
    document.getElementById('focusExSets').textContent = ex.sets;
    document.getElementById('focusCueBox').textContent = ex.cue;
    document.getElementById('focusAnimBox').innerHTML = getAnimationSVG(ex.anim);
    document.getElementById('focusProgressBadge').textContent = `${this.currentIndex + 1} / ${this.exercises.length}`;

    const checkBtn = document.getElementById('btnFocusCheck');
    if (checkBtn) {
      checkBtn.textContent = ex.done ? '✓ Completed' : 'Mark Completed';
      checkBtn.style.background = ex.done ? 'var(--green)' : 'linear-gradient(135deg, var(--ember), var(--gold))';
    }
  }
}

export const focusMode = new FocusModeController();
