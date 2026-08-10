/* ============================================================
   PHYSIQUE OS - CENTRAL REACTIVE STORE & LOCALSTORAGE PERSISTENCE (PHASE 2)
   ============================================================ */

const STORAGE_KEY = 'physique_os_state_v3';

// Preset Workout Splits
export const presetRoutines = [
  {
    id: 'r1',
    name: 'Full Body Burn',
    exercises: [
      { id: 'e1', name: 'Bodyweight Squat', sets: '3 × 15', tags: ['Quads', 'Glutes', 'Core'], cue: 'Sit back into your heels, chest tall, knees tracking over toes.', done: false, anim: 'squat' },
      { id: 'e2', name: 'Push-Up', sets: '3 × 10', tags: ['Chest', 'Triceps', 'Core'], cue: 'Straight line from shoulders to heels — drop to knees if form breaks down.', done: false, anim: 'pushup' },
      { id: 'e3', name: 'Walking Lunge', sets: '3 × 12/leg', tags: ['Quads', 'Glutes', 'Balance'], cue: 'Front knee stacked over ankle, drive through the front heel to stand.', done: false, anim: 'lunge' },
      { id: 'e4', name: 'Glute Bridge', sets: '3 × 15', tags: ['Glutes', 'Hamstrings', 'Core'], cue: 'Squeeze glutes hard at the top, avoid overarching lower back.', done: false, anim: 'bridge' },
      { id: 'e5', name: 'Plank Hold', sets: '3 × 30s', tags: ['Core', 'Shoulders'], cue: 'Ribs pulled down, glutes tight, keep breathing steady throughout.', done: false, anim: 'plank' }
    ]
  },
  {
    id: 'r2',
    name: 'Upper Body Hypertrophy',
    exercises: [
      { id: 'e21', name: 'Push-Up (Standard/Decline)', sets: '4 × 12', tags: ['Chest', 'Triceps'], cue: 'Controlled 2-second negative down, explosive press up.', done: false, anim: 'pushup' },
      { id: 'e22', name: 'Pike Push-Up', sets: '3 × 10', tags: ['Shoulders', 'Triceps'], cue: 'Hips high in A-frame, lower head towards ground in front of hands.', done: false, anim: 'pike' },
      { id: 'e23', name: 'Bench / Chair Dips', sets: '3 × 15', tags: ['Triceps', 'Chest'], cue: 'Keep elbows tucked back, chest open, press up through palms.', done: false, anim: 'dips' },
      { id: 'e24', name: 'Plank Shoulder Taps', sets: '3 × 20 taps', tags: ['Core', 'Shoulders'], cue: 'Wide stance with feet, minimize hip sway while tapping shoulders.', done: false, anim: 'plank' }
    ]
  },
  {
    id: 'r3',
    name: 'Lower Body & Core Focus',
    exercises: [
      { id: 'e31', name: 'Jump / Tempo Squat', sets: '4 × 15', tags: ['Quads', 'Glutes'], cue: 'Pause 2 seconds at the bottom before driving up powerfully.', done: false, anim: 'squat' },
      { id: 'e32', name: 'Walking Lunge', sets: '3 × 15/leg', tags: ['Quads', 'Glutes'], cue: 'Keep torso upright, take long steps for glute focus.', done: false, anim: 'lunge' },
      { id: 'e33', name: 'Single-Leg Glute Bridge', sets: '3 × 12/leg', tags: ['Glutes', 'Hamstrings'], cue: 'Drive through working heel, lift hips level.', done: false, anim: 'bridge' },
      { id: 'e34', name: 'Plank Hold', sets: '3 × 45s', tags: ['Core'], cue: 'Contract glutes and quads tight to lock pelvic alignment.', done: false, anim: 'plank' }
    ]
  }
];

// Default seed state
const defaultState = {
  profile: {
    name: 'Nithin',
    avatarLetter: 'N',
    phase: 'Recomposition · Mild Deficit',
    experience: 'Beginner',
    workoutType: 'Bodyweight',
    startWeight: 75.0,
    targetWeight: 70.0,
    targetDate: '2026-10-19',
    calTarget: 2260,
    proteinTarget: 150,
    carbTarget: 250,
    fatTarget: 70,
    waterTarget: 4.0,
    glassSize: 0.5,
    sleepGoal: 8.0,
    streakDays: 4,
    lastActiveDate: new Date().toISOString().split('T')[0]
  },
  activeRoutineId: 'r1',
  weightLogs: [
    { date: '2026-06-25', weight: 75.0, fatPct: 22.0 },
    { date: '2026-07-05', weight: 74.6, fatPct: 21.6 },
    { date: '2026-07-15', weight: 74.2, fatPct: 21.2 },
    { date: '2026-07-25', weight: 73.8, fatPct: 20.8 },
    { date: '2026-08-01', weight: 73.4, fatPct: 20.4 },
    { date: '2026-08-10', weight: 73.0, fatPct: 20.0 }
  ],
  bodyMeasurements: [
    { date: '2026-07-01', waist: 85.0, chest: 98.0, biceps: 33.5, hips: 97.0 },
    { date: '2026-08-10', waist: 82.5, chest: 99.0, biceps: 34.2, hips: 95.5 }
  ],
  prLogs: {
    'Bodyweight Squat': '15 reps',
    'Push-Up': '10 reps',
    'Plank Hold': '30 sec'
  },
  daily: {
    date: new Date().toISOString().split('T')[0],
    water: 0,
    meals: [
      { id: 'm1', time: '7:30 AM', name: 'Masala Oats + 3 Egg Bhurji + Banana', cal: 535, p: 27, c: 66, f: 19, eaten: false },
      { id: 'm2', time: '1:00 PM', name: 'Chicken Curry, Brown Rice, Dal & Sabzi', cal: 1005, p: 90, c: 123, f: 16, eaten: false },
      { id: 'm3', time: '8:00 PM', name: 'Paneer Bhurji, 2 Rotis, Curd & Salad', cal: 715, p: 37, c: 61, f: 37, eaten: false }
    ],
    supplements: [
      { id: 's1', time: '7:30 AM', name: 'Creatine Monohydrate', dose: '5g with breakfast', done: false },
      { id: 's2', time: '1:30 PM', name: 'Omega-3 Fish Oil', dose: '1000mg post lunch', done: false },
      { id: 's3', time: '10:00 PM', name: 'Magnesium Glycinate', dose: '200mg before bed', done: false }
    ],
    exercises: JSON.parse(JSON.stringify(presetRoutines[0].exercises)),
    activeExerciseId: 'e1',
    sleepLastNight: {
      hours: 8.0,
      window: '12:00 AM – 8:00 AM',
      deepPct: 22,
      remPct: 20,
      lightPct: 58
    }
  },
  sleepHistory: [
    { day: 'M', hours: 7.5 },
    { day: 'T', hours: 8.0 },
    { day: 'W', hours: 7.0 },
    { day: 'T', hours: 8.3 },
    { day: 'F', hours: 6.5 },
    { day: 'S', hours: 8.0 },
    { day: 'S', hours: 8.0 }
  ]
};

class Store {
  constructor() {
    this.listeners = [];
    this.state = this.loadState();
    this.checkDailyRollover();
  }

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultState,
          ...parsed,
          profile: { ...defaultState.profile, ...(parsed.profile || {}) },
          daily: { ...defaultState.daily, ...(parsed.daily || {}) }
        };
      }
    } catch (e) {
      console.error('Failed to load state from localStorage', e);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      this.notify();
    } catch (e) {
      console.error('Failed to save state to localStorage', e);
    }
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l(this.state));
  }

  checkDailyRollover() {
    const today = new Date().toISOString().split('T')[0];
    if (this.state.profile.lastActiveDate !== today) {
      const allExDone = this.state.daily.exercises.every(e => e.done);
      if (allExDone && this.state.daily.exercises.length > 0) {
        this.state.profile.streakDays += 1;
      }

      this.state.profile.lastActiveDate = today;
      this.state.daily.date = today;
      this.state.daily.water = 0;
      this.state.daily.meals.forEach(m => m.eaten = false);
      this.state.daily.supplements.forEach(s => s.done = false);
      this.state.daily.exercises.forEach(e => e.done = false);
      this.saveState();
    }
  }

  /* ----- MUTATIONS ----- */

  setRoutine(routineId) {
    const routine = presetRoutines.find(r => r.id === routineId);
    if (routine) {
      this.state.activeRoutineId = routineId;
      this.state.daily.exercises = JSON.parse(JSON.stringify(routine.exercises));
      this.state.daily.activeExerciseId = routine.exercises[0]?.id || '';
      this.saveState();
    }
  }

  toggleMeal(mealId) {
    const meal = this.state.daily.meals.find(m => m.id === mealId);
    if (meal) {
      meal.eaten = !meal.eaten;
      this.saveState();
    }
  }

  addCustomMeal(mealObj) {
    const newMeal = {
      id: 'm_' + Date.now(),
      time: mealObj.time || '12:00 PM',
      name: mealObj.name || 'Custom Meal',
      cal: parseInt(mealObj.cal) || 0,
      p: parseInt(mealObj.p) || 0,
      c: parseInt(mealObj.c) || 0,
      f: parseInt(mealObj.f) || 0,
      eaten: true
    };
    this.state.daily.meals.push(newMeal);
    this.saveState();
  }

  deleteMeal(mealId) {
    this.state.daily.meals = this.state.daily.meals.filter(m => m.id !== mealId);
    this.saveState();
  }

  toggleExercise(exId) {
    const ex = this.state.daily.exercises.find(e => e.id === exId);
    if (ex) {
      ex.done = !ex.done;
      this.saveState();
    }
  }

  setActiveExercise(exId) {
    this.state.daily.activeExerciseId = exId;
    this.notify();
  }

  addCustomExercise(exObj) {
    const newEx = {
      id: 'e_' + Date.now(),
      name: exObj.name || 'Custom Exercise',
      sets: exObj.sets || '3 × 10',
      tags: exObj.tags ? exObj.tags.split(',').map(t => t.trim()) : ['Full Body'],
      cue: exObj.cue || 'Maintain strict form and controlled tempo.',
      done: false,
      anim: exObj.anim || 'squat'
    };
    this.state.daily.exercises.push(newEx);
    this.state.daily.activeExerciseId = newEx.id;
    this.saveState();
  }

  setWater(litres) {
    this.state.daily.water = Math.max(0, Math.min(litres, this.state.profile.waterTarget));
    this.saveState();
  }

  addWater(deltaLitres) {
    this.setWater((this.state.daily.water || 0) + deltaLitres);
  }

  toggleSupplement(suppId) {
    const supp = this.state.daily.supplements.find(s => s.id === suppId);
    if (supp) {
      supp.done = !supp.done;
      this.saveState();
    }
  }

  logWeight(weight, fatPct, notes) {
    const today = new Date().toISOString().split('T')[0];
    const existingIndex = this.state.weightLogs.findIndex(w => w.date === today);
    const entry = { date: today, weight: parseFloat(weight), fatPct: parseFloat(fatPct) || null, notes: notes || '' };
    
    if (existingIndex >= 0) {
      this.state.weightLogs[existingIndex] = entry;
    } else {
      this.state.weightLogs.push(entry);
    }
    this.state.weightLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
    this.saveState();
  }

  logBodyMeasurements(waist, chest, biceps, hips) {
    const today = new Date().toISOString().split('T')[0];
    const entry = {
      date: today,
      waist: parseFloat(waist) || 0,
      chest: parseFloat(chest) || 0,
      biceps: parseFloat(biceps) || 0,
      hips: parseFloat(hips) || 0
    };
    this.state.bodyMeasurements.push(entry);
    this.saveState();
  }

  logSleep(hours, windowText) {
    this.state.daily.sleepLastNight.hours = parseFloat(hours);
    if (windowText) this.state.daily.sleepLastNight.window = windowText;
    if (this.state.sleepHistory.length > 0) {
      this.state.sleepHistory[this.state.sleepHistory.length - 1].hours = parseFloat(hours);
    }
    this.saveState();
  }

  updateProfile(profileData) {
    this.state.profile = {
      ...this.state.profile,
      ...profileData
    };
    this.saveState();
  }

  resetAllData() {
    this.state = JSON.parse(JSON.stringify(defaultState));
    this.saveState();
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.profile && parsed.daily) {
        this.state = parsed;
        this.saveState();
        return true;
      }
    } catch (e) {
      console.error('Invalid JSON import', e);
    }
    return false;
  }
}

export const store = new Store();
