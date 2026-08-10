/* ============================================================
   PHYSIQUE OS - MAIN APPLICATION CONTROLLER (PHASE 2)
   ============================================================ */

import { store, presetRoutines } from './store.js';
import { getAnimationSVG } from './animations.js';
import { timer } from './timer.js';
import { generateInsights } from './insights.js';
import { modal } from './modal.js';
import { focusMode } from './focusMode.js';
import { getCoachAnswer, presetCoachQuestions } from './coachAssistant.js';

class PhysiqueApp {
  constructor() {
    this.initDOM();
    this.bindEvents();
    this.initTimer();
    this.initCoachChat();
    
    // Subscribe to store updates
    store.subscribe((state) => this.render(state));
    
    // Initial Render
    this.render(store.state);
  }

  initDOM() {
    this.dom = {
      // Header
      avatarLetter: document.getElementById('avatarLetter'),
      profileName: document.getElementById('profileName'),
      profileSub: document.getElementById('profileSub'),
      todayDate: document.getElementById('todayDate'),
      routineSelect: document.getElementById('routineSelect'),
      streakVal: document.getElementById('streakVal'),

      // Weight
      weightVal: document.getElementById('weightVal'),
      weightDelta: document.getElementById('weightDelta'),
      weightFill: document.getElementById('weightFill'),
      weightStartLbl: document.getElementById('weightStartLbl'),
      weightTargetLbl: document.getElementById('weightTargetLbl'),
      sparklineSvg: document.getElementById('sparklineSvg'),

      // Body Measurements
      measWaist: document.getElementById('measWaist'),
      measChest: document.getElementById('measChest'),
      measBiceps: document.getElementById('measBiceps'),
      measHips: document.getElementById('measHips'),

      // Calories
      calEaten: document.getElementById('calEaten'),
      calTargetLbl: document.getElementById('calTargetLbl'),
      calRing: document.getElementById('calRing'),
      calRemaining: document.getElementById('calRemaining'),
      phaseTag: document.getElementById('phaseTag'),

      // Macros
      pEaten: document.getElementById('pEaten'),
      pTarget: document.getElementById('pTarget'),
      pFill: document.getElementById('pFill'),
      cEaten: document.getElementById('cEaten'),
      cTarget: document.getElementById('cTarget'),
      cFill: document.getElementById('cFill'),
      fEaten: document.getElementById('fEaten'),
      fTarget: document.getElementById('fTarget'),
      fFill: document.getElementById('fFill'),

      // Exercise Session
      exList: document.getElementById('exList'),
      stageFigure: document.getElementById('stageFigure'),
      stageName: document.getElementById('stageName'),
      stageTags: document.getElementById('stageTags'),
      stageCue: document.getElementById('stageCue'),
      btnFocusMode: document.getElementById('btnFocusMode'),

      // Timer
      timerDisplay: document.getElementById('timerDisplay'),
      btnTimerToggle: document.getElementById('btnTimerToggle'),
      btnTimerReset: document.getElementById('btnTimerReset'),
      btnTimerPlus15: document.getElementById('btnTimerPlus15'),

      // Water
      waterVal: document.getElementById('waterVal'),
      waterTargetLbl: document.getElementById('waterTargetLbl'),
      glassRow: document.getElementById('glassRow'),

      // Meals
      mealList: document.getElementById('mealList'),

      // Supplements
      suppList: document.getElementById('suppList'),

      // Sleep
      sleepLastVal: document.getElementById('sleepLastVal'),
      sleepLastWindow: document.getElementById('sleepLastWindow'),
      sleepDebtVal: document.getElementById('sleepDebtVal'),
      sleepGoalVal: document.getElementById('sleepGoalVal'),
      sleepChart: document.getElementById('sleepChart'),
      bdDeepSeg: document.getElementById('bdDeepSeg'),
      bdRemSeg: document.getElementById('bdRemSeg'),
      bdLightSeg: document.getElementById('bdLightSeg'),
      bdDeepLbl: document.getElementById('bdDeepLbl'),
      bdRemLbl: document.getElementById('bdRemLbl'),
      bdLightLbl: document.getElementById('bdLightLbl'),

      // Insights
      insightList: document.getElementById('insightList')
    };

    // Populate Routine Select Dropdown options
    if (this.dom.routineSelect) {
      this.dom.routineSelect.innerHTML = presetRoutines.map(r => `
        <option value="${r.id}">${r.name}</option>
      `).join('');
    }

    // Format header date
    if (this.dom.todayDate) {
      const formatted = new Date().toLocaleDateString('en-IN', {
        weekday: 'long',
        month: 'short',
        day: 'numeric'
      });
      this.dom.todayDate.innerHTML = `<b>${formatted}</b>`;
    }
  }

  bindEvents() {
    // Action Buttons
    document.getElementById('btnLogWeight')?.addEventListener('click', () => modal.openWeightModal());
    document.getElementById('btnLogMeas')?.addEventListener('click', () => modal.openBodyMeasurementsModal());
    document.getElementById('btnAddMeal')?.addEventListener('click', () => modal.openFoodLibraryModal());
    document.getElementById('btnAddExercise')?.addEventListener('click', () => modal.openAddExerciseModal());
    document.getElementById('btnLogSleep')?.addEventListener('click', () => modal.openSleepModal());
    document.getElementById('btnOpenSettings')?.addEventListener('click', () => modal.openSettingsModal());
    document.getElementById('btnFocusMode')?.addEventListener('click', () => focusMode.open());

    // Routine Dropdown change
    this.dom.routineSelect?.addEventListener('change', (e) => {
      store.setRoutine(e.target.value);
    });

    // Water Quick Add
    document.getElementById('btnAddWater250')?.addEventListener('click', () => store.addWater(0.25));
    document.getElementById('btnAddWater500')?.addEventListener('click', () => store.addWater(0.5));
    document.getElementById('btnAddWater1L')?.addEventListener('click', () => store.addWater(1.0));
  }

  initTimer() {
    timer.onTick = (left) => {
      const mins = Math.floor(left / 60);
      const secs = left % 60;
      if (this.dom.timerDisplay) {
        this.dom.timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
      }
    };

    timer.onFinish = () => {
      if (this.dom.btnTimerToggle) this.dom.btnTimerToggle.textContent = 'Start';
      this.showToast('🔔 Rest Timer Finished! Get set for the next set.');
    };

    this.dom.btnTimerToggle?.addEventListener('click', () => {
      timer.toggle();
      this.dom.btnTimerToggle.textContent = timer.isRunning ? 'Pause' : 'Start';
    });

    this.dom.btnTimerReset?.addEventListener('click', () => {
      timer.reset();
      this.dom.btnTimerToggle.textContent = 'Start';
    });

    this.dom.btnTimerPlus15?.addEventListener('click', () => {
      timer.addSeconds(15);
    });

    timer.setDuration(45);
  }

  initCoachChat() {
    const toggle = document.getElementById('coachChatToggle');
    const drawer = document.getElementById('coachChatDrawer');
    const closeBtn = document.getElementById('coachChatClose');
    const sendBtn = document.getElementById('coachChatSend');
    const input = document.getElementById('coachChatInput');
    const messages = document.getElementById('coachChatMessages');

    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => drawer.classList.toggle('active'));
    closeBtn?.addEventListener('click', () => drawer.classList.remove('active'));

    const addMsg = (text, sender = 'bot') => {
      const div = document.createElement('div');
      div.className = `chat-msg ${sender}`;
      div.innerHTML = text;
      messages.appendChild(div);
      messages.scrollTop = messages.scrollHeight;
    };

    const handleSend = () => {
      const q = input.value.trim();
      if (!q) return;
      addMsg(q, 'user');
      input.value = '';
      setTimeout(() => {
        const ans = getCoachAnswer(q, store.state);
        addMsg(ans, 'bot');
      }, 400);
    };

    sendBtn?.addEventListener('click', handleSend);
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') handleSend();
    });

    // Render preset chips
    const presetsDiv = document.getElementById('coachChatPresets');
    if (presetsDiv) {
      presetsDiv.innerHTML = presetCoachQuestions.map(p => `
        <button class="card-action-btn coach-preset-chip" style="font-size:11px; margin:2px;">${p.q}</button>
      `).join('');

      presetsDiv.querySelectorAll('.coach-preset-chip').forEach(btn => {
        btn.addEventListener('click', () => {
          input.value = btn.textContent;
          handleSend();
        });
      });
    }
  }

  showToast(msg) {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = msg;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  render(state) {
    const { profile, daily, weightLogs, bodyMeasurements, sleepHistory, activeRoutineId } = state;

    // 1. Header & Profile
    if (this.dom.avatarLetter) this.dom.avatarLetter.textContent = profile.avatarLetter || 'N';
    if (this.dom.profileName) this.dom.profileName.textContent = `${profile.name.toUpperCase()} — PHYSIQUE OS`;
    if (this.dom.profileSub) this.dom.profileSub.textContent = `${profile.phase} · ${profile.experience} · ${profile.workoutType}`;
    if (this.dom.streakVal) this.dom.streakVal.textContent = profile.streakDays || 0;
    if (this.dom.routineSelect) this.dom.routineSelect.value = activeRoutineId || 'r1';

    // 2. Body Weight
    const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : profile.startWeight;
    if (this.dom.weightVal) this.dom.weightVal.textContent = currentWeight.toFixed(1);
    
    if (weightLogs.length > 1) {
      const prevWeight = weightLogs[weightLogs.length - 2].weight;
      const diff = (currentWeight - prevWeight).toFixed(1);
      const sign = diff < 0 ? '▼' : (diff > 0 ? '▲' : '–');
      if (this.dom.weightDelta) {
        this.dom.weightDelta.textContent = `${sign} ${Math.abs(diff)} kg vs previous weigh-in`;
        this.dom.weightDelta.style.color = diff <= 0 ? 'var(--green)' : 'var(--ember)';
      }
    }

    // Weight Progress Fill
    const totalDiff = Math.abs(profile.startWeight - profile.targetWeight);
    const achievedDiff = Math.abs(profile.startWeight - currentWeight);
    const weightPct = totalDiff > 0 ? Math.min(100, Math.max(0, (achievedDiff / totalDiff) * 100)) : 100;
    if (this.dom.weightFill) this.dom.weightFill.style.width = `${weightPct}%`;
    if (this.dom.weightStartLbl) this.dom.weightStartLbl.textContent = `${profile.startWeight.toFixed(1)} kg start`;
    if (this.dom.weightTargetLbl) this.dom.weightTargetLbl.textContent = `${profile.targetWeight.toFixed(1)} kg target`;

    // Sparkline Chart
    this.renderSparkline(weightLogs);

    // Body Measurements
    if (bodyMeasurements && bodyMeasurements.length > 0) {
      const lastM = bodyMeasurements[bodyMeasurements.length - 1];
      if (this.dom.measWaist) this.dom.measWaist.textContent = `${lastM.waist} cm`;
      if (this.dom.measChest) this.dom.measChest.textContent = `${lastM.chest} cm`;
      if (this.dom.measBiceps) this.dom.measBiceps.textContent = `${lastM.biceps} cm`;
      if (this.dom.measHips) this.dom.measHips.textContent = `${lastM.hips} cm`;
    }

    // 3. Calories & Macros
    let calEaten = 0, pEaten = 0, cEaten = 0, fEaten = 0;
    daily.meals.forEach(m => {
      if (m.eaten) {
        calEaten += m.cal;
        pEaten += m.p;
        cEaten += m.c;
        fEaten += m.f;
      }
    });

    if (this.dom.calEaten) this.dom.calEaten.textContent = calEaten;
    if (this.dom.calTargetLbl) this.dom.calTargetLbl.textContent = `of ${profile.calTarget}`;
    if (this.dom.calRemaining) this.dom.calRemaining.textContent = `${Math.max(0, profile.calTarget - calEaten)} kcal`;
    if (this.dom.phaseTag) this.dom.phaseTag.textContent = profile.phase;

    if (this.dom.calRing) {
      const pct = Math.min(1, calEaten / profile.calTarget);
      const circumference = 314.159;
      this.dom.calRing.style.strokeDashoffset = circumference - (pct * circumference);
    }

    if (this.dom.pEaten) this.dom.pEaten.textContent = pEaten;
    if (this.dom.pTarget) this.dom.pTarget.textContent = `/${profile.proteinTarget}g`;
    if (this.dom.pFill) this.dom.pFill.style.width = `${Math.min(100, (pEaten / profile.proteinTarget) * 100)}%`;

    if (this.dom.cEaten) this.dom.cEaten.textContent = cEaten;
    if (this.dom.cTarget) this.dom.cTarget.textContent = `/${profile.carbTarget}g`;
    if (this.dom.cFill) this.dom.cFill.style.width = `${Math.min(100, (cEaten / profile.carbTarget) * 100)}%`;

    if (this.dom.fEaten) this.dom.fEaten.textContent = fEaten;
    if (this.dom.fTarget) this.dom.fTarget.textContent = `/${profile.fatTarget}g`;
    if (this.dom.fFill) this.dom.fFill.style.width = `${Math.min(100, (fEaten / profile.fatTarget) * 100)}%`;

    // 4. Workout Session
    this.renderExercises(daily.exercises, daily.activeExerciseId);

    // 5. Water
    if (this.dom.waterVal) this.dom.waterVal.textContent = (daily.water || 0).toFixed(1);
    if (this.dom.waterTargetLbl) this.dom.waterTargetLbl.textContent = `/ ${profile.waterTarget.toFixed(1)} L`;
    this.renderGlasses(daily.water || 0, profile.waterTarget, profile.glassSize || 0.5);

    // 6. Meals
    this.renderMeals(daily.meals);

    // 7. Supplements
    this.renderSupplements(daily.supplements);

    // 8. Sleep
    const sleepObj = daily.sleepLastNight || { hours: 8.0, window: '12:00 AM – 8:00 AM', deepPct: 22, remPct: 20, lightPct: 58 };
    if (this.dom.sleepLastVal) this.dom.sleepLastVal.textContent = `${Math.floor(sleepObj.hours)}h ${Math.round((sleepObj.hours % 1) * 60)}m`;
    if (this.dom.sleepLastWindow) this.dom.sleepLastWindow.textContent = `Last night · ${sleepObj.window}`;
    
    const debt = Math.max(0, profile.sleepGoal - sleepObj.hours).toFixed(1);
    if (this.dom.sleepDebtVal) {
      this.dom.sleepDebtVal.textContent = `${debt}h`;
      this.dom.sleepDebtVal.style.color = debt > 0 ? 'var(--ember)' : 'var(--green)';
    }
    if (this.dom.sleepGoalVal) this.dom.sleepGoalVal.textContent = `${profile.sleepGoal}h`;

    this.renderSleepChart(sleepHistory, profile.sleepGoal);

    if (this.dom.bdDeepSeg) this.dom.bdDeepSeg.style.width = `${sleepObj.deepPct}%`;
    if (this.dom.bdRemSeg) this.dom.bdRemSeg.style.width = `${sleepObj.remPct}%`;
    if (this.dom.bdLightSeg) this.dom.bdLightSeg.style.width = `${sleepObj.lightPct}%`;
    
    if (this.dom.bdDeepLbl) this.dom.bdDeepLbl.textContent = `Deep ${sleepObj.deepPct}%`;
    if (this.dom.bdRemLbl) this.dom.bdRemLbl.textContent = `REM ${sleepObj.remPct}%`;
    if (this.dom.bdLightLbl) this.dom.bdLightLbl.textContent = `Light ${sleepObj.lightPct}%`;

    // 9. Coach Insights
    this.renderInsights(state);
  }

  renderSparkline(logs) {
    if (!this.dom.sparklineSvg || logs.length === 0) return;
    const weights = logs.map(l => l.weight);
    const minW = Math.min(...weights) - 0.5;
    const maxW = Math.max(...weights) + 0.5;
    const range = maxW - minW || 1;
    
    const width = 240;
    const height = 46;

    const points = logs.map((l, i) => {
      const x = (i / (logs.length - 1 || 1)) * width;
      const y = height - ((l.weight - minW) / range) * (height - 12) - 6;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');

    const lastX = width;
    const lastY = height - ((logs[logs.length - 1].weight - minW) / range) * (height - 12) - 6;

    this.dom.sparklineSvg.innerHTML = `
      <polyline points="${points}" fill="none" stroke="url(#sparkGrad)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="sparkGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#FF6A3D"/>
          <stop offset="100%" stop-color="#FFC24B"/>
        </linearGradient>
      </defs>
      <circle cx="${lastX}" cy="${lastY.toFixed(1)}" r="4" fill="#FFC24B" />
    `;
  }

  renderExercises(exercises, activeId) {
    if (!this.dom.exList) return;
    this.dom.exList.innerHTML = '';
    
    exercises.forEach(ex => {
      const row = document.createElement('div');
      row.className = `ex-item ${ex.id === activeId ? 'active' : ''} ${ex.done ? 'done' : ''}`;
      row.innerHTML = `
        <div class="ex-check ${ex.done ? 'done' : ''}" data-check="${ex.id}">${ex.done ? '✓' : ''}</div>
        <div class="ex-info" data-select="${ex.id}">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-sets">${ex.sets}</div>
        </div>
      `;
      this.dom.exList.appendChild(row);
    });

    this.dom.exList.querySelectorAll('[data-check]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        store.toggleExercise(el.dataset.check);
      });
    });

    this.dom.exList.querySelectorAll('[data-select]').forEach(el => {
      el.addEventListener('click', () => {
        store.setActiveExercise(el.dataset.select);
      });
    });

    const activeEx = exercises.find(e => e.id === activeId) || exercises[0];
    if (activeEx && this.dom.stageName) {
      this.dom.stageFigure.innerHTML = getAnimationSVG(activeEx.anim);
      this.dom.stageName.textContent = activeEx.name;
      this.dom.stageTags.innerHTML = activeEx.tags.map(t => `<span class="tag">${t}</span>`).join('');
      this.dom.stageCue.textContent = activeEx.cue;
    }
  }

  renderGlasses(currentLitres, targetLitres, glassSize) {
    if (!this.dom.glassRow) return;
    this.dom.glassRow.innerHTML = '';
    const totalGlasses = Math.round(targetLitres / glassSize);
    const filledGlasses = Math.floor(currentLitres / glassSize);

    for (let i = 0; i < totalGlasses; i++) {
      const g = document.createElement('div');
      g.className = 'glass';
      const fillHeight = i < filledGlasses ? 100 : (i === filledGlasses ? Math.round(((currentLitres % glassSize) / glassSize) * 100) : 0);
      g.innerHTML = `<div class="glass-fill" style="height:${fillHeight}%"></div>`;
      
      g.addEventListener('click', () => {
        const targetCount = (i < filledGlasses) ? i : i + 1;
        store.setWater(targetCount * glassSize);
      });
      this.dom.glassRow.appendChild(g);
    }
  }

  renderMeals(meals) {
    if (!this.dom.mealList) return;
    this.dom.mealList.innerHTML = '';
    
    meals.forEach(m => {
      const row = document.createElement('div');
      row.className = `meal ${m.eaten ? 'done' : ''}`;
      row.innerHTML = `
        <div class="meal-check ${m.eaten ? 'done' : ''}" data-meal="${m.id}">${m.eaten ? '✓' : ''}</div>
        <div class="meal-info">
          <div class="meal-top">
            <div>
              <div class="meal-time">${m.time}</div>
              <div class="meal-name">${m.name}</div>
            </div>
            <div class="meal-cal">${m.cal} kcal</div>
          </div>
          <div class="meal-macros">P ${m.p}g · C ${m.c}g · F ${m.f}g</div>
        </div>
      `;
      this.dom.mealList.appendChild(row);
    });

    this.dom.mealList.querySelectorAll('[data-meal]').forEach(el => {
      el.addEventListener('click', () => {
        store.toggleMeal(el.dataset.meal);
      });
    });
  }

  renderSupplements(supplements) {
    if (!this.dom.suppList) return;
    this.dom.suppList.innerHTML = '';
    
    supplements.forEach(s => {
      const row = document.createElement('div');
      row.className = 'supp-item';
      row.innerHTML = `
        <div class="supp-check ${s.done ? 'done' : ''}" data-supp="${s.id}">${s.done ? '✓' : ''}</div>
        <div class="supp-time">${s.time}</div>
        <div class="supp-name">${s.name} <span class="dose">· ${s.dose}</span></div>
      `;
      this.dom.suppList.appendChild(row);
    });

    this.dom.suppList.querySelectorAll('[data-supp]').forEach(el => {
      el.addEventListener('click', () => {
        store.toggleSupplement(el.dataset.supp);
      });
    });
  }

  renderSleepChart(history, goal) {
    if (!this.dom.sleepChart) return;
    const maxH = 10;
    this.dom.sleepChart.innerHTML = `<div class="sleep-goal-line" style="bottom:${(goal / maxH) * 100}%"></div>`;
    
    history.forEach(item => {
      const col = document.createElement('div');
      col.className = 'sleep-bar-col';
      const pct = Math.min(100, (item.hours / maxH) * 100);
      col.innerHTML = `
        <div class="sleep-bar" style="height:${pct}%" title="${item.hours} hours"></div>
        <div class="sleep-day-lbl">${item.day}</div>
      `;
      this.dom.sleepChart.appendChild(col);
    });
  }

  renderInsights(state) {
    if (!this.dom.insightList) return;
    const items = generateInsights(state);
    this.dom.insightList.innerHTML = items.map(text => `
      <div class="insight-item">
        <div class="dot-mark"></div>
        <div>${text}</div>
      </div>
    `).join('');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.physiqueApp = new PhysiqueApp();
});
