/* ============================================================
   PHYSIQUE OS - GROQ API AI SERVICE & CONTEXT INJECTOR
   ============================================================ */

const GROQ_STORAGE_KEY = 'groq_api_key';
const GROQ_MODEL_KEY = 'groq_model_name';
const DEFAULT_MODEL = 'llama-3.3-70b-versatile';

export class GroqService {
  static getKey() {
    // Auto-detect if groq_key is provided via URL parameter e.g. ?groq_key=gsk_...
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const urlKey = urlParams.get('groq_key');
      if (urlKey) {
        this.setKey(urlKey);
        // Clean URL bar without page reload
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (e) {}

    return localStorage.getItem(GROQ_STORAGE_KEY) || '';
  }

  static setKey(key) {
    if (key) {
      localStorage.setItem(GROQ_STORAGE_KEY, key.trim());
    } else {
      localStorage.removeItem(GROQ_STORAGE_KEY);
    }
  }

  static getModel() {
    return localStorage.getItem(GROQ_MODEL_KEY) || DEFAULT_MODEL;
  }

  static setModel(model) {
    localStorage.setItem(GROQ_MODEL_KEY, model);
  }

  static hasKey() {
    return !!this.getKey();
  }

  /* Construct Live User Context for LLM System Prompt */
  static buildSystemPrompt(state) {
    const { profile, daily, weightLogs, bodyMeasurements } = state;
    
    let calEaten = 0, pEaten = 0, cEaten = 0, fEaten = 0;
    daily.meals.forEach(m => {
      if (m.eaten) {
        calEaten += m.cal;
        pEaten += m.p;
        cEaten += m.c;
        fEaten += m.f;
      }
    });

    const currentWeight = weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : profile.startWeight;
    const completedExCount = daily.exercises.filter(e => e.done).length;
    const totalExCount = daily.exercises.length;
    const sleepHours = daily.sleepLastNight ? daily.sleepLastNight.hours : 8.0;
    const sleepDebt = Math.max(0, profile.sleepGoal - sleepHours);
    const lastMeas = bodyMeasurements.length > 0 ? bodyMeasurements[bodyMeasurements.length - 1] : null;

    return `You are Coach Forge, an elite Body Recomposition AI Coach powered by Groq (Llama 3.3 70B). You specialize in evidence-based progressive overload bodyweight training, Indian high-protein nutrition, fat loss, and muscle retention.

USER PROFILE & LIVE TODAY METRICS:
- Name: ${profile.name}
- Phase: ${profile.phase} (Target: ${profile.targetWeight} kg from ${profile.startWeight} kg, Current: ${currentWeight} kg)
- Streak: ${profile.streakDays} days
- Today's Calories: ${calEaten} / ${profile.calTarget} kcal (Remaining: ${Math.max(0, profile.calTarget - calEaten)} kcal)
- Today's Protein: ${pEaten}g / ${profile.proteinTarget}g (Remaining: ${Math.max(0, profile.proteinTarget - pEaten)}g)
- Today's Carbs: ${cEaten}g / ${profile.carbTarget}g
- Today's Fats: ${fEaten}g / ${profile.fatTarget}g
- Water Logged: ${daily.water || 0}L / ${profile.waterTarget}L
- Workout Progress: ${completedExCount} of ${totalExCount} exercises completed
- Last Night Sleep: ${sleepHours}h (Sleep Debt: ${sleepDebt.toFixed(1)}h)
${lastMeas ? `- Body Measurements: Waist ${lastMeas.waist}cm, Chest ${lastMeas.chest}cm, Biceps ${lastMeas.biceps}cm` : ''}

INSTRUCTIONS:
1. Provide punchy, encouraging, hyper-specific, evidence-based responses.
2. Consider Nithin's exact remaining protein, calories, hydration, and workout state in your answers.
3. If recommending Indian meals, focus on accessible high-protein eggetarian/chicken options (Eggs, Paneer, Whey, Soya Chunks, Chicken, Curd, Oats, Moong Dal).
4. Keep advice practical, crisp, and formatted cleanly with markdown bolding.`;
  }

  /* Call Groq Chat Completions API */
  static async chatCompletion(userMessage, state, conversationHistory = []) {
    const apiKey = this.getKey();
    if (!apiKey) {
      throw new Error('No Groq API Key set.');
    }

    const systemPrompt = this.buildSystemPrompt(state);
    const model = this.getModel();

    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: messages,
        temperature: 0.7,
        max_tokens: 600
      })
    });

    if (!response.ok) {
      const errJson = await response.json().catch(() => ({}));
      throw new Error(errJson.error?.message || `Groq API HTTP Error ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'No response generated.';
  }

  /* Generate AI Daily Briefing Critique */
  static async generateDailyBriefing(state) {
    const prompt = `Give me a concise 3-bullet point AI Daily Briefing & Action Plan based on my live state today. Highlight my protein gap, calorie status, and what I should prioritize for the next 4 hours.`;
    return this.chatCompletion(prompt, state);
  }

  /* Test API Key Validity */
  static async testApiKey(apiKey) {
    if (!apiKey) return false;
    try {
      const res = await fetch('https://api.groq.com/openai/v1/models', {
        headers: { 'Authorization': `Bearer ${apiKey.trim()}` }
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  }
}
