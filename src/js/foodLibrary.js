/* ============================================================
   PHYSIQUE OS - HIGH-PROTEIN FOOD LIBRARY & MACRO CALCULATOR
   ============================================================ */

export const foodDatabase = [
  // PROTEIN SOURCES
  { id: 'f1', name: 'Egg Whites (Boiled)', category: 'Protein', unit: '3 whites (100g)', cal: 52, p: 11, c: 1, f: 0 },
  { id: 'f2', name: 'Whole Eggs (Boiled/Bhurji)', category: 'Protein', unit: '2 large eggs', cal: 155, p: 13, c: 1, f: 11 },
  { id: 'f3', name: 'Chicken Breast (Grilled/Curry)', category: 'Protein', unit: '100g cooked', cal: 165, p: 31, c: 0, f: 3.6 },
  { id: 'f4', name: 'Paneer (Raw/Bhurji)', category: 'Protein', unit: '100g', cal: 265, p: 18, c: 3, f: 20 },
  { id: 'f5', name: 'Whey Protein Isolate/Concentrate', category: 'Protein', unit: '1 scoop (32g)', cal: 120, p: 25, c: 2, f: 1.5 },
  { id: 'f6', name: 'Soya Chunks (Boiled)', category: 'Protein', unit: '50g dry (150g cooked)', cal: 170, p: 26, c: 16, f: 0.5 },
  { id: 'f7', name: 'Tofu (Firm)', category: 'Protein', unit: '100g', cal: 144, p: 16, c: 3, f: 8 },
  { id: 'f8', name: 'Greek Yogurt / Plain Hung Curd', category: 'Protein', unit: '150g', cal: 130, p: 15, c: 6, f: 4 },
  { id: 'f9', name: 'Fish Fillet (Fish Curry/Grilled)', category: 'Protein', unit: '100g', cal: 130, p: 22, c: 0, f: 4 },

  // CARBOHYDRATE SOURCES
  { id: 'f10', name: 'Masala Oats', category: 'Carbs', unit: '50g dry', cal: 190, p: 7, c: 34, f: 3 },
  { id: 'f11', name: 'Brown Rice (Cooked)', category: 'Carbs', unit: '1 bowl (150g)', cal: 165, p: 3.5, c: 35, f: 1.5 },
  { id: 'f12', name: 'White Rice (Cooked)', category: 'Carbs', unit: '1 bowl (150g)', cal: 195, p: 3.8, c: 43, f: 0.5 },
  { id: 'f13', name: 'Whole Wheat Roti / Chapati', category: 'Carbs', unit: '1 medium roti', cal: 104, p: 3.5, c: 20, f: 1.2 },
  { id: 'f14', name: 'Moong Dal (Cooked)', category: 'Carbs', unit: '1 bowl (150g)', cal: 150, p: 9, c: 24, f: 2 },
  { id: 'f15', name: 'Chana / Chickpeas (Boiled)', category: 'Carbs', unit: '1 bowl (120g)', cal: 196, p: 10.5, c: 32, f: 3.2 },
  { id: 'f16', name: 'Sweet Potato (Boiled)', category: 'Carbs', unit: '1 medium (130g)', cal: 112, p: 2, c: 26, f: 0.1 },
  { id: 'f17', name: 'Banana', category: 'Carbs', unit: '1 medium', cal: 105, p: 1.3, c: 27, f: 0.3 },

  // FATS & SNACKS
  { id: 'f18', name: 'Peanut Butter (Natural)', category: 'Fats', unit: '1 tbsp (16g)', cal: 95, p: 4, c: 3, f: 8 },
  { id: 'f19', name: 'Almonds / Badam', category: 'Fats', unit: '10 nuts (12g)', cal: 70, p: 2.5, c: 2.5, f: 6 },
  { id: 'f20', name: 'Walnuts', category: 'Fats', unit: '5 halves (14g)', cal: 90, p: 2, c: 2, f: 9 },
  { id: 'f21', name: 'Sprouted Green Gram (Moong)', category: 'Snacks', unit: '1 cup (100g)', cal: 105, p: 8.8, c: 19, f: 0.8 },
  { id: 'f22', name: 'Roasted Chana (Bhuna Chana)', category: 'Snacks', unit: '50g', cal: 185, p: 9.5, c: 29, f: 3 }
];

export function searchFoods(query = '', category = 'All') {
  const q = query.toLowerCase().trim();
  return foodDatabase.filter(food => {
    const matchesQuery = !q || food.name.toLowerCase().includes(q) || food.unit.toLowerCase().includes(q);
    const matchesCategory = category === 'All' || food.category === category;
    return matchesQuery && matchesCategory;
  });
}
