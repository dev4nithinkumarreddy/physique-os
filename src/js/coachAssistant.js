/* ============================================================
   PHYSIQUE OS - COACH FORGE ASSISTANT WIDGET (GROQ AI POWERED)
   ============================================================ */

import { GroqService } from './groqService.js';

export const presetCoachQuestions = [
  {
    q: 'How to hit 150g protein on a vegetarian day?',
    a: 'On eggetarian/vegetarian days, combine 1.5 scoops Whey Protein Isolate (37g P), 150g Paneer/Tofu (27g P), 4 Egg Whites or 100g Soya Chunks (26g P), 2 cups Curd/Greek Yogurt (20g P), and 2 bowls Dal/Chana (18g P). This totals ~128-150g protein easily while controlling calories!'
  },
  {
    q: 'What if my bodyweight stalls at 73kg for 2 weeks?',
    a: 'Don\'t crash calories immediately! First, check 3 things: (1) Are you tracking hidden cooking oil/butter calories? (2) Did your daily steps/NEAT drop? (3) Are waist measurements dropping even if scale weight stays flat? If waist is dropping, you are gaining muscle while burning fat (recomposition success!). If both stall for 3 full weeks, reduce daily carbs by 25g (100 kcal).'
  },
  {
    q: 'What is the best pre-workout snack in India?',
    a: '30-45 mins before training: 1 Banana + 1 tbsp Peanut Butter or 50g Masala Oats with black coffee / green tea. Avoid heavy fat or large dal meals right before training to prevent sluggish digestion.'
  },
  {
    q: 'How do I know if bodyweight training is enough?',
    a: 'Bodyweight training is 100% sufficient for beginner & intermediate recomp! Progressive overload comes from: (1) Increasing reps, (2) Slowing down eccentric tempo (3-sec down), (3) Decreasing rest times, (4) Advancing to harder variations (e.g., Decline Push-ups, Archer Squats, Pike Push-ups).'
  },
  {
    q: 'How much water should I drink on workout days?',
    a: 'Target 4.0 Liters daily. Sip 500ml upon waking, 1L before lunch, 1L during/after workout, and 1.5L spread through the evening. Stop heavy drinking 1.5 hours before bed to ensure deep uninterrupted REM/Deep sleep.'
  }
];

export async function getCoachAnswer(questionText, state, history = []) {
  // If Groq API Key is configured, use Groq Llama AI Inference!
  if (GroqService.hasKey()) {
    try {
      const response = await GroqService.chatCompletion(questionText, state, history);
      return response;
    } catch (err) {
      console.warn('Groq API Call Failed, using local fallback:', err);
    }
  }

  // Local Rule Engine Fallback
  const qLower = questionText.toLowerCase();
  
  if (qLower.includes('protein') || qLower.includes('missing protein')) {
    const proteinTarget = state.profile.proteinTarget || 150;
    let eaten = 0;
    state.daily.meals.forEach(m => { if (m.eaten) eaten += m.p; });
    const rem = Math.max(0, proteinTarget - eaten);
    return `You currently have ${eaten}g protein logged out of your ${proteinTarget}g target (${rem}g remaining). Adding 1 scoop whey or 3 egg whites will close the gap instantly.`;
  }

  if (qLower.includes('sleep') || qLower.includes('tired')) {
    const sleep = state.daily.sleepLastNight ? state.daily.sleepLastNight.hours : 8.0;
    if (sleep < 7.0) {
      return `You logged only ${sleep}h sleep last night. Prioritize an extra 30-45 mins of sleep tonight — inadequate sleep elevates cortisol and slows muscle repair.`;
    }
    return `Your sleep is looking solid (${sleep}h logged). Keep bedtimes consistent within 30 minutes every night for maximum growth hormone output!`;
  }

  const match = presetCoachQuestions.find(p => qLower.includes(p.q.toLowerCase().substring(0, 15)));
  if (match) return match.a;

  return `Great question! For Body Recomposition (${state.profile.phase}), the golden rules are: (1) Hit your ${state.profile.proteinTarget}g protein daily, (2) Maintain a mild deficit of ~300-400 kcal, (3) Progressive overload on bodyweight sets, and (4) Hydrate with ${state.profile.waterTarget}L water. Focus on consistency!`;
}
