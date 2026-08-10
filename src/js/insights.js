/* ============================================================
   PHYSIQUE OS - COACH FORGE DYNAMIC INSIGHTS ENGINE
   ============================================================ */

export function generateInsights(state) {
  const { profile, daily, weightLogs } = state;
  const insights = [];

  // Calculate eaten macros & calories
  let calEaten = 0, proteinEaten = 0, carbsEaten = 0, fatEaten = 0;
  daily.meals.forEach(m => {
    if (m.eaten) {
      calEaten += m.cal;
      proteinEaten += m.p;
      carbsEaten += m.c;
      fatEaten += m.f;
    }
  });

  // 1. Protein Target Check
  const proteinPct = Math.round((proteinEaten / profile.proteinTarget) * 100);
  if (proteinEaten >= profile.proteinTarget) {
    insights.push(`🎯 <b>Protein target hit (${proteinEaten}g)!</b> Excellent muscle preservation status for your ${profile.phase.toLowerCase()} phase.`);
  } else if (proteinEaten === 0) {
    insights.push(`💪 <b>${profile.proteinTarget}g protein is non-negotiable</b> — at your target bodyweight, that's ~2g/kg to protect muscle while in a deficit.`);
  } else {
    const remainingP = profile.proteinTarget - proteinEaten;
    insights.push(`⚡ <b>${remainingP}g protein remaining</b> to hit your ${profile.proteinTarget}g daily threshold. Consider adding eggs or whey in your next meal.`);
  }

  // 2. Calorie Deficit / Surplus Status
  const calRemaining = profile.calTarget - calEaten;
  if (calEaten > profile.calTarget + 200) {
    insights.push(`⚖️ You've passed your ${profile.calTarget} kcal target by ${calEaten - profile.calTarget} kcal. Keep tomorrow's meals balanced.`);
  } else if (calEaten === 0) {
    insights.push(`🔥 <b>${profile.calTarget} kcal target</b> with ~2,600 kcal maintenance puts you at a clean ~0.4kg/week loss standard towards ${profile.targetWeight}kg.`);
  } else {
    insights.push(`🥗 <b>${calRemaining} kcal remaining today.</b> Pacing is on point for your mild deficit recomposition goals.`);
  }

  // 3. Hydration Analysis
  const waterTarget = profile.waterTarget;
  const currentWater = daily.water || 0;
  if (currentWater >= waterTarget) {
    insights.push(`💧 <b>Hydration complete (${currentWater}L)!</b> Hydrated muscle cells maintain higher rates of protein synthesis.`);
  } else {
    const glassSize = profile.glassSize || 0.5;
    const glassesLeft = Math.ceil((waterTarget - currentWater) / glassSize);
    insights.push(`💧 <b>${currentWater}L tracked (${glassesLeft} glasses to go).</b> Front-load your water intake before 6 PM to prevent poor night sleep.`);
  }

  // 4. Workout Completion Check
  const completedEx = daily.exercises.filter(e => e.done).length;
  const totalEx = daily.exercises.length;
  if (completedEx === totalEx && totalEx > 0) {
    insights.push(`🏆 <b>Full Session Completed!</b> Progressive overload achieved. Rest well tonight for optimal tissue repair.`);
  } else {
    insights.push(`🏋️ <b>Progressive overload at beginner stage:</b> your bottleneck is adding reps & mastering range of motion before needing extra weights.`);
  }

  // 5. Sleep & Recovery Check
  const sleepLastNight = daily.sleepLastNight ? daily.sleepLastNight.hours : 8.0;
  if (sleepLastNight < profile.sleepGoal) {
    const debt = (profile.sleepGoal - sleepLastNight).toFixed(1);
    insights.push(`🌙 <b>${debt}h sleep debt detected.</b> Inadequate sleep elevates cortisol and impairs insulin sensitivity during recomposition.`);
  } else {
    insights.push(`🌙 <b>${sleepLastNight}h sleep logged.</b> Perfect recovery window for growth hormone release and nervous system recovery.`);
  }

  return insights;
}
