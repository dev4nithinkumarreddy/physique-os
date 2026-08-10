/* ============================================================
   PHYSIQUE OS - MODAL DIALOGS CONTROLLER
   ============================================================ */

import { store } from './store.js';

class ModalController {
  constructor() {
    this.backdrop = null;
    this.initBackdrop();
  }

  initBackdrop() {
    let backdrop = document.getElementById('globalModalBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'globalModalBackdrop';
      backdrop.className = 'modal-backdrop';
      backdrop.innerHTML = `<div class="modal-card" id="globalModalCard"></div>`;
      document.body.appendChild(backdrop);
      
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) this.close();
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.classList.contains('active')) {
          this.close();
        }
      });
    }
    this.backdrop = backdrop;
    this.card = document.getElementById('globalModalCard');
  }

  open(title, contentHTML) {
    this.card.innerHTML = `
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="close-btn" id="modalCloseBtn">&times;</button>
      </div>
      <div class="modal-body">${contentHTML}</div>
    `;

    document.getElementById('modalCloseBtn').addEventListener('click', () => this.close());
    this.backdrop.classList.add('active');
  }

  close() {
    this.backdrop.classList.remove('active');
  }

  /* ----- SPECIFIC MODAL BUILDERS ----- */

  openWeightModal() {
    const lastWeight = store.state.weightLogs.length > 0 
      ? store.state.weightLogs[store.state.weightLogs.length - 1].weight 
      : 75.0;

    const html = `
      <form id="weightForm">
        <div class="form-group">
          <label>Current Weight (kg)</label>
          <input type="number" step="0.1" id="wVal" class="form-control" value="${lastWeight}" required autofocus />
        </div>
        <div class="form-group">
          <label>Body Fat % (Optional)</label>
          <input type="number" step="0.1" id="wFat" class="form-control" placeholder="e.g. 20.0" />
        </div>
        <div class="form-group">
          <label>Notes / Feeling</label>
          <input type="text" id="wNotes" class="form-control" placeholder="Morning weigh-in, fasted..." />
        </div>
        <button type="submit" class="btn-primary">Save Weight Entry</button>
      </form>
    `;
    this.open('Log Body Weight', html);

    document.getElementById('weightForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('wVal').value;
      const fat = document.getElementById('wFat').value;
      const notes = document.getElementById('wNotes').value;
      store.logWeight(val, fat, notes);
      this.close();
    });
  }

  openAddMealModal() {
    const html = `
      <form id="mealForm">
        <div class="form-group">
          <label>Time</label>
          <input type="text" id="mTime" class="form-control" value="2:30 PM" required />
        </div>
        <div class="form-group">
          <label>Meal Description</label>
          <input type="text" id="mName" class="form-control" placeholder="e.g. Whey Protein Shake + Almonds" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Calories (kcal)</label>
            <input type="number" id="mCal" class="form-control" value="350" required />
          </div>
          <div class="form-group">
            <label>Protein (g)</label>
            <input type="number" id="mP" class="form-control" value="30" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Carbs (g)</label>
            <input type="number" id="mC" class="form-control" value="25" required />
          </div>
          <div class="form-group">
            <label>Fats (g)</label>
            <input type="number" id="mF" class="form-control" value="10" required />
          </div>
        </div>
        <button type="submit" class="btn-primary">Add & Check Meal</button>
      </form>
    `;
    this.open('Add Custom Meal', html);

    document.getElementById('mealForm').addEventListener('submit', (e) => {
      e.preventDefault();
      store.addCustomMeal({
        time: document.getElementById('mTime').value,
        name: document.getElementById('mName').value,
        cal: document.getElementById('mCal').value,
        p: document.getElementById('mP').value,
        c: document.getElementById('mC').value,
        f: document.getElementById('mF').value
      });
      this.close();
    });
  }

  openAddExerciseModal() {
    const html = `
      <form id="exForm">
        <div class="form-group">
          <label>Exercise Name</label>
          <input type="text" id="exName" class="form-control" placeholder="e.g. Pike Push-Up" required />
        </div>
        <div class="form-group">
          <label>Sets & Reps Target</label>
          <input type="text" id="exSets" class="form-control" placeholder="e.g. 3 × 12" required />
        </div>
        <div class="form-group">
          <label>Target Muscle Tags (comma separated)</label>
          <input type="text" id="exTags" class="form-control" placeholder="Shoulders, Triceps" />
        </div>
        <div class="form-group">
          <label>Form Cue</label>
          <input type="text" id="exCue" class="form-control" placeholder="Hips high, head between shoulders..." />
        </div>
        <div class="form-group">
          <label>Animation Style</label>
          <select id="exAnim" class="form-control">
            <option value="squat">Squat / Legs</option>
            <option value="pushup">Push-Up / Press</option>
            <option value="lunge">Lunge / Split Leg</option>
            <option value="bridge">Glute Bridge / Posterior</option>
            <option value="plank">Plank / Core</option>
            <option value="pike">Pike Pushup / Shoulders</option>
            <option value="dips">Bench Dips / Arms</option>
          </select>
        </div>
        <button type="submit" class="btn-primary">Add Exercise</button>
      </form>
    `;
    this.open('Add Exercise', html);

    document.getElementById('exForm').addEventListener('submit', (e) => {
      e.preventDefault();
      store.addCustomExercise({
        name: document.getElementById('exName').value,
        sets: document.getElementById('exSets').value,
        tags: document.getElementById('exTags').value,
        cue: document.getElementById('exCue').value,
        anim: document.getElementById('exAnim').value
      });
      this.close();
    });
  }

  openSleepModal() {
    const current = store.state.daily.sleepLastNight || { hours: 8.0, window: '12:00 AM - 8:00 AM' };
    const html = `
      <form id="sleepForm">
        <div class="form-group">
          <label>Hours Slept</label>
          <input type="number" step="0.5" id="sHours" class="form-control" value="${current.hours}" required />
        </div>
        <div class="form-group">
          <label>Sleep Window</label>
          <input type="text" id="sWin" class="form-control" value="${current.window}" placeholder="11:30 PM – 7:30 AM" />
        </div>
        <button type="submit" class="btn-primary">Update Sleep Log</button>
      </form>
    `;
    this.open('Log Sleep', html);

    document.getElementById('sleepForm').addEventListener('submit', (e) => {
      e.preventDefault();
      store.logSleep(
        document.getElementById('sHours').value,
        document.getElementById('sWin').value
      );
      this.close();
    });
  }

  openSettingsModal() {
    const p = store.state.profile;
    const html = `
      <form id="settingsForm">
        <div class="form-group">
          <label>Profile Name</label>
          <input type="text" id="setpName" class="form-control" value="${p.name}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Calorie Goal (kcal)</label>
            <input type="number" id="setCal" class="form-control" value="${p.calTarget}" required />
          </div>
          <div class="form-group">
            <label>Protein Target (g)</label>
            <input type="number" id="setP" class="form-control" value="${p.proteinTarget}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Carb Target (g)</label>
            <input type="number" id="setC" class="form-control" value="${p.carbTarget}" required />
          </div>
          <div class="form-group">
            <label>Fat Target (g)</label>
            <input type="number" id="setF" class="form-control" value="${p.fatTarget}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Water Goal (Liters)</label>
            <input type="number" step="0.5" id="setWater" class="form-control" value="${p.waterTarget}" required />
          </div>
          <div class="form-group">
            <label>Target Weight (kg)</label>
            <input type="number" step="0.1" id="setWeight" class="form-control" value="${p.targetWeight}" required />
          </div>
        </div>
        <button type="submit" class="btn-primary" style="margin-top:12px">Save Profile Settings</button>
      </form>
      <hr style="border:none; border-top:1px solid var(--border); margin:20px 0;" />
      <div style="display:flex; gap:10px;">
        <button type="button" class="btn-secondary" id="exportBtn">Export JSON Backup</button>
        <button type="button" class="btn-secondary" id="resetBtn" style="color:var(--red); border-color:rgba(255,82,82,0.3)">Reset to Defaults</button>
      </div>
    `;
    this.open('Settings & Goals', html);

    document.getElementById('settingsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      store.updateProfile({
        name: document.getElementById('setpName').value,
        avatarLetter: document.getElementById('setpName').value.charAt(0).toUpperCase() || 'N',
        calTarget: parseInt(document.getElementById('setCal').value),
        proteinTarget: parseInt(document.getElementById('setP').value),
        carbTarget: parseInt(document.getElementById('setC').value),
        fatTarget: parseInt(document.getElementById('setF').value),
        waterTarget: parseFloat(document.getElementById('setWater').value),
        targetWeight: parseFloat(document.getElementById('setWeight').value)
      });
      this.close();
    });

    document.getElementById('exportBtn').addEventListener('click', () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(store.exportJSON());
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `physique_os_backup_${new Date().toISOString().split('T')[0]}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    });

    document.getElementById('resetBtn').addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all state and history back to defaults?')) {
        store.resetAllData();
        this.close();
      }
    });
  }
}

export const modal = new ModalController();
