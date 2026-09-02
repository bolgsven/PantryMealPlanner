const STORAGE_KEY = "pantryMealPlanner_v01";

const localDateISO = (date = new Date()) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};
const todayISO = () => localDateISO();
const inDaysISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return localDateISO(d);
};
const historyLocalDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? String(value).slice(0, 10) : localDateISO(d);
};

const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`);

const demoState = {
  goals: { calories: 2000, protein: 120 },
  daily: { date: todayISO(), calories: 0, protein: 0 },
  preferences: {
    airFryer: true,
    microwave: true,
    microwaveWatts: 800,
    hobException: true,
    ovenException: true,
    autoDeduct: true,
    autoLowStock: true,
    smartMealType: "auto",
    smartTimeLimit: 20,
    smartAppetite: "normal",
    smartPriority: "balanced",
    smartOnlyAvailable: true,
    smartVariation: 0,
    smartRecentSuggestions: [],
    theme: "default",
  },
  inventory: [
    { id: uid(), key: "frozen-spinach", name: "Frozen spinach", qty: 500, unit: "g", location: "freezer", expiry: "", approx: true, lowThreshold: 150 },
    { id: uid(), key: "frozen-mixed-veg", name: "Frozen mixed vegetables", qty: 500, unit: "g", location: "freezer", expiry: "", approx: true, lowThreshold: 150 },
    { id: uid(), key: "frozen-fruit", name: "Frozen fruit", qty: 500, unit: "g", location: "freezer", expiry: "", approx: true, lowThreshold: 150 },
    { id: uid(), key: "cottage-cheese", name: "Cottage cheese", qty: 400, unit: "g", location: "fridge", expiry: inDaysISO(3), approx: true, lowThreshold: 150 },
    { id: uid(), key: "eggs", name: "Eggs", qty: 6, unit: "count", location: "fridge", expiry: inDaysISO(10), approx: true, lowThreshold: 3 },
    { id: uid(), key: "wholemeal-bread", name: "Wholemeal bread", qty: 8, unit: "slice", location: "cupboard", expiry: inDaysISO(4), approx: true, lowThreshold: 3 },
    { id: uid(), key: "banana", name: "Bananas", qty: 3, unit: "count", location: "counter", expiry: "", freshness: "fresh", approx: true, lowThreshold: 2 },
    { id: uid(), key: "lettuce", name: "Lettuce / salad leaves", qty: 250, unit: "g", location: "fridge", expiry: inDaysISO(3), approx: true, lowThreshold: 100 },
    { id: uid(), key: "red-onion", name: "Red onion", qty: 2, unit: "count", location: "cupboard", expiry: inDaysISO(10), approx: true, lowThreshold: 1 },
    { id: uid(), key: "cheese-slice", name: "Cheese slices", qty: 4, unit: "slice", location: "fridge", expiry: inDaysISO(10), approx: true, lowThreshold: 2, staple: false },
    { id: uid(), key: "salt", name: "Salt", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "black-pepper", name: "Black pepper", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "olive-oil", name: "Olive oil", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "balsamic", name: "Balsamic / Modena vinaigrette", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "garlic", name: "Garlic / garlic granules", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "paprika", name: "Paprika", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "chilli", name: "Chilli flakes / chilli powder", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "oregano", name: "Oregano", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "basil", name: "Basil", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "dill", name: "Dill", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
    { id: uid(), key: "mustard", name: "Mustard", qty: 1, unit: "stock", location: "cupboard", expiry: "", approx: false, lowThreshold: 0, staple: true },
  ],
  shopping: [],
  history: [],
  customRecipes: [],
  productLibrary: [],
};

// Production starts empty. Demo data is available only through the explicit
// "Load demo data" action so a new user's pantry and targets are never Carlos's.
const defaultState = {
  version: "1.4.3",
  onboardingComplete: false,
  profile: null,
  goals: { calories: null, protein: null, source: "unset" },
  daily: { date: todayISO(), calories: 0, protein: 0 },
  preferences: structuredClone(demoState.preferences),
  inventory: [],
  shopping: [],
  history: [],
  customRecipes: [],
  productLibrary: [],
};

const recipes = [
  {
    id: "cottage-toast-salad",
    name: "Cottage cheese & toast salad",
    type: "lunch",
    calories: 435,
    protein: 36,
    time: "5 min",
    methods: ["No cook", "Toaster"],
    ingredients: [
      { key: "cottage-cheese", name: "Cottage cheese", qty: 200, unit: "g" },
      { key: "wholemeal-bread", name: "Wholemeal bread", qty: 2, unit: "slice" },
      { key: "lettuce", name: "Lettuce / salad leaves", qty: 150, unit: "g" },
      { key: "red-onion", name: "Red onion", qty: 0.25, unit: "count" },
    ],
    staples: [
      { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
      { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
      { key: "balsamic", name: "Balsamic / Modena vinaigrette", amount: "15 ml" },
      { key: "dill", name: "Dill", amount: "1/4 tsp" }
    ],
    steps: [
      "Toast the bread.",
      "Add salad leaves, onion and cottage cheese to a bowl.",
      "Add the measured seasoning and balsamic, toss, and serve with the toast.",
    ],
  },
  {
    id: "warm-yoghurt-oats-fruit",
    name: "Warm oats, yoghurt & thawed fruit",
    type: "breakfast",
    calories: 360,
    protein: 30,
    time: "6 min",
    methods: ["Microwave"],
    ingredients: [
      { key: "oats", name: "Oats", qty: 40, unit: "g" },
      { key: "greek-yoghurt", name: "0% Greek / high-protein yoghurt", qty: 200, unit: "g" },
      { key: "frozen-fruit", name: "Frozen fruit", qty: 100, unit: "g" },
      { key: "milk", name: "Semi-skimmed milk", qty: 100, unit: "ml" },
    ],
    steps: [
      "Thaw the fruit overnight in the fridge or microwave for 20–40 sec.",
      "Microwave the oats with the milk until thick.",
      "Cool for 1 min, then stir in the yoghurt and fruit.",
    ],
  },
  {
    id: "eggs-toast-banana",
    name: "Eggs, toast & banana",
    type: "breakfast",
    calories: 390,
    protein: 22,
    time: "10 min",
    methods: ["Air fryer", "Microwave", "Toaster"],
    ingredients: [
      { key: "eggs", name: "Eggs", qty: 2, unit: "count" },
      { key: "wholemeal-bread", name: "Wholemeal bread", qty: 1, unit: "slice" },
      { key: "banana", name: "Banana", qty: 1, unit: "count" },
    ],
    optional: [{ key: "cheese-slice", name: "Cheese slice", qty: 1, unit: "slice" }],
    staples: [
      { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
      { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" }
    ],
    steps: [
      "Cook the eggs and season them with the measured salt and pepper.",
      "Toast the bread.",
      "Serve with the banana; add the cheese slice only if wanted.",
    ],
  },
  {
    id: "chicken-spinach-rice",
    name: "Chicken, spinach & rice bowl",
    type: "dinner",
    calories: 520,
    protein: 52,
    time: "20 min",
    methods: ["Air fryer", "Microwave"],
    ingredients: [
      { key: "chicken-breast", name: "Chicken breast", qty: 180, unit: "g" },
      { key: "rice", name: "Rice", qty: 75, unit: "g" },
      { key: "frozen-spinach", name: "Frozen spinach", qty: 100, unit: "g" },
      { key: "frozen-mixed-veg", name: "Frozen mixed vegetables", qty: 150, unit: "g" },
    ],
    staples: [
      { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
      { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
      { key: "paprika", name: "Paprika", amount: "1 tsp" },
      { key: "garlic", name: "Garlic / garlic granules", amount: "1/2 tsp" },
      { key: "chilli", name: "Chilli flakes / chilli powder", amount: "1/4 tsp (optional)" }
    ],
    steps: [
      "Coat 180 g chicken with the measured seasoning.",
      "Air-fry at 180°C for 15–18 min, turning halfway; cook fully through.",
      "Microwave the rice, spinach and mixed vegetables until hot throughout.",
      "Combine in a bowl and serve.",
    ],
  },
  {
    id: "turkey-rice-veg",
    name: "Turkey, rice & vegetables",
    type: "dinner",
    calories: 540,
    protein: 55,
    time: "20 min",
    methods: ["Air fryer", "Microwave"],
    ingredients: [
      { key: "turkey-breast", name: "Turkey breast / lean turkey", qty: 180, unit: "g" },
      { key: "rice", name: "Rice", qty: 75, unit: "g" },
      { key: "frozen-mixed-veg", name: "Frozen mixed vegetables", qty: 200, unit: "g" },
    ],
    staples: [
      { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
      { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
      { key: "paprika", name: "Paprika", amount: "1 tsp" },
      { key: "garlic", name: "Garlic / garlic granules", amount: "1/2 tsp" }
    ],
    steps: [
      "Coat the turkey with the measured seasoning.",
      "Air-fry at 180°C for 15–18 min, turning halfway; cook fully through.",
      "Microwave the rice and vegetables until hot throughout.",
      "Serve together.",
    ],
  },
  {
    id: "spinach-bolognese",
    name: "Spinach spaghetti bolognese",
    type: "dinner",
    calories: 635,
    protein: 49,
    time: "25 min",
    methods: ["Hob — exception"],
    ingredients: [
      { key: "spaghetti", name: "Dry spaghetti", qty: 75, unit: "g" },
      { key: "beef-mince-5", name: "5% beef mince", qty: 150, unit: "g" },
      { key: "passata", name: "Passata / chopped tomatoes", qty: 200, unit: "g" },
      { key: "onion", name: "Onion", qty: 0.5, unit: "count" },
      { key: "frozen-spinach", name: "Frozen spinach", qty: 100, unit: "g" },
    ],
    staples: [
      { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
      { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
      { key: "garlic", name: "Garlic / garlic granules", amount: "1/2 tsp" },
      { key: "oregano", name: "Oregano", amount: "1 tsp" },
      { key: "basil", name: "Basil", amount: "1/2 tsp" }
    ],
    steps: [
      "Cook the spaghetti according to the pack.",
      "Brown the mince for 5–7 min, then add onion, passata, spinach and the measured seasoning.",
      "Simmer for 8–10 min until the meat is fully cooked and the sauce is hot.",
      "Mix with the spaghetti and serve.",
    ],
  },
  {
    id: "thawed-fruit-yoghurt-shake",
    name: "Thawed-fruit yoghurt shake",
    type: "snack",
    calories: 270,
    protein: 25,
    time: "4 min",
    methods: ["Blender / no heat"],
    ingredients: [
      { key: "greek-yoghurt", name: "0% Greek / high-protein yoghurt", qty: 200, unit: "g" },
      { key: "milk", name: "Semi-skimmed milk", qty: 150, unit: "ml" },
      { key: "frozen-fruit", name: "Frozen fruit", qty: 100, unit: "g" },
    ],
    steps: [
      "Thaw the fruit first.",
      "Blend the fruit, yoghurt and milk for 30–45 sec until smooth; use room-temperature milk if preferred.",
    ],
  },
];

// Approximate nutrition used only to recalculate changes from the suggested recipe amounts.
// Product labels and user-entered nutrition can replace these values later.
const nutritionCatalog = {
  "cottage-cheese": { unit: "g", caloriesPer100: 75, proteinPer100: 12.5 },
  "wholemeal-bread": { unit: "slice", caloriesPerUnit: 95, proteinPerUnit: 4 },
  "lettuce": { unit: "g", caloriesPer100: 15, proteinPer100: 1.4 },
  "red-onion": { unit: "count", caloriesPerUnit: 44, proteinPerUnit: 1.2 },
  "onion": { unit: "count", caloriesPerUnit: 44, proteinPerUnit: 1.2 },
  "oats": { unit: "g", caloriesPer100: 370, proteinPer100: 13 },
  "greek-yoghurt": { unit: "g", caloriesPer100: 60, proteinPer100: 10 },
  "frozen-fruit": { unit: "g", caloriesPer100: 50, proteinPer100: 1 },
  "milk": { unit: "ml", caloriesPer100: 47, proteinPer100: 3.6 },
  "eggs": { unit: "count", caloriesPerUnit: 72, proteinPerUnit: 6.3 },
  "banana": { unit: "count", caloriesPerUnit: 105, proteinPerUnit: 1.3 },
  "cheese-slice": { unit: "slice", caloriesPerUnit: 70, proteinPerUnit: 4.5 },
  "chicken-breast": { unit: "g", caloriesPer100: 120, proteinPer100: 23 },
  "turkey-breast": { unit: "g", caloriesPer100: 115, proteinPer100: 24 },
  "rice": { unit: "g", caloriesPer100: 350, proteinPer100: 7 },
  "spaghetti": { unit: "g", caloriesPer100: 350, proteinPer100: 12 },
  "frozen-spinach": { unit: "g", caloriesPer100: 25, proteinPer100: 2.8 },
  "frozen-mixed-veg": { unit: "g", caloriesPer100: 50, proteinPer100: 3 },
  "beef-mince-5": { unit: "g", caloriesPer100: 137, proteinPer100: 21.4 },
  "passata": { unit: "g", caloriesPer100: 30, proteinPer100: 1.5 },
};

const nutritionMacroExtras = {
  "cottage-cheese": { carbs: 3.5, fat: 1.0, fibre: 0 },
  "wholemeal-bread": { carbsPerUnit: 17, fatPerUnit: 1.2, fibrePerUnit: 2.5 },
  "lettuce": { carbs: 2.9, fat: 0.2, fibre: 1.3 },
  "red-onion": { carbsPerUnit: 10, fatPerUnit: 0.1, fibrePerUnit: 1.9 },
  "onion": { carbsPerUnit: 10, fatPerUnit: 0.1, fibrePerUnit: 1.9 },
  "oats": { carbs: 60, fat: 7, fibre: 10 },
  "greek-yoghurt": { carbs: 4, fat: 0.4, fibre: 0 },
  "frozen-fruit": { carbs: 10, fat: 0.4, fibre: 4 },
  "milk": { carbs: 4.8, fat: 1.7, fibre: 0 },
  "eggs": { carbsPerUnit: 0.4, fatPerUnit: 4.8, fibrePerUnit: 0 },
  "banana": { carbsPerUnit: 27, fatPerUnit: 0.4, fibrePerUnit: 3.1 },
  "cheese-slice": { carbsPerUnit: 0.5, fatPerUnit: 5.5, fibrePerUnit: 0 },
  "chicken-breast": { carbs: 0, fat: 2.6, fibre: 0 },
  "turkey-breast": { carbs: 0, fat: 2.0, fibre: 0 },
  "rice": { carbs: 78, fat: 0.8, fibre: 1.3 },
  "spaghetti": { carbs: 72, fat: 1.5, fibre: 3.2 },
  "frozen-spinach": { carbs: 1.6, fat: 0.4, fibre: 2.4 },
  "frozen-mixed-veg": { carbs: 7, fat: 0.5, fibre: 4 },
  "beef-mince-5": { carbs: 0, fat: 5, fibre: 0 },
  "passata": { carbs: 4.5, fat: 0.2, fibre: 1.5 },
};

function catalogNutritionRecord(key, unit) {
  const info = nutritionCatalog[key];
  if (!info || info.unit !== unit) return null;
  const extra = nutritionMacroExtras[key] || {};
  if (unit === "g" || unit === "ml") {
    return {
      basis: "per100", calories: Number(info.caloriesPer100) || 0, protein: Number(info.proteinPer100) || 0,
      carbs: Number(extra.carbs) || 0, fat: Number(extra.fat) || 0, fibre: Number(extra.fibre) || 0,
      source: "generic",
    };
  }
  return {
    basis: "perUnit", calories: Number(info.caloriesPerUnit) || 0, protein: Number(info.proteinPerUnit) || 0,
    carbs: Number(extra.carbsPerUnit) || 0, fat: Number(extra.fatPerUnit) || 0, fibre: Number(extra.fibrePerUnit) || 0,
    source: "generic",
  };
}

function nutritionRecordFor(key, unit) {
  const item = typeof state !== "undefined" ? state.inventory?.find((x) => x.key === key && x.unit === unit) : null;
  if (item?.nutrition && Number.isFinite(Number(item.nutrition.calories)) && Number.isFinite(Number(item.nutrition.protein))) return item.nutrition;
  return catalogNutritionRecord(key, unit);
}

function nutritionForAmount(key, unit, qty) {
  const info = nutritionRecordFor(key, unit);
  const amount = Number(qty);
  if (!info || !Number.isFinite(amount)) return { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0, known: false };
  const factor = info.basis === "per100" ? amount / 100 : amount;
  return {
    calories: factor * (Number(info.calories) || 0), protein: factor * (Number(info.protein) || 0),
    carbs: factor * (Number(info.carbs) || 0), fat: factor * (Number(info.fat) || 0), fibre: factor * (Number(info.fibre) || 0), known: true,
  };
}

function nutritionDelta(key, unit, qtyDelta) {
  const n = nutritionForAmount(key, unit, qtyDelta);
  return { calories: n.calories, protein: n.protein, carbs: n.carbs, fat: n.fat, fibre: n.fibre };
}

function nutritionForIngredients(ingredients) {
  const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, fibre: 0, unknown: [] };
  (ingredients || []).forEach((ing) => {
    const n = nutritionForAmount(ing.key, ing.unit, Number(ing.qty));
    if (!n.known) totals.unknown.push(ing.name || ing.key);
    totals.calories += n.calories; totals.protein += n.protein; totals.carbs += n.carbs; totals.fat += n.fat; totals.fibre += n.fibre;
  });
  return totals;
}

const substitutions = {
  rice: [
    {
      key: "spaghetti", name: "Dry spaghetti", unit: "g", qty: (req) => req.qty,
      caloriesDelta: 0, proteinDelta: 4,
      instruction: (qty) => `Cook ${formatQty(qty)} g dry spaghetti according to the packet instructions and use it instead of the rice.`,
      stepMatch: /rice/i,
    },
    {
      key: "wholemeal-bread", name: "Wholemeal bread", unit: "slice", qty: () => 3,
      caloriesDelta: -30, proteinDelta: 4,
      instruction: () => "Toast 3 slices of wholemeal bread and serve them alongside the bowl instead of rice.",
      stepMatch: /rice/i,
    },
  ],
  spaghetti: [
    {
      key: "rice", name: "Rice", unit: "g", qty: (req) => req.qty,
      caloriesDelta: 0, proteinDelta: -4,
      instruction: (qty) => `Cook ${formatQty(qty)} g rice and use it instead of the spaghetti.`,
      stepMatch: /spaghetti|pasta/i,
    },
  ],
  "chicken-breast": [
    {
      key: "turkey-breast", name: "Turkey breast / lean turkey", unit: "g", qty: (req) => req.qty,
      caloriesDelta: 0, proteinDelta: 2,
      instruction: (qty) => `Season ${formatQty(qty)} g turkey and air-fry until fully cooked through; use it instead of chicken.`,
      stepMatch: /chicken/i,
    },
  ],
  "turkey-breast": [
    {
      key: "chicken-breast", name: "Chicken breast", unit: "g", qty: (req) => req.qty,
      caloriesDelta: 0, proteinDelta: -2,
      instruction: (qty) => `Season ${formatQty(qty)} g chicken breast and air-fry until fully cooked through; use it instead of turkey.`,
      stepMatch: /turkey/i,
    },
  ],
  "frozen-mixed-veg": [
    {
      key: "frozen-spinach", name: "Frozen spinach", unit: "g", qty: (req) => req.qty,
      caloriesDelta: -30, proteinDelta: 0,
      instruction: (qty) => `Microwave ${formatQty(qty)} g frozen spinach until steaming hot and use it instead of the mixed vegetables.`,
      stepMatch: /vegetable/i,
    },
  ],
  "frozen-spinach": [
    {
      key: "frozen-mixed-veg", name: "Frozen mixed vegetables", unit: "g", qty: (req) => req.qty,
      caloriesDelta: 25, proteinDelta: 0,
      instruction: (qty) => `Microwave ${formatQty(qty)} g frozen mixed vegetables until steaming hot and use them instead of the spinach.`,
      stepMatch: /spinach/i,
    },
  ],
};

let activeMealContext = null;
let cookingModeState = null;
let cookingTimerInterval = null;

let state = loadState();

function migrateState(parsed) {
  parsed.goals = parsed.goals || { calories: null, protein: null, source: "unset" };
  if (typeof parsed.onboardingComplete !== "boolean") {
    parsed.onboardingComplete = Number(parsed.goals.calories) > 0 && Number(parsed.goals.protein) > 0;
  }
  parsed.profile = parsed.profile || null;
  parsed.goals.source = parsed.goals.source || (parsed.profile ? "estimated" : "manual");
  parsed.preferences = parsed.preferences || {};
  if (![700, 800, 900, 1000].includes(Number(parsed.preferences.microwaveWatts))) parsed.preferences.microwaveWatts = 800;
  if (!["auto", "all", "breakfast", "lunch", "dinner", "snack"].includes(parsed.preferences.smartMealType)) parsed.preferences.smartMealType = "auto";
  if (![0, 10, 20, 30].includes(Number(parsed.preferences.smartTimeLimit))) parsed.preferences.smartTimeLimit = 20;
  if (!["light", "normal", "hungry"].includes(parsed.preferences.smartAppetite)) parsed.preferences.smartAppetite = "normal";
  if (!["balanced", "protein", "use-soon", "quick"].includes(parsed.preferences.smartPriority)) parsed.preferences.smartPriority = "balanced";
  if (typeof parsed.preferences.smartOnlyAvailable !== "boolean") parsed.preferences.smartOnlyAvailable = true;
  parsed.preferences.smartVariation = Number(parsed.preferences.smartVariation) || 0;
  parsed.preferences.smartRecentSuggestions = Array.isArray(parsed.preferences.smartRecentSuggestions) ? parsed.preferences.smartRecentSuggestions.slice(0, 8) : [];
  if (!["default", "sage", "dark"].includes(parsed.preferences.theme)) parsed.preferences.theme = "default";
  parsed.inventory = Array.isArray(parsed.inventory) ? parsed.inventory : [];
  parsed.inventory.forEach((item) => {
    if (typeof item.staple !== "boolean") item.staple = item.unit === "stock";
    if (!item.freshness) item.freshness = "auto";
    if (item.key === "banana" && item.location === "other") item.location = "counter";
    if (!item.staple && !item.nutrition) {
      const generic = catalogNutritionRecord(item.key, item.unit);
      if (generic) item.nutrition = generic;
    }
  });
  parsed.productLibrary = Array.isArray(parsed.productLibrary) ? parsed.productLibrary : [];
  parsed.inventory.forEach((item) => {
    if (!item.kind) item.kind = item.staple ? "staple" : (item.product ? "product" : "generic");
    if (item.product) {
      item.kind = "product";
      item.product.brand = item.product.brand || "";
      item.product.barcode = normaliseBarcode(item.product.barcode || "");
      item.product.productId = item.product.productId || `product-${item.product.barcode || normaliseKey(`${item.product.brand}-${item.name}`)}`;
      item.product.unitsPerPack = Math.max(1, Number(item.product.unitsPerPack) || 1);
    }
  });
  parsed.productLibrary = parsed.productLibrary.map((product) => ({ ...product, barcode: normaliseBarcode(product.barcode || "") }));
  parsed.inventory.filter((item) => item.kind === "product" && item.product).forEach((item) => {
    if (!parsed.productLibrary.some((product) => product.productId === item.product.productId || (item.product.barcode && product.barcode === item.product.barcode))) {
      parsed.productLibrary.push(productTemplateFromInventory(item));
    }
  });
  parsed.shopping = Array.isArray(parsed.shopping) ? parsed.shopping.map((entry) => ({ ...entry, product: entry.product ? structuredClone(entry.product) : null })) : [];
  parsed.customRecipes = Array.isArray(parsed.customRecipes) ? parsed.customRecipes : [];
  parsed.customRecipes = parsed.customRecipes.map((recipe) => ({ ...recipe, source: "custom", baseServings: 1 }));
  const defaultStaples = defaultState.inventory.filter((item) => item.staple);
  defaultStaples.forEach((staple) => {
    if (!parsed.inventory.some((item) => item.key === staple.key)) parsed.inventory.push(structuredClone(staple));
  });

  parsed.history = Array.isArray(parsed.history) ? parsed.history : [];
  parsed.history = parsed.history.map((entry) => {
    const recipe = recipes.find((r) => r.id === entry.recipeId);
    const servings = Number(entry.servings) || 1;
    const baseCalories = Number(entry.baseCalories) || (recipe ? recipe.calories : (Number(entry.calories) || 0));
    const baseProtein = Number(entry.baseProtein) || (recipe ? recipe.protein : (Number(entry.protein) || 0));
    const perServingDeductions = Array.isArray(entry.perServingDeductions)
      ? entry.perServingDeductions
      : (recipe ? recipe.ingredients.map((x) => ({ key: x.key, name: x.name, qty: x.qty, unit: x.unit })) : []);
    return {
      ...entry,
      servings,
      baseCalories,
      baseProtein,
      calories: Number(entry.calories) || baseCalories * servings,
      protein: Number(entry.protein) || baseProtein * servings,
      status: entry.status || "active",
      deducted: typeof entry.deducted === "boolean" ? entry.deducted : Boolean(parsed.preferences?.autoDeduct),
      perServingDeductions,
      substitutions: entry.substitutions || {},
      ingredientDetails: Array.isArray(entry.ingredientDetails) ? entry.ingredientDetails : perServingDeductions.map((x) => ({ ...x, qty: Number(x.qty) * servings })),
    };
  });
  parsed.version = "1.4.3";
  return parsed;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return migrateState(structuredClone(defaultState));
    const parsed = migrateState(JSON.parse(raw));
    if (!parsed.daily || parsed.daily.date !== todayISO()) {
      parsed.daily = { date: todayISO(), calories: 0, protein: 0 };
    }
    return parsed;
  } catch {
    return migrateState(structuredClone(defaultState));
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetToFreshState() {
  stopCookingTimerInterval();
  stopBarcodeScanner(false);
  activeMealContext = null;
  cookingModeState = null;
  localStorage.removeItem(STORAGE_KEY);
  state = migrateState(structuredClone(defaultState));
  saveState();
  document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  document.body.classList.remove("onboarding-active");
  renderAll();
  showToast("Local Pantry Meal Planner data cleared. Start again with a fresh profile.");
}

function estimateNutritionTargets(profile) {
  const age = Number(profile.age);
  const height = Number(profile.height);
  const weight = Number(profile.weight);
  const activityFactors = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, "very-active": 1.9 };
  const factor = activityFactors[profile.activity];
  if (!(age >= 18) || !(height > 0) || !(weight > 0) || !factor || !["female", "male"].includes(profile.sex)) return null;
  const bmr = (10 * weight) + (6.25 * height) - (5 * age) + (profile.sex === "male" ? 5 : -161);
  const tdee = bmr * factor;
  const weeklyRate = Math.max(0, Number(profile.rate) || 0);
  const dailyAdjustment = profile.goal === "maintain" ? 0 : Math.round((weeklyRate * 7700) / 7) * (profile.goal === "gain" ? 1 : -1);
  const calorieFloor = profile.sex === "male" ? 1500 : 1200;
  const calories = Math.round(Math.max(calorieFloor, tdee + dailyAdjustment) / 10) * 10;
  const proteinMultiplier = profile.goal === "maintain" ? 1.4 : 1.6;
  const protein = Math.round(weight * proteinMultiplier);
  return { calories, protein, bmr: Math.round(bmr), tdee: Math.round(tdee), dailyAdjustment, calorieFloor };
}

function profileFromForm() {
  const measurementSystem = document.getElementById("profileUnits").value;
  const imperialHeight = (Number(document.getElementById("profileHeightFeet").value) * 12) + Number(document.getElementById("profileHeightInches").value);
  const height = measurementSystem === "metric" ? Number(document.getElementById("profileHeight").value) : imperialHeight * 2.54;
  const ukPounds = (Number(document.getElementById("profileWeightStone").value) * 14) + Number(document.getElementById("profileWeightStonePounds").value);
  const weightPounds = measurementSystem === "uk" ? ukPounds : Number(document.getElementById("profileWeightPounds").value);
  const weight = measurementSystem === "metric" ? Number(document.getElementById("profileWeight").value) : weightPounds * 0.45359237;
  return {
    age: Number(document.getElementById("profileAge").value),
    sex: document.getElementById("profileSex").value,
    height: Math.round(height * 100) / 100,
    weight: Math.round(weight * 100) / 100,
    measurementSystem,
    activity: document.getElementById("profileActivity").value,
    goal: document.getElementById("profileGoal").value,
    rate: document.getElementById("profileGoal").value === "maintain" ? 0 : Number(document.getElementById("profileRate").value),
  };
}

function populateProfileForm() {
  const profile = state.profile || {};
  const measurementSystem = ["metric", "uk", "us"].includes(profile.measurementSystem) ? profile.measurementSystem : "metric";
  document.getElementById("profileAge").value = profile.age || "";
  document.getElementById("profileSex").value = profile.sex || "";
  document.getElementById("profileHeight").value = profile.height || "";
  document.getElementById("profileWeight").value = profile.weight || "";
  document.getElementById("profileUnits").value = measurementSystem;
  const totalInches = Number(profile.height) > 0 ? Number(profile.height) / 2.54 : 0;
  document.getElementById("profileHeightFeet").value = totalInches ? Math.floor(totalInches / 12) : "";
  document.getElementById("profileHeightInches").value = totalInches ? Math.round((totalInches % 12) * 10) / 10 : "";
  const totalPounds = Number(profile.weight) > 0 ? Number(profile.weight) / 0.45359237 : 0;
  document.getElementById("profileWeightStone").value = totalPounds ? Math.floor(totalPounds / 14) : "";
  document.getElementById("profileWeightStonePounds").value = totalPounds ? Math.round((totalPounds % 14) * 100) / 100 : "";
  document.getElementById("profileWeightPounds").value = totalPounds ? Math.round(totalPounds * 100) / 100 : "";
  document.getElementById("profileActivity").value = profile.activity || "sedentary";
  document.getElementById("profileGoal").value = profile.goal || "lose";
  document.getElementById("profileRate").value = String(profile.rate || 0.5);
  syncProfileMeasurementVisibility();
  syncGoalRateVisibility();
  document.getElementById("onboardingEstimate").hidden = true;
  document.getElementById("saveOnboardingBtn").disabled = true;
}

function syncProfileMeasurementVisibility() {
  const system = document.getElementById("profileUnits").value;
  const metric = system === "metric";
  const uk = system === "uk";
  const groups = [
    ["profileHeightMetricWrap", metric, ["profileHeight"]],
    ["profileHeightImperialWrap", !metric, ["profileHeightFeet", "profileHeightInches"]],
    ["profileWeightMetricWrap", metric, ["profileWeight"]],
    ["profileWeightUKWrap", uk, ["profileWeightStone", "profileWeightStonePounds"]],
    ["profileWeightUSWrap", system === "us", ["profileWeightPounds"]],
  ];
  groups.forEach(([wrapId, visible, inputIds]) => {
    document.getElementById(wrapId).hidden = !visible;
    inputIds.forEach((id) => {
      const input = document.getElementById(id);
      input.disabled = !visible;
      input.required = visible;
    });
  });
  const labels = system === "metric"
    ? [["0.25", "About 0.25 kg per week"], ["0.5", "About 0.5 kg per week"], ["0.75", "About 0.75 kg per week"]]
    : [["0.25", "About 0.5 lb per week"], ["0.5", "About 1 lb per week"], ["0.75", "About 1.5 lb per week"]];
  [...document.getElementById("profileRate").options].forEach((option) => {
    option.textContent = labels.find(([value]) => value === option.value)?.[1] || option.textContent;
  });
  document.getElementById("onboardingEstimate").hidden = true;
  document.getElementById("saveOnboardingBtn").disabled = true;
}

function syncGoalRateVisibility() {
  document.getElementById("profileRateWrap").hidden = document.getElementById("profileGoal").value === "maintain";
}

function calculateOnboardingEstimate() {
  const form = document.getElementById("onboardingForm");
  if (!form.reportValidity()) return null;
  const profile = profileFromForm();
  const estimate = estimateNutritionTargets(profile);
  if (!estimate) return null;
  document.getElementById("estimatedCalories").value = estimate.calories;
  document.getElementById("estimatedProtein").value = estimate.protein;
  const direction = profile.goal === "maintain" ? "maintenance" : `${profile.goal === "lose" ? "a deficit" : "a surplus"} of about ${Math.abs(estimate.dailyAdjustment)} kcal/day`;
  document.getElementById("estimateExplanation").textContent = `Estimated starting target using Mifflin–St Jeor: BMR ${estimate.bmr.toLocaleString()} kcal, estimated maintenance about ${estimate.tdee.toLocaleString()} kcal/day, adjusted to ${direction}. Protein uses ${profile.goal === "maintain" ? "1.4" : "1.6"} g/kg/day.`;
  document.getElementById("onboardingEstimate").hidden = false;
  document.getElementById("saveOnboardingBtn").disabled = false;
  return { profile, estimate };
}

function openOnboarding() {
  populateProfileForm();
  document.body.classList.add("onboarding-active");
  document.getElementById("closeOnboardingBtn").hidden = !state.onboardingComplete;
  const dialog = document.getElementById("onboardingDialog");
  if (!dialog.open) dialog.showModal();
}

function closeOnboarding() {
  document.body.classList.remove("onboarding-active");
  const dialog = document.getElementById("onboardingDialog");
  if (dialog.open) dialog.close();
}

function loadExplicitDemoData() {
  const demo = structuredClone(demoState);
  demo.onboardingComplete = true;
  demo.profile = null;
  demo.goals.source = "demo";
  state = migrateState(demo);
  saveState();
  closeOnboarding();
  renderAll();
  showToast("Demo kitchen loaded with fictional example targets: 2,000 kcal and 120 g protein.");
}

function normaliseKey(name) {
  return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function findInventory(key) {
  return state.inventory.find((item) => item.key === key);
}

function normaliseBarcode(value) {
  return String(value || "").replace(/[^0-9A-Za-z]/g, "").trim();
}

function productKey(barcode, brand, name) {
  const cleanBarcode = normaliseBarcode(barcode);
  if (cleanBarcode) return `product-${cleanBarcode}`;
  return `product-${normaliseKey(`${brand || "brand"}-${name || "product"}`)}`;
}

function productTemplateFromInventory(item) {
  if (!item?.product) return null;
  return {
    productId: item.product.productId || productKey(item.product.barcode, item.product.brand, item.name),
    barcode: normaliseBarcode(item.product.barcode || ""),
    brand: item.product.brand || "",
    name: item.name,
    packSize: Number(item.product.packSize) || 1,
    unitsPerPack: Math.max(1, Number(item.product.unitsPerPack) || 1),
    packUnit: item.product.packUnit || (item.unit === "pack" ? "g" : item.unit),
    trackingMode: item.product.trackingMode || (item.unit === "pack" ? "packs" : "contents"),
    location: item.location || "cupboard",
    servingSize: Number(item.product.servingSize) || null,
    labelBasis: item.product.labelBasis || "per100",
    labelNutrition: structuredClone(item.product.labelNutrition || {}),
    nutrition: item.nutrition ? structuredClone(item.nutrition) : null,
    updatedAt: new Date().toISOString(),
  };
}

function findProductInventoryByBarcode(barcode) {
  const clean = normaliseBarcode(barcode);
  if (!clean) return null;
  return state.inventory.find((item) => item.kind === "product" && normaliseBarcode(item.product?.barcode) === clean) || null;
}

function findSavedProduct(barcode) {
  const clean = normaliseBarcode(barcode);
  if (!clean) return null;
  return state.productLibrary.find((product) => normaliseBarcode(product.barcode) === clean) || null;
}

async function lookupProductByBarcode(barcode) {
  const local = findSavedProduct(barcode);
  if (local) return { source: "saved", product: local };
  const clean = normaliseBarcode(barcode);
  if (!clean) return null;
  try {
    const fields = "code,product_name,brands,quantity,product_quantity,product_quantity_unit,serving_quantity,nutriments";
    const response = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(clean)}?fields=${fields}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    const data = await response.json();
    if (Number(data.status) !== 1 || !data.product) return null;
    const p = data.product;
    const nutriments = p.nutriments || {};
    const valueOrBlank = (value) => value !== null && value !== undefined && value !== "" && Number.isFinite(Number(value)) ? Math.round(Number(value) * 10) / 10 : "";
    const amount = Number(p.product_quantity);
    const amountUnit = String(p.product_quantity_unit || "").toLowerCase();
    const supportedUnit = ["g", "ml"].includes(amountUnit) ? amountUnit : "g";
    const multipackMatch = String(p.quantity || "").match(/(\d+)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*(ml|cl|l|g|kg)\b/i);
    const multipackUnits = multipackMatch ? Number(multipackMatch[1]) : 1;
    const rawUnitSize = multipackMatch ? Number(multipackMatch[2].replace(",", ".")) : null;
    const unitCode = multipackMatch?.[3]?.toLowerCase();
    const sizeMultiplier = unitCode === "l" || unitCode === "kg" ? 1000 : unitCode === "cl" ? 10 : 1;
    const parsedUnitSize = rawUnitSize ? rawUnitSize * sizeMultiplier : null;
    const parsedUnit = unitCode === "l" || unitCode === "cl" || unitCode === "ml" ? "ml" : unitCode === "kg" || unitCode === "g" ? "g" : null;
    return {
      source: "open-food-facts",
      product: {
        productId: productKey(clean, p.brands || "", p.product_name || ""),
        barcode: clean,
        brand: String(p.brands || "").split(",")[0].trim(),
        name: String(p.product_name || "").trim(),
        packSize: parsedUnitSize || (Number.isFinite(amount) && amount > 0 ? amount : 1),
        unitsPerPack: parsedUnitSize ? multipackUnits : 1,
        packUnit: parsedUnit || (Number.isFinite(amount) && amount > 0 ? supportedUnit : "g"),
        trackingMode: "contents",
        location: guessLocation(p.product_name || ""),
        servingSize: Number(p.serving_quantity) || null,
        labelBasis: "per100",
        labelNutrition: {
          calories: valueOrBlank(nutriments["energy-kcal_100g"]),
          protein: valueOrBlank(nutriments.proteins_100g),
          carbs: valueOrBlank(nutriments.carbohydrates_100g),
          fat: valueOrBlank(nutriments.fat_100g),
          fibre: valueOrBlank(nutriments.fiber_100g),
        },
        externalSource: "Open Food Facts",
      },
    };
  } catch {
    return null;
  }
}

function stapleAvailability(recipe) {
  return (recipe.staples || []).map((req) => {
    const item = findInventory(req.key);
    return { ...req, item, inStock: Boolean(item && item.qty > 0) };
  });
}

function daysUntil(dateString) {
  if (!dateString) return null;
  const start = new Date(`${todayISO()}T00:00:00`);
  const end = new Date(`${dateString}T00:00:00`);
  return Math.ceil((end - start) / 86400000);
}

function itemStatus(item) {
  const days = daysUntil(item.expiry);
  if (item.staple) return item.qty > 0 ? { label: "In stock", cls: "good" } : { label: "Out", cls: "danger" };
  if (item.qty <= 0) return { label: "Out", cls: "danger" };
  if (item.freshness === "today") return { label: "Use today", cls: "warn" };
  if (item.freshness === "soon") return { label: "Use soon", cls: "warn" };
  if (item.freshness === "fresh") return { label: "Fresh", cls: "good" };
  if (days !== null && days < 0) return { label: "Check date", cls: "danger" };
  if (days !== null && days <= 2) return { label: "Use soon", cls: "warn" };
  if (item.lowThreshold && item.qty <= item.lowThreshold) return { label: "Low", cls: "warn" };
  return { label: item.approx ? "Approx." : "OK", cls: "good" };
}

function availabilityForIngredients(ingredients) {
  let haveCount = 0;
  let expiringBoost = 0;
  const details = ingredients.map((req) => {
    const item = findInventory(req.key);
    const enough = Boolean(item && item.unit === req.unit && item.qty >= req.qty);
    if (enough) haveCount += 1;
    if (item && enough) {
      const status = itemStatus(item).label;
      if (status === "Use today") expiringBoost += 2;
      else if (status === "Use soon") expiringBoost += 1;
    }
    return { ...req, item, enough, missingQty: item && item.unit === req.unit ? Math.max(0, req.qty - item.qty) : req.qty };
  });
  const percent = ingredients.length ? Math.round((haveCount / ingredients.length) * 100) : 100;
  return { percent, complete: haveCount === ingredients.length, details, expiringBoost };
}

function availabilityFor(recipe) {
  return availabilityForIngredients(recipe.ingredients);
}

function substitutionCandidatesFor(req) {
  return (substitutions[req.key] || []).map((candidate) => {
    const qty = typeof candidate.qty === "function" ? candidate.qty(req) : candidate.qty;
    const item = findInventory(candidate.key);
    const enough = Boolean(item && item.unit === candidate.unit && item.qty >= qty);
    return { ...candidate, qty, item, enough, original: req };
  }).filter((candidate) => candidate.enough);
}


function microwaveSecondsAtWatts(secondsAt800) {
  const watts = Number(state.preferences?.microwaveWatts) || 800;
  return Math.max(30, Math.round((secondsAt800 * 800 / watts) / 5) * 5);
}

function formatDuration(seconds) {
  const total = Math.max(0, Math.round(seconds));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  if (!mins) return `${secs} sec`;
  if (!secs) return `${mins} min`;
  return `${mins} min ${String(secs).padStart(2, "0")} sec`;
}

function ingredientByOriginalOrKey(ingredients, key) {
  return ingredients.find((x) => x.originalKey === key) || ingredients.find((x) => x.key === key);
}

function microwaveRiceStep(ing) {
  if (!ing) return null;
  if (ing.key === "rice") {
    const water = Math.max(50, Math.round(Number(ing.qty) * 2));
    const cook = formatDuration(microwaveSecondsAtWatts(600));
    return `Rice: rinse ${formatQty(ing.qty)} g dry rice, add ${water} ml water in a large microwave-safe bowl, cover loosely, microwave ${cook}, then rest covered for 5 min and fluff.`;
  }
  if (ing.key === "spaghetti") {
    return `Pasta: boil ${formatQty(ing.qty)} g dry spaghetti for about 9–11 min, or follow the packet time; drain.`;
  }
  if (ing.key === "wholemeal-bread") {
    return `Bread: toast ${formatQty(ing.qty)} slice${Number(ing.qty) === 1 ? "" : "s"} for about 2–3 min, or to your preferred browning.`;
  }
  return `Cook ${formatQty(ing.qty)} ${ing.unit} ${ing.name} according to the pack.`;
}

function microwaveSpinachStep(ing) {
  if (!ing) return null;
  const qty = Number(ing.qty) || 100;
  const seconds800 = Math.max(150, 210 * (qty / 100));
  const waterMl = Math.max(10, Math.round(qty / 100) * 15);
  const cook = formatDuration(microwaveSecondsAtWatts(seconds800));
  return `Spinach: put ${formatQty(qty)} g frozen spinach in a covered microwave-safe bowl with about ${waterMl} ml water; microwave ${cook}, stir once halfway, then stand 1 min.`;
}

function microwaveVegStep(ing) {
  if (!ing) return null;
  const qty = Number(ing.qty) || 150;
  const seconds800 = Math.max(150, 240 * (qty / 150));
  const waterMl = Math.max(15, Math.round(qty / 75) * 15);
  const cook = formatDuration(microwaveSecondsAtWatts(seconds800));
  return `Vegetables: put ${formatQty(qty)} g frozen mixed vegetables in a covered microwave-safe bowl with about ${waterMl} ml water; microwave ${cook}, stir halfway, then stand 1 min.`;
}

function buildGuidedSteps(recipe, ingredients, fallbackSteps) {
  const watts = Number(state.preferences?.microwaveWatts) || 800;
  const byKey = (key) => ingredients.find((x) => x.key === key);
  const carb = ingredientByOriginalOrKey(ingredients, "rice") || ingredientByOriginalOrKey(ingredients, "spaghetti");
  const chicken = byKey("chicken-breast");
  const turkey = byKey("turkey-breast");
  const spinach = byKey("frozen-spinach");
  const veg = byKey("frozen-mixed-veg");
  const oats = byKey("oats");
  const milk = byKey("milk");
  const fruit = byKey("frozen-fruit");
  const eggs = byKey("eggs");
  const bread = byKey("wholemeal-bread");
  const mince = byKey("beef-mince-5");
  const passata = byKey("passata");
  const onion = byKey("onion");

  switch (recipe.id) {
    case "chicken-spinach-rice": {
      const steps = [];
      if (carb) steps.push(microwaveRiceStep(carb));
      if (chicken) steps.push(`Chicken: coat ${formatQty(chicken.qty)} g with the measured seasoning. Air-fry at 180°C for 15–18 min, turning at about 8 min; the centre should reach 75°C.`);
      if (spinach) steps.push(microwaveSpinachStep(spinach));
      if (veg) steps.push(microwaveVegStep(veg));
      steps.push("Combine everything in a bowl and serve.");
      return steps.filter(Boolean);
    }
    case "turkey-rice-veg": {
      const steps = [];
      if (carb) steps.push(microwaveRiceStep(carb));
      if (turkey) steps.push(`Turkey: coat ${formatQty(turkey.qty)} g with the measured seasoning. Air-fry at 180°C for 15–18 min, turning at about 8 min; cook fully through.`);
      if (veg) steps.push(microwaveVegStep(veg));
      steps.push("Serve the turkey with the rice and vegetables.");
      return steps.filter(Boolean);
    }
    case "warm-yoghurt-oats-fruit": {
      const fruitQty = fruit ? formatQty(fruit.qty) : "100";
      const oatQty = oats ? formatQty(oats.qty) : "40";
      const milkQty = milk ? formatQty(milk.qty) : "100";
      const oatTime = formatDuration(microwaveSecondsAtWatts(120));
      return [
        `Fruit: thaw ${fruitQty} g overnight in the fridge, or microwave for 20–40 sec until just softened.`,
        `Oats: mix ${oatQty} g oats with ${milkQty} ml milk in a large bowl. Microwave ${oatTime}, stirring halfway; stand 1 min.`,
        "Stir in the yoghurt and thawed fruit, then serve.",
      ];
    }
    case "eggs-toast-banana": {
      const eggQty = eggs ? formatQty(eggs.qty) : "2";
      const breadQty = bread ? formatQty(bread.qty) : "1";
      const first = formatDuration(microwaveSecondsAtWatts(45));
      const second = formatDuration(microwaveSecondsAtWatts(35));
      return [
        `Eggs: beat ${eggQty} egg${Number(eggQty) === 1 ? "" : "s"} in a microwave-safe bowl, season, microwave ${first}, stir, then microwave another ${second} or until set.`,
        `Toast ${breadQty} slice${Number(breadQty) === 1 ? "" : "s"} for about 2–3 min, or to your preferred browning.`,
        "Serve with the banana; add the cheese slice only if wanted.",
      ];
    }
    case "spinach-bolognese": {
      const pasta = ingredientByOriginalOrKey(ingredients, "spaghetti");
      const steps = [];
      if (pasta) steps.push(microwaveRiceStep(pasta));
      if (mince) steps.push(`Sauce: brown ${formatQty(mince.qty)} g mince on the hob for 5–7 min, breaking it up as it cooks.`);
      const extras = [];
      if (onion) extras.push(`${formatQty(onion.qty)} onion`);
      if (passata) extras.push(`${formatQty(passata.qty)} g passata`);
      if (spinach) extras.push(`${formatQty(spinach.qty)} g spinach`);
      steps.push(`Add ${extras.join(", ")} and the measured seasoning. Simmer 8–10 min, stirring occasionally, until the meat is fully cooked and the sauce is hot.`);
      steps.push("Mix the sauce with the cooked pasta/rice and serve.");
      return steps.filter(Boolean);
    }
    case "cottage-toast-salad":
      return [
        `Toast ${bread ? formatQty(bread.qty) : "2"} slice${bread && Number(bread.qty) === 1 ? "" : "s"} for about 2–3 min.`,
        "Put the salad leaves, onion and cottage cheese in a bowl.",
        "Add the measured seasoning and balsamic, toss for 20–30 sec, and serve with the toast.",
      ];
    case "thawed-fruit-yoghurt-shake":
      return [
        `Thaw ${fruit ? formatQty(fruit.qty) : "100"} g fruit overnight in the fridge, or microwave for 20–40 sec until softened.`,
        "Blend the fruit, yoghurt and milk for 30–45 sec until smooth.",
      ];
    case "smart-goal-bowl":
    case "smart-quick-plate":
    case "smart-breakfast-fit":
      return fallbackSteps;
    default:
      return fallbackSteps;
  }
}

function resolveMeal(recipe, selections = {}, amounts = {}, servings = 1) {
  const scale = Math.max(0.25, Number(servings) || 1);
  let calories = recipe.calories * scale;
  let protein = recipe.protein * scale;
  const substitutionNotes = [];
  const steps = [...recipe.steps];
  const resolvedIngredients = recipe.ingredients.map((req) => {
    const scaledReq = { ...req, qty: Number(req.qty) * scale };
    const selectedKey = selections[req.key];
    let resolved;
    let baseQty = scaledReq.qty;
    if (!selectedKey) {
      resolved = { ...scaledReq, originalKey: req.key, originalName: req.name, substituted: false };
    } else {
      const candidate = substitutionCandidatesFor(scaledReq).find((x) => x.key === selectedKey);
      if (!candidate) {
        resolved = { ...scaledReq, originalKey: req.key, originalName: req.name, substituted: false };
      } else {
        calories += Number(candidate.caloriesDelta || 0);
        protein += Number(candidate.proteinDelta || 0);
        baseQty = candidate.qty;
        const instruction = candidate.instruction ? candidate.instruction(candidate.qty) : `Use ${candidate.name} instead of ${req.name}.`;
        substitutionNotes.push(`${candidate.name} instead of ${req.name}: ${instruction}`);
        if (candidate.stepMatch) {
          for (let i = 0; i < steps.length; i += 1) {
            candidate.stepMatch.lastIndex = 0;
            if (candidate.stepMatch.test(steps[i])) {
              steps[i] = instruction;
              break;
            }
          }
        }
        resolved = {
          key: candidate.key,
          name: candidate.name,
          qty: candidate.qty,
          unit: candidate.unit,
          originalKey: req.key,
          originalName: req.name,
          substituted: true,
        };
      }
    }

    const customQty = Number(amounts[req.key]);
    const finalQty = Number.isFinite(customQty) && customQty > 0 ? customQty : baseQty;
    const deltaQty = finalQty - baseQty;
    if (deltaQty) {
      const delta = nutritionDelta(resolved.key, resolved.unit, deltaQty);
      calories += delta.calories;
      protein += delta.protein;
    }
    return { ...resolved, qty: finalQty, suggestedQty: baseQty };
  });

  // Keep any explicit amount references in the written steps aligned with the editable quantities.
  resolvedIngredients.forEach((ing) => {
    const original = recipe.ingredients.find((x) => x.key === ing.originalKey);
    if (!original || original.unit !== ing.unit || Number(original.qty) === ing.qty) return;
    const escaped = String(original.qty).replace('.', '\\.');
    const unitPattern = ing.unit === 'g' || ing.unit === 'ml' ? `\\s*${ing.unit}` : '';
    const re = new RegExp(`${escaped}${unitPattern}`, 'g');
    for (let i = 0; i < steps.length; i += 1) {
      steps[i] = steps[i].replace(re, `${formatQty(ing.qty)}${ing.unit === 'g' || ing.unit === 'ml' ? ` ${ing.unit}` : ''}`);
    }
  });

  const guidedSteps = buildGuidedSteps(recipe, resolvedIngredients, steps);

  return {
    recipe,
    ingredients: resolvedIngredients,
    calories: Math.max(0, Math.round(calories)),
    protein: Math.max(0, Math.round(protein * 10) / 10),
    substitutionNotes,
    steps: guidedSteps,
    selections: { ...selections },
    amounts: { ...amounts },
    servings: scale,
  };
}


function durationTextToSeconds(text) {
  if (!text) return 0;
  const minSec = String(text).match(/(\d+)\s*min(?:\s*(\d+)\s*sec)?/i);
  if (minSec) return Number(minSec[1]) * 60 + Number(minSec[2] || 0);
  const sec = String(text).match(/(\d+)\s*sec/i);
  return sec ? Number(sec[1]) : 0;
}

function timerMetaForCookingStep(text) {
  const t = String(text || "");
  const lower = t.toLowerCase();
  let seconds = 0;
  let hint = "";

  const rangeMin = t.match(/(\d+)\s*[–-]\s*(\d+)\s*min/i);
  const rangeSec = t.match(/(\d+)\s*[–-]\s*(\d+)\s*sec/i);
  if (rangeMin) seconds = Number(rangeMin[1]) * 60;
  else if (rangeSec) seconds = Math.round((Number(rangeSec[1]) + Number(rangeSec[2])) / 2);
  else seconds = durationTextToSeconds(t);

  if (lower.includes("air-fry") && rangeMin) {
    hint = `Start with ${rangeMin[1]} min. Turn the food at the stated halfway point, then check doneness; add up to ${Number(rangeMin[2]) - Number(rangeMin[1])} more min if needed.`;
  } else if (lower.includes("rice:") && lower.includes("rest covered")) {
    hint = "When the microwave timer ends, leave the rice covered for 5 min before fluffing.";
  } else if ((lower.includes("spinach:") || lower.includes("vegetables:")) && lower.includes("stand 1 min")) {
    hint = "Stir at the stated halfway point. After heating, leave it to stand for 1 min.";
  } else if (lower.includes("oats:") && lower.includes("stand 1 min")) {
    hint = "Stir halfway. Let the oats stand for 1 min after the timer.";
  } else if (lower.includes("eggs:") && lower.includes("another")) {
    // The egg step has two short microwave bursts. Use the first burst as the guided timer.
    const first = t.match(/microwave\s+(\d+\s*min(?:\s*\d+\s*sec)?|\d+\s*sec)/i);
    if (first) seconds = durationTextToSeconds(first[1]);
    hint = "When this timer ends, stir the eggs, then follow the second microwave time shown in the instruction.";
  } else if (lower.includes("pasta:") && rangeMin) {
    hint = `Check at ${rangeMin[1]} min and continue up to ${rangeMin[2]} min if needed, or follow the packet time.`;
  } else if (lower.includes("brown") && rangeMin) {
    hint = `Start with ${rangeMin[1]} min and continue up to ${rangeMin[2]} min until fully browned/cooked as instructed.`;
  } else if (lower.includes("simmer") && rangeMin) {
    hint = `Start with ${rangeMin[1]} min and continue up to ${rangeMin[2]} min if needed.`;
  } else if (lower.includes("toast") && rangeMin) {
    hint = "Check the toast at the end of the timer and continue only if you want it darker.";
  } else if (lower.includes("blend") && rangeSec) {
    hint = "Blend longer only if needed for a smoother texture.";
  }

  return { seconds, hint };
}

function cookingStepTitle(text, index) {
  const match = String(text || "").match(/^([^:]{2,30}):\s*/);
  if (match) return match[1];
  if (/combine|serve|mix.*serve|stir in/i.test(text)) return "Finish & serve";
  if (/toast/i.test(text)) return "Toast";
  if (/blend/i.test(text)) return "Blend";
  return `Step ${index + 1}`;
}

function parallelHintFor(recipeId, index) {
  const hints = {
    "smart-goal-bowl": [
      "While the carbohydrate cooks, season and prepare the protein.",
      "While the protein cooks, heat the vegetables. Any timer keeps running when you move on.",
      "Get the bowl and seasonings ready for assembly.",
      "Everything should now be ready to combine.",
    ],
    "smart-quick-plate": ["While the bread toasts, assemble the cottage cheese and salad.", "Mix the salad while the toast finishes."],
    "smart-breakfast-fit": ["While the fruit softens, measure the oats and yoghurt.", "Have the yoghurt ready while the oats cook.", "No more cooking needed."],
    "chicken-spinach-rice": [
      "While the rice microwaves, season the chicken and get the air fryer ready.",
      "While the chicken air-fries, you can microwave the spinach and vegetables. Any timer you start here keeps running when you move to the next step.",
      "The chicken/rice can keep progressing while you heat the spinach.",
      "The chicken/rice can keep progressing while you heat the vegetables.",
      "Everything should now be ready to assemble.",
    ],
    "turkey-rice-veg": [
      "While the rice microwaves, season the turkey and get the air fryer ready.",
      "While the turkey air-fries, microwave the vegetables. The turkey timer keeps running if you move on.",
      "The turkey/rice can keep progressing while the vegetables heat.",
      "Everything should now be ready to serve.",
    ],
    "spinach-bolognese": [
      "While the pasta cooks, start browning the mince in a separate pan.",
      "While the mince browns, keep an eye on the pasta and prepare the sauce ingredients.",
      "While the sauce simmers, drain the pasta when ready.",
      "Combine while everything is hot.",
    ],
    "warm-yoghurt-oats-fruit": [
      "While the fruit softens, measure the oats, milk and yoghurt.",
      "While the oats cook, have the yoghurt and fruit ready to stir in.",
      "No more cooking needed.",
    ],
    "eggs-toast-banana": [
      "You can put the bread in the toaster while the eggs cook.",
      "While the toast cooks, get the banana and optional cheese ready.",
      "No more cooking needed.",
    ],
    "cottage-toast-salad": [
      "While the bread toasts, assemble the salad and cottage cheese.",
      "The toast can finish while you build the salad.",
      "No more cooking needed.",
    ],
    "thawed-fruit-yoghurt-shake": [
      "While the fruit softens, measure the yoghurt and milk.",
      "Serve as soon as it is blended.",
    ],
  };
  return hints[recipeId]?.[index] || "";
}

function buildCookingPlan(resolved) {
  return resolved.steps.map((text, index) => {
    const timer = timerMetaForCookingStep(text);
    return {
      id: `${resolved.recipe.id}-${index}`,
      title: cookingStepTitle(text, index),
      text,
      timerSeconds: timer.seconds,
      timerHint: timer.hint,
      parallelHint: parallelHintFor(resolved.recipe.id, index),
    };
  });
}

function stopCookingTimerInterval() {
  if (cookingTimerInterval) clearInterval(cookingTimerInterval);
  cookingTimerInterval = null;
}

function cookingTimerRemaining(timer) {
  if (!timer) return 0;
  if (timer.status === "running") return Math.max(0, Math.ceil((timer.endsAt - Date.now()) / 1000));
  return Math.max(0, Number(timer.remaining) || 0);
}

function ensureCookingTimerInterval() {
  if (cookingTimerInterval) return;
  cookingTimerInterval = setInterval(() => {
    if (!cookingModeState || !document.getElementById("cookingDialog")?.open) {
      stopCookingTimerInterval();
      return;
    }
    const plan = buildCookingPlan(cookingModeState.resolved);
    const finished = [];
    Object.entries(cookingModeState.timers || {}).forEach(([idx, timer]) => {
      if (timer.status !== "running") return;
      const remaining = cookingTimerRemaining(timer);
      if (remaining <= 0) {
        timer.status = "done";
        timer.remaining = 0;
        finished.push(plan[Number(idx)]?.title || "Cooking");
      }
    });
    renderCookingMode();
    finished.forEach((title) => showToast(`${title} timer finished.`));
  }, 500);
}

function formatClock(seconds) {
  const total = Math.max(0, Math.ceil(Number(seconds) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function startCookingMode(recipeId) {
  refreshSmartRecipes();
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;
  const selections = activeMealContext?.recipeId === recipeId ? activeMealContext.selections : {};
  const amounts = activeMealContext?.recipeId === recipeId ? activeMealContext.amounts : {};
  const servings = activeMealContext?.recipeId === recipeId ? (activeMealContext.servings || 1) : 1;
  const resolved = resolveMeal(recipe, selections, amounts, servings);
  const availability = availabilityForIngredients(resolved.ingredients);
  if (!availability.complete) return showToast("Add the missing ingredients before starting cooking mode.");
  cookingModeState = {
    recipeId,
    resolved,
    index: 0,
    timers: {},
  };
  const mealDialog = document.getElementById("mealDialog");
  if (mealDialog.open) mealDialog.close();
  renderCookingMode();
  document.getElementById("cookingDialog").showModal();
}

function currentCookingStep() {
  if (!cookingModeState) return null;
  const plan = buildCookingPlan(cookingModeState.resolved);
  return { plan, step: plan[cookingModeState.index] || null };
}

function renderCookingActiveTimers(plan) {
  const wrap = document.getElementById("cookingActiveTimers");
  if (!wrap || !cookingModeState) return;
  const items = plan.map((step, index) => ({ step, index, timer: cookingModeState.timers[index] }))
    .filter(({ timer }) => timer && (timer.status === "running" || timer.status === "paused" || timer.status === "done"));
  if (!items.length) {
    wrap.hidden = true;
    wrap.innerHTML = "";
    return;
  }
  wrap.hidden = false;
  wrap.innerHTML = items.map(({ step, index, timer }) => {
    const remaining = cookingTimerRemaining(timer);
    const done = timer.status === "done";
    return `<button class="active-timer-chip ${done ? "done" : ""}" type="button" data-jump-cooking-step="${index}">${escapeHTML(step.title)} · ${done ? "DONE" : formatClock(remaining)}</button>`;
  }).join("");
}

function renderCookingMode() {
  if (!cookingModeState) return;
  const plan = buildCookingPlan(cookingModeState.resolved);
  const index = Math.min(cookingModeState.index, plan.length);
  const complete = index >= plan.length;
  const progress = plan.length ? Math.round((Math.min(index, plan.length) / plan.length) * 100) : 100;
  document.getElementById("cookingTitle").textContent = cookingModeState.resolved.recipe.name;
  document.getElementById("cookingProgressBar").style.width = `${progress}%`;
  document.getElementById("cookingStepLabel").textContent = complete ? "Cooking complete" : `Step ${index + 1} of ${plan.length}`;
  document.getElementById("cookingStepCount").textContent = `${progress}% complete`;
  renderCookingActiveTimers(plan);

  const parallel = document.getElementById("cookingParallelNote");
  const timerPanel = document.getElementById("cookingTimerPanel");
  const prevBtn = document.getElementById("cookingPrevBtn");
  const nextBtn = document.getElementById("cookingNextBtn");
  const stepCard = document.querySelector(".cooking-step-card");

  if (complete) {
    parallel.hidden = true;
    timerPanel.hidden = true;
    document.getElementById("cookingStepEyebrow").textContent = "READY";
    document.getElementById("cookingStepTitle").textContent = "Meal ready ✓";
    document.getElementById("cookingStepText").textContent = "Check everything is safely cooked, then finish and log the meal. The exact ingredient amounts you selected will be deducted from your kitchen.";
    prevBtn.disabled = plan.length === 0;
    nextBtn.textContent = "Finish & log meal ✓";
    return;
  }

  const step = plan[index];
  document.getElementById("cookingStepEyebrow").textContent = `STEP ${index + 1}`;
  document.getElementById("cookingStepTitle").textContent = step.title;
  document.getElementById("cookingStepText").textContent = step.text;
  parallel.hidden = !step.parallelHint;
  parallel.innerHTML = step.parallelHint ? `<strong>While this runs:</strong> ${escapeHTML(step.parallelHint)}` : "";

  const timer = cookingModeState.timers[index];
  timerPanel.hidden = !step.timerSeconds;
  if (step.timerSeconds) {
    const remaining = timer ? cookingTimerRemaining(timer) : step.timerSeconds;
    const display = document.getElementById("cookingTimerDisplay");
    display.textContent = formatClock(remaining);
    display.classList.toggle("done", timer?.status === "done");
    document.getElementById("cookingTimerHint").textContent = step.timerHint || `Suggested timer: ${formatDuration(step.timerSeconds)}.`;
    document.getElementById("cookingTimerStart").textContent = timer?.status === "paused" ? "Resume timer" : (timer?.status === "done" ? "Start again" : "Start timer");
    document.getElementById("cookingTimerPause").disabled = timer?.status !== "running";
  }
  prevBtn.disabled = index === 0;
  nextBtn.textContent = index === plan.length - 1 ? "Done — finish" : "Done — next step";
}

function startCurrentCookingTimer() {
  const current = currentCookingStep();
  if (!current?.step?.timerSeconds || !cookingModeState) return;
  const index = cookingModeState.index;
  let timer = cookingModeState.timers[index];
  if (!timer || timer.status === "done") timer = { remaining: current.step.timerSeconds, status: "paused" };
  const remaining = cookingTimerRemaining(timer) || current.step.timerSeconds;
  timer.remaining = remaining;
  timer.endsAt = Date.now() + remaining * 1000;
  timer.status = "running";
  cookingModeState.timers[index] = timer;
  ensureCookingTimerInterval();
  renderCookingMode();
}

function pauseCurrentCookingTimer() {
  if (!cookingModeState) return;
  const timer = cookingModeState.timers[cookingModeState.index];
  if (!timer || timer.status !== "running") return;
  timer.remaining = cookingTimerRemaining(timer);
  timer.status = "paused";
  renderCookingMode();
}

function resetCurrentCookingTimer() {
  const current = currentCookingStep();
  if (!current?.step?.timerSeconds || !cookingModeState) return;
  cookingModeState.timers[cookingModeState.index] = { remaining: current.step.timerSeconds, status: "paused" };
  renderCookingMode();
}

function closeCookingMode(returnToMeal = true) {
  stopCookingTimerInterval();
  const dialog = document.getElementById("cookingDialog");
  if (dialog.open) dialog.close();
  if (returnToMeal && activeMealContext) {
    renderActiveMealDialog();
    document.getElementById("mealDialog").showModal();
  }
  cookingModeState = null;
}


const smartRecipeIds = new Set(["smart-goal-bowl", "smart-quick-plate", "smart-breakfast-fit", "smart-flexible-pasta"]);
let smartRecommendationCache = [];

function recipeMinutes(recipe) {
  const values = String(recipe?.time || "").match(/\d+/g);
  return values?.length ? Math.max(...values.map(Number)) : 999;
}

function automaticMealType() {
  const hour = new Date().getHours();
  if (hour < 11) return "breakfast";
  if (hour < 15) return "lunch";
  if (hour < 21) return "dinner";
  return "snack";
}

function smartPlannerOptions() {
  const p = state.preferences || {};
  const mealValue = document.getElementById("smartMealType")?.value || p.smartMealType || "auto";
  return {
    mealType: mealValue,
    resolvedMealType: mealValue === "auto" ? automaticMealType() : mealValue,
    timeLimit: Number(document.getElementById("smartTimeLimit")?.value ?? p.smartTimeLimit ?? 20),
    appetite: document.getElementById("smartAppetite")?.value || p.smartAppetite || "normal",
    priority: document.getElementById("smartPriority")?.value || p.smartPriority || "balanced",
    onlyAvailable: document.getElementById("smartOnlyAvailable")?.checked ?? p.smartOnlyAvailable ?? true,
  };
}

function capToStock(key, desired, unit, minimum = 0) {
  const item = findInventory(key);
  if (!item || item.unit !== unit || Number(item.qty) <= 0) return 0;
  const capped = Math.min(Number(item.qty), desired);
  return capped >= minimum ? capped : 0;
}

function inventoryChoice(keys, unit, minimum = 0) {
  const priority = (item) => {
    const label = itemStatus(item).label;
    if (label === "Use today") return 3;
    if (label === "Use soon") return 2;
    return 0;
  };
  const candidates = keys.map((key, order) => ({ item: findInventory(key), order }))
    .filter(({ item }) => item && item.unit === unit && Number(item.qty) >= minimum)
    .sort((a, b) => priority(b.item) - priority(a.item) || a.order - b.order);
  return candidates[0]?.item || null;
}

function recipeNutritionFromIngredients(ingredients) {
  return ingredients.reduce((acc, ing) => {
    const n = nutritionForAmount(ing.key, ing.unit, ing.qty);
    acc.calories += n.calories;
    acc.protein += n.protein;
    return acc;
  }, { calories: 0, protein: 0 });
}

function flavourStaples(profile = "warm") {
  if (profile === "fresh") return [
    { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
    { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
    { key: "balsamic", name: "Balsamic / Modena vinaigrette", amount: "15 ml" },
    { key: "dill", name: "Dill", amount: "1/4 tsp" },
  ];
  return [
    { key: "salt", name: "Salt", amount: "1/8 tsp (optional)" },
    { key: "black-pepper", name: "Black pepper", amount: "1/4 tsp" },
    { key: "paprika", name: "Paprika", amount: "1 tsp" },
    { key: "garlic", name: "Garlic / garlic granules", amount: "1/2 tsp" },
    { key: "chilli", name: "Chilli flakes / chilli powder", amount: "1/4 tsp (optional)" },
  ];
}

function buildSmartGoalBowl(options) {
  const proteinItem = inventoryChoice(["chicken-breast", "turkey-breast", "beef-mince-5"], "g", 100);
  const carbItem = inventoryChoice(["rice", "spaghetti"], "g", 40) || inventoryChoice(["wholemeal-bread"], "slice", 1);
  const vegItem = inventoryChoice(["frozen-mixed-veg", "frozen-spinach"], "g", 75);
  if (!proteinItem || !carbItem || !vegItem) return null;

  const amounts = {
    light: { protein: 140, carbG: 50, bread: 1, veg: 150 },
    normal: { protein: 180, carbG: 70, bread: 2, veg: 180 },
    hungry: { protein: 220, carbG: 90, bread: 3, veg: 220 },
  }[options.appetite] || { protein: 180, carbG: 70, bread: 2, veg: 180 };
  let proteinQty = capToStock(proteinItem.key, amounts.protein, "g", 100);
  let carbQty = carbItem.unit === "g" ? capToStock(carbItem.key, amounts.carbG, "g", 40) : capToStock(carbItem.key, amounts.bread, "slice", 1);
  let vegQty = capToStock(vegItem.key, amounts.veg, "g", 75);
  if (!proteinQty || !carbQty || !vegQty) return null;

  const targetCalories = smartCalorieTarget(options);
  const currentNutrition = () => recipeNutritionFromIngredients([
    { key: proteinItem.key, name: proteinItem.name, qty: proteinQty, unit: "g" },
    { key: carbItem.key, name: carbItem.name, qty: carbQty, unit: carbItem.unit },
    { key: vegItem.key, name: vegItem.name, qty: vegQty, unit: "g" },
  ]);
  let guard = 0;
  while (currentNutrition().calories > targetCalories + 50 && guard < 30) {
    guard += 1;
    if (carbItem.unit === "g" && carbQty > 40) carbQty = Math.max(40, carbQty - 10);
    else if (carbItem.unit === "slice" && carbQty > 1) carbQty -= 1;
    else if (proteinQty > 120) proteinQty = Math.max(120, proteinQty - 10);
    else if (vegQty > 100) vegQty = Math.max(100, vegQty - 20);
    else break;
  }

  const proteinName = proteinItem.key === "chicken-breast" ? "Chicken" : proteinItem.key === "turkey-breast" ? "Turkey" : "Lean beef";
  const carbName = carbItem.key === "rice" ? "rice" : carbItem.key === "spaghetti" ? "pasta" : "toast";
  const ingredients = [
    { key: proteinItem.key, name: proteinItem.name, qty: proteinQty, unit: "g" },
    { key: carbItem.key, name: carbItem.name, qty: carbQty, unit: carbItem.unit },
    { key: vegItem.key, name: vegItem.name, qty: vegQty, unit: "g" },
  ];
  const n = recipeNutritionFromIngredients(ingredients);
  const meatMethod = proteinItem.key === "beef-mince-5" ? "Hob — exception" : "Air fryer";
  const carbMethod = carbItem.key === "spaghetti" ? "Hob — exception" : carbItem.key === "wholemeal-bread" ? "Toaster" : "Microwave";
  const steps = [];
  if (carbItem.key === "rice") steps.push(`Rice: rinse ${formatQty(carbQty)} g dry rice, add ${Math.round(carbQty * 2)} ml water in a large microwave-safe bowl, cover loosely, microwave ${formatDuration(microwaveSecondsAtWatts(600))}, then rest covered for 5 min.`);
  else if (carbItem.key === "spaghetti") steps.push(`Pasta: cook ${formatQty(carbQty)} g dry spaghetti for about 9–11 min, or follow the packet time; drain.`);
  else steps.push(`Toast ${formatQty(carbQty)} slice${Number(carbQty) === 1 ? "" : "s"} for about 2–3 min.`);
  if (proteinItem.key === "beef-mince-5") steps.push(`Beef: season ${formatQty(proteinQty)} g mince and cook on the hob for about 7–9 min, breaking it up, until fully cooked.`);
  else steps.push(`${proteinName}: coat ${formatQty(proteinQty)} g with the measured seasoning and air-fry at 180°C for 15–18 min, turning halfway; cook fully through.`);
  if (vegItem.key === "frozen-spinach") steps.push(`Spinach: microwave ${formatQty(vegQty)} g in a covered bowl with about ${Math.max(15, Math.round(vegQty / 100) * 15)} ml water for about ${formatDuration(microwaveSecondsAtWatts(Math.max(150, 210 * (vegQty / 100))))}, stirring halfway.`);
  else steps.push(`Vegetables: microwave ${formatQty(vegQty)} g in a covered bowl with about ${Math.max(15, Math.round(vegQty / 75) * 15)} ml water for about ${formatDuration(microwaveSecondsAtWatts(Math.max(150, 240 * (vegQty / 150))))}, stirring halfway.`);
  steps.push("Combine everything and serve.");
  return {
    id: "smart-goal-bowl",
    source: "smart",
    name: `Smart ${proteinName.toLowerCase()}, ${carbName} & veg bowl`,
    type: ["lunch", "dinner"].includes(options.resolvedMealType) ? options.resolvedMealType : "dinner",
    calories: Math.round(n.calories), protein: Math.round(n.protein * 10) / 10,
    time: proteinItem.key === "beef-mince-5" || carbItem.key === "spaghetti" ? "25 min" : "20 min",
    methods: [...new Set([meatMethod, carbMethod, "Microwave"])], ingredients, staples: flavourStaples("warm"), steps,
  };
}

function buildSmartQuickPlate(options) {
  const cottage = findInventory("cottage-cheese");
  const bread = findInventory("wholemeal-bread");
  const lettuce = findInventory("lettuce");
  if (!cottage || cottage.unit !== "g" || cottage.qty < 120 || !lettuce || lettuce.unit !== "g" || lettuce.qty < 75) return null;
  const amounts = { light: [150, 1, 100], normal: [200, 2, 150], hungry: [250, 3, 180] }[options.appetite] || [200, 2, 150];
  const ingredients = [
    { key: "cottage-cheese", name: cottage.name, qty: capToStock("cottage-cheese", amounts[0], "g", 120), unit: "g" },
    { key: "lettuce", name: lettuce.name, qty: capToStock("lettuce", amounts[2], "g", 75), unit: "g" },
  ];
  if (bread && bread.unit === "slice" && bread.qty >= 1) ingredients.push({ key: "wholemeal-bread", name: bread.name, qty: capToStock("wholemeal-bread", amounts[1], "slice", 1), unit: "slice" });
  const onion = inventoryChoice(["red-onion", "onion"], "count", 0.25);
  if (onion) ingredients.push({ key: onion.key, name: onion.name, qty: Math.min(Number(onion.qty), 0.25), unit: "count" });
  const n = recipeNutritionFromIngredients(ingredients);
  return {
    id: "smart-quick-plate", source: "smart", name: "Smart cottage cheese salad plate",
    type: options.resolvedMealType === "snack" ? "snack" : "lunch",
    calories: Math.round(n.calories), protein: Math.round(n.protein * 10) / 10, time: "5 min", methods: ["No cook", "Toaster"],
    ingredients, staples: flavourStaples("fresh"),
    steps: ["Toast the bread if using it.", "Put the cottage cheese, salad leaves and onion in a bowl.", "Add the measured seasoning and balsamic, toss, and serve."],
  };
}

function buildSmartBreakfastFit(options) {
  const yoghurt = findInventory("greek-yoghurt");
  const oats = findInventory("oats");
  const fruit = findInventory("frozen-fruit");
  if (!yoghurt || yoghurt.unit !== "g" || yoghurt.qty < 120 || !oats || oats.unit !== "g" || oats.qty < 20) return null;
  const amounts = { light: [150, 25, 75], normal: [200, 40, 100], hungry: [250, 55, 125] }[options.appetite] || [200, 40, 100];
  const ingredients = [
    { key: "greek-yoghurt", name: yoghurt.name, qty: capToStock("greek-yoghurt", amounts[0], "g", 120), unit: "g" },
    { key: "oats", name: oats.name, qty: capToStock("oats", amounts[1], "g", 20), unit: "g" },
  ];
  if (fruit && fruit.unit === "g" && fruit.qty >= 50) ingredients.push({ key: "frozen-fruit", name: fruit.name, qty: capToStock("frozen-fruit", amounts[2], "g", 50), unit: "g" });
  else {
    const banana = findInventory("banana");
    if (banana && banana.unit === "count" && banana.qty >= 0.5) ingredients.push({ key: "banana", name: banana.name, qty: options.appetite === "light" ? 0.5 : 1, unit: "count" });
  }
  const milk = findInventory("milk");
  if (milk && milk.unit === "ml" && milk.qty >= 50) ingredients.push({ key: "milk", name: milk.name, qty: Math.min(Number(milk.qty), options.appetite === "hungry" ? 150 : 100), unit: "ml" });
  const n = recipeNutritionFromIngredients(ingredients);
  return {
    id: "smart-breakfast-fit", source: "smart", name: "Smart warm protein breakfast bowl", type: "breakfast",
    calories: Math.round(n.calories), protein: Math.round(n.protein * 10) / 10, time: "6 min", methods: ["Microwave"], ingredients, staples: [],
    steps: ["Thaw frozen fruit for 20–40 sec if using it.", `Microwave the oats with the milk (or a splash of water) for ${formatDuration(microwaveSecondsAtWatts(120))}, stirring halfway; stand 1 min.`, "Stir in the yoghurt and fruit/banana, then serve."],
  };
}

function buildFlexiblePantryPasta(options) {
  const available = state.inventory.filter((item) => !item.staple && Number(item.qty) > 0);
  const textOf = (item) => `${item.key} ${item.name}`.toLowerCase();
  const urgency = (item) => ["Use today", "Use soon"].includes(itemStatus(item).label) ? 1 : 0;
  const choose = (pattern, unit = "g", minimum = 1) => available
    .filter((item) => item.unit === unit && Number(item.qty) >= minimum && pattern.test(textOf(item)))
    .sort((a, b) => urgency(b) - urgency(a) || Number(b.qty) - Number(a.qty))[0] || null;
  const protein = choose(/turkey|chicken|beef|pork|salmon|tuna|tofu/, "g", 100);
  const pasta = choose(/pasta|spaghetti|penne|fusilli|macaroni|tagliatelle|linguine/, "g", 45);
  if (!protein || !pasta || !protein.nutrition || !pasta.nutrition) return null;
  const vegPatterns = [/spinach/, /tomato|passata/, /pepper|capsicum/, /broccoli/, /courgette|zucchini/, /mushroom/, /mixed.?veg/];
  const vegetables = [];
  vegPatterns.forEach((pattern) => {
    const match = choose(pattern, "g", 40);
    if (match && !vegetables.some((item) => item.id === match.id)) vegetables.push(match);
  });
  if (!vegetables.length) return null;

  const portions = { light: [130, 55, 120], normal: [170, 75, 180], hungry: [220, 95, 240] }[options.appetite] || [170, 75, 180];
  const proteinQty = Math.min(Number(protein.qty), portions[0]);
  const pastaQty = Math.min(Number(pasta.qty), portions[1]);
  let vegRemaining = portions[2];
  const vegIngredients = vegetables.slice(0, 3).map((item, index, list) => {
    const suggested = index === list.length - 1 ? vegRemaining : Math.max(40, Math.round(portions[2] / list.length / 10) * 10);
    const qty = Math.min(Number(item.qty), suggested);
    vegRemaining = Math.max(0, vegRemaining - qty);
    return { key: item.key, name: item.name, qty, unit: item.unit };
  }).filter((item) => item.qty >= 40);
  if (!vegIngredients.length) return null;
  const ingredients = [
    { key: protein.key, name: protein.name, qty: proteinQty, unit: protein.unit },
    { key: pasta.key, name: pasta.name, qty: pastaQty, unit: pasta.unit },
    ...vegIngredients,
  ];
  const n = recipeNutritionFromIngredients(ingredients);
  const proteinName = protein.name.replace(/breast|fillet|lean/gi, "").trim();
  const vegNames = vegIngredients.map((item) => item.name.replace(/frozen|fresh|chopped/gi, "").trim().toLowerCase());
  const poultry = /turkey|chicken/.test(textOf(protein));
  const fish = /salmon|tuna/.test(textOf(protein));
  const tomato = vegIngredients.find((item) => /tomato|passata/.test(`${item.key} ${item.name}`.toLowerCase()));
  const otherVeg = vegIngredients.filter((item) => item !== tomato);
  const steps = [
    `Cook ${formatQty(pastaQty)} g pasta according to the packet time (normally about 9–12 minutes), then drain.`,
    poultry
      ? `Cut ${formatQty(proteinQty)} g ${protein.name.toLowerCase()} into even pieces, coat with 1 tsp paprika, 1/2 tsp garlic and 1/4 tsp black pepper, then air-fry at 180°C for 12–15 minutes, turning halfway. Check it is fully cooked with no pink meat.`
      : fish
        ? `Season ${formatQty(proteinQty)} g ${protein.name.toLowerCase()} with 1/2 tsp garlic and 1/4 tsp black pepper; cook according to the packet, until piping hot and cooked through.`
        : `Cook ${formatQty(proteinQty)} g ${protein.name.toLowerCase()} on the hob for 7–9 minutes, stirring and breaking it up if needed, until fully cooked. Add 1 tsp paprika, 1/2 tsp garlic and 1/4 tsp black pepper.`,
  ];
  if (tomato) steps.push(`Add ${formatQty(tomato.qty)} g ${tomato.name.toLowerCase()} to a pan with ${otherVeg.map((item) => `${formatQty(item.qty)} g ${item.name.toLowerCase()}`).join(" and ") || "the cooked protein"}; cook for 5–7 minutes, stirring halfway, until piping hot.`);
  else steps.push(`Microwave ${otherVeg.map((item) => `${formatQty(item.qty)} g ${item.name.toLowerCase()}`).join(" and ")} with 30 ml water for about 4 minutes at ${state.preferences.microwaveWatts || 800} W, stirring halfway, until piping hot.`);
  steps.push("Combine the drained pasta, protein and vegetables. Rest for 1 minute, taste, and add only a small pinch of salt if needed.");
  return {
    id: "smart-flexible-pasta", source: "smart", name: `Smart ${proteinName.toLowerCase()}, ${vegNames.join(" & ")} pasta`,
    type: ["lunch", "dinner"].includes(options.resolvedMealType) ? options.resolvedMealType : "dinner",
    calories: Math.round(n.calories), protein: Math.round(n.protein * 10) / 10, time: "20 min",
    methods: poultry ? ["Air fryer", "Hob — exception"] : ["Hob — exception"], ingredients,
    staples: flavourStaples("warm"), steps,
  };
}

function buildFlexiblePantryCombinations(options) {
  const available = state.inventory.filter((item) => !item.staple && Number(item.qty) > 0 && item.nutrition);
  const textOf = (item) => `${item.key} ${item.name}`.toLowerCase();
  const urgency = (item) => ["Use today", "Use soon"].includes(itemStatus(item).label) ? 1 : 0;
  const candidates = (pattern, units) => available
    .filter((item) => units.includes(item.unit) && pattern.test(textOf(item)))
    .sort((a, b) => urgency(b) - urgency(a) || a.name.localeCompare(b.name));
  const proteins = candidates(/chicken|turkey|beef|pork|salmon|tuna|fish|tofu|egg|cottage.?cheese|lentil|bean|chickpea|yoghurt|yogurt/, ["g", "count", "slice"]);
  const carbs = candidates(/rice|pasta|spaghetti|penne|fusilli|macaroni|noodle|couscous|potato|bread|toast|wrap|tortilla/, ["g", "count", "slice"]);
  const vegetables = candidates(/spinach|tomato|passata|pepper|capsicum|broccoli|courgette|zucchini|mushroom|mixed.?veg|lettuce|salad|carrot|onion|sweetcorn|pea/, ["g", "count"]);
  if (!proteins.length || !carbs.length || !vegetables.length) return [];

  const appetite = { light: 0.78, normal: 1, hungry: 1.25 }[options.appetite] || 1;
  const quantity = (item, role) => {
    const text = textOf(item);
    let desired;
    if (item.unit === "slice") desired = role === "carb" ? 2 : 2;
    else if (item.unit === "count") desired = /egg/.test(text) ? 2 : role === "veg" ? 0.5 : 1;
    else if (role === "protein") desired = /lentil|bean|chickpea|cottage.?cheese|yoghurt|yogurt/.test(text) ? 180 : 160;
    else if (role === "carb") desired = /potato/.test(text) ? 250 : 70;
    else desired = /passata|tomato/.test(text) ? 120 : 150;
    desired *= appetite;
    if (["slice", "count"].includes(item.unit)) desired = Math.max(0.5, Math.round(desired * 2) / 2);
    else desired = Math.max(25, Math.round(desired / 5) * 5);
    return Math.min(Number(item.qty), desired);
  };

  const proteinStep = (item, qty) => {
    const text = textOf(item);
    if (/chicken|turkey/.test(text)) return `Season ${formatQty(qty)} g ${item.name.toLowerCase()} with 1 tsp paprika, 1/2 tsp garlic and 1/4 tsp black pepper. Air-fry at 180°C for 12–18 minutes, turning halfway, until fully cooked with no pink meat.`;
    if (/beef|pork/.test(text)) return `Cook ${formatQty(qty)} g ${item.name.toLowerCase()} on the hob for 7–10 minutes, stirring and breaking it up if needed, until fully cooked. Add 1 tsp paprika and 1/4 tsp black pepper.`;
    if (/salmon|fish/.test(text)) return `Season ${formatQty(qty)} g ${item.name.toLowerCase()} with 1/2 tsp garlic and 1/4 tsp black pepper. Cook according to the packet until opaque, piping hot and cooked through.`;
    if (/tuna|lentil|bean|chickpea/.test(text)) return `Drain ${formatQty(qty)} ${item.unit} ${item.name.toLowerCase()} if packed in liquid, rinse if appropriate, and heat for 2–3 minutes or use cold if the packet says it is ready to eat.`;
    if (/egg/.test(text)) return `Beat ${formatQty(qty)} egg${Number(qty) === 1 ? "" : "s"} with 1/8 tsp salt and 1/4 tsp black pepper. Cook on the hob over medium heat for 3–5 minutes, stirring, until set.`;
    return `Measure ${formatQty(qty)} ${item.unit} ${item.name.toLowerCase()} and keep chilled until serving.`;
  };
  const carbStep = (item, qty) => {
    const text = textOf(item);
    if (/rice|couscous/.test(text)) return `Cook ${formatQty(qty)} g ${item.name.toLowerCase()} according to the packet. For microwave rice, use a large covered bowl and rest for 2 minutes after cooking.`;
    if (/pasta|spaghetti|penne|fusilli|macaroni|noodle/.test(text)) return `Cook ${formatQty(qty)} g ${item.name.toLowerCase()} for the packet time, normally 9–12 minutes, then drain.`;
    if (/potato/.test(text)) return `Pierce or cut ${formatQty(qty)} g ${item.name.toLowerCase()} into even pieces. Microwave with 30 ml water for approximately 8–10 minutes at ${state.preferences.microwaveWatts || 800} W, turning or stirring halfway, until tender.`;
    if (/wrap|tortilla/.test(text)) return `Warm ${formatQty(qty)} ${item.unit} ${item.name.toLowerCase()} for about 20–30 seconds in the microwave, or follow the packet.`;
    return `Toast ${formatQty(qty)} slice${Number(qty) === 1 ? "" : "s"} of ${item.name.toLowerCase()} for approximately 2–3 minutes.`;
  };
  const vegStep = (item, qty) => {
    const text = textOf(item);
    if (/lettuce|salad|tomato|onion/.test(text) && !/frozen/.test(text)) return `Wash and prepare ${formatQty(qty)} ${item.unit} ${item.name.toLowerCase()}; keep it fresh for assembly.`;
    return `Microwave ${formatQty(qty)} ${item.unit} ${item.name.toLowerCase()} with 30 ml water for approximately 4 minutes at ${state.preferences.microwaveWatts || 800} W, stirring halfway, until piping hot.`;
  };

  const combinations = [];
  proteins.slice(0, 4).forEach((protein, proteinIndex) => {
    carbs.slice(0, 4).forEach((carb, carbIndex) => {
      if (protein.id === carb.id) return;
      const veg = vegetables[(proteinIndex + carbIndex + Number(state.preferences.smartVariation || 0)) % vegetables.length];
      if (!veg || [protein.id, carb.id].includes(veg.id)) return;
      const proteinQty = quantity(protein, "protein");
      const carbQty = quantity(carb, "carb");
      const vegQty = quantity(veg, "veg");
      if (!(proteinQty > 0 && carbQty > 0 && vegQty > 0)) return;
      const ingredients = [
        { key: protein.key, name: protein.name, qty: proteinQty, unit: protein.unit },
        { key: carb.key, name: carb.name, qty: carbQty, unit: carb.unit },
        { key: veg.key, name: veg.name, qty: vegQty, unit: veg.unit },
      ];
      const nutrition = recipeNutritionFromIngredients(ingredients);
      const carbText = textOf(carb);
      const style = /bread|toast|wrap|tortilla/.test(carbText) ? "quick plate" : /pasta|spaghetti|penne|fusilli|macaroni|noodle/.test(carbText) ? "pasta bowl" : "pantry bowl";
      const namePart = (item) => item.name.replace(/frozen|fresh|chopped|breast|fillet|lean/gi, "").trim().toLowerCase();
      combinations.push({
        id: `smart-combo-${protein.key}-${carb.key}-${veg.key}`,
        source: "smart",
        name: `${capitalise(namePart(protein))}, ${namePart(veg)} & ${namePart(carb)} ${style}`,
        type: ["lunch", "dinner"].includes(options.resolvedMealType) ? options.resolvedMealType : "lunch",
        calories: Math.round(nutrition.calories),
        protein: Math.round(nutrition.protein * 10) / 10,
        time: /bread|toast|wrap|tortilla/.test(carbText) ? "10 min" : "20 min",
        methods: /bread|toast/.test(carbText) ? ["Toaster", "Microwave"] : ["Microwave", "Hob — exception"],
        ingredients,
        staples: flavourStaples(/lettuce|salad/.test(textOf(veg)) ? "fresh" : "warm"),
        steps: [proteinStep(protein, proteinQty), carbStep(carb, carbQty), vegStep(veg, vegQty), "Combine the measured ingredients, rest for 1 minute if hot, taste, and add only a small pinch of salt if needed."],
      });
    });
  });
  return combinations.slice(0, 10);
}

function refreshSmartRecipes() {
  for (let i = recipes.length - 1; i >= 0; i -= 1) {
    if (recipes[i].source === "smart" || smartRecipeIds.has(recipes[i].id)) recipes.splice(i, 1);
  }
  const options = smartPlannerOptions();
  const generated = [
    ...buildFlexiblePantryCombinations(options),
    buildFlexiblePantryPasta(options),
    buildSmartGoalBowl(options),
    buildSmartQuickPlate(options),
    buildSmartBreakfastFit(options),
  ].filter(Boolean);
  recipes.push(...generated);
}

function smartCalorieTarget(options) {
  const base = { light: 340, normal: 500, hungry: 650 }[options.appetite] || 500;
  const remaining = remainingCalories();
  return remaining > 0 ? Math.min(base, Math.max(250, remaining)) : base;
}

function appetiteScale(options) {
  return { light: 0.75, normal: 1, hungry: 1.25 }[options.appetite] || 1;
}

function quantiseRecommendationQty(req, value, appetite) {
  let qty = Number(value);
  if (!Number.isFinite(qty) || qty <= 0) return req.qty;
  if (req.unit === "g" || req.unit === "ml") return Math.max(10, Math.round(qty / 5) * 5);
  if (req.unit === "slice") return Math.max(0.5, Math.round(qty * 2) / 2);
  if (req.unit === "count") {
    if (req.key === "eggs") {
      if (appetite === "light") return Math.max(1, Math.floor(qty));
      if (appetite === "hungry") return Math.max(1, Math.ceil(qty));
      return Math.max(1, Math.round(qty));
    }
    const step = ["banana", "red-onion", "onion"].includes(req.key) ? 0.25 : 0.5;
    return Math.max(step, Math.round(qty / step) * step);
  }
  return qty;
}

function appetiteAmountOverrides(recipe, options) {
  if (recipe.source === "smart") return {};
  const scale = appetiteScale(options);
  if (scale === 1) return {};
  const amounts = {};
  recipe.ingredients.forEach((req) => {
    amounts[req.key] = quantiseRecommendationQty(req, Number(req.qty) * scale, options.appetite);
  });
  return amounts;
}

function activeRecentHistory() {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 7);
  return state.history.filter((entry) => {
    const date = new Date(entry.date);
    return entry.status !== "undone" && !Number.isNaN(date.getTime()) && date >= cutoff;
  });
}

function repetitionPenalty(recipe, ingredients, urgencyBoost = 0) {
  const recent = activeRecentHistory();
  if (!recent.length) return 0;
  const keys = new Set((ingredients || []).map((x) => x.key));
  let penalty = 0;
  recent.forEach((entry) => {
    if (entry.recipeId === recipe.id || String(entry.name).toLowerCase() === String(recipe.name).toLowerCase()) penalty += 28;
    const used = entry.ingredientDetails || entry.perServingDeductions || [];
    if (used.length && keys.size) {
      const overlap = used.filter((x) => keys.has(x.key)).length;
      const ratio = overlap / Math.max(1, Math.min(used.length, keys.size));
      if (ratio >= 0.75) penalty += 10;
      else if (ratio >= 0.5) penalty += 5;
    }
  });
  return Math.max(0, penalty - urgencyBoost * 6);
}

function variationBonus(recipe) {
  const seed = `${recipe.id}:${Number(state.preferences.smartVariation) || 0}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  return Math.abs(hash % 15);
}

function appetiteFitBonus(calories, options) {
  const target = smartCalorieTarget(options);
  const difference = Math.abs(Number(calories) - target);
  const appetiteBand = {
    light: [250, 420],
    normal: [380, 570],
    hungry: [500, 750],
  }[options.appetite] || [350, 600];
  let bonus = Math.max(-15, 28 - difference / 10);
  if (Number(calories) >= appetiteBand[0] && Number(calories) <= appetiteBand[1]) bonus += 14;
  else bonus -= 12;
  return bonus;
}

function recommendationCandidate(recipe, options) {
  const amounts = appetiteAmountOverrides(recipe, options);
  const resolved = resolveMeal(recipe, {}, amounts);
  const availability = availabilityForIngredients(resolved.ingredients);
  const mins = recipeMinutes(recipe);
  const proteinNeed = Math.max(15, Math.min(50, remainingProtein() || 25));
  let score = availability.percent * 0.55;
  score += appetiteFitBonus(resolved.calories, options);
  score += Math.min(22, (Number(resolved.protein) / proteinNeed) * 17);
  score += availability.expiringBoost * 5;
  score += applianceScore(recipe) * 2;
  if (recipe.source === "smart") score += 5;
  if (options.resolvedMealType !== "all" && recipe.type === options.resolvedMealType) score += 15;
  else if (options.resolvedMealType !== "all") score -= 10;
  if (options.timeLimit > 0) score += mins <= options.timeLimit ? 9 : -25;
  if (remainingCalories() > 0 && resolved.calories > remainingCalories() + 100) score -= 30;
  if (options.priority === "protein") score += Number(resolved.protein) * 0.4;
  if (options.priority === "use-soon") score += availability.expiringBoost * 14;
  if (options.priority === "quick") score += Math.max(0, 24 - mins * 1.5);
  if (options.onlyAvailable && !availability.complete) score -= 120;
  score -= repetitionPenalty(recipe, resolved.ingredients, availability.expiringBoost);
  score += variationBonus(recipe);
  if ((state.preferences.smartRecentSuggestions || []).includes(recipe.id)) score -= 24;
  return { recipe, resolved, amounts, availability, score, mins };
}

function recipeFitScore(recipe, options = smartPlannerOptions()) {
  return recommendationCandidate(recipe, options).score;
}

function smartReasons(recipe, availability, options) {
  const reasons = [];
  if (recipe.source === "smart") reasons.push("Built from your kitchen");
  if (availability.complete) reasons.push("Everything available");
  if (availability.expiringBoost > 0) reasons.push("Uses food to use soon");
  const proteinNeed = Math.max(15, Math.min(40, remainingProtein() || 25));
  if (Number(recipe.protein) >= proteinNeed) reasons.push("Strong protein match");
  if (remainingCalories() > 0 && Number(recipe.calories) <= remainingCalories() + 50) reasons.push("Fits today's calories");
  if (recipeMinutes(recipe) <= 10) reasons.push("Very quick");
  else if (options.timeLimit && recipeMinutes(recipe) <= options.timeLimit) reasons.push(`Within ${options.timeLimit} min`);
  return reasons.slice(0, 4);
}

function smartRecommendationList() {
  refreshSmartRecipes();
  const options = smartPlannerOptions();
  const list = recipes
    .map((recipe) => recommendationCandidate(recipe, options))
    .filter((candidate) => {
      const { recipe, availability, mins } = candidate;
      if (options.resolvedMealType !== "all" && recipe.type !== options.resolvedMealType) return false;
      if (options.timeLimit > 0 && mins > options.timeLimit) return false;
      if (options.onlyAvailable && !availability.complete) return false;
      return true;
    })
    .sort((a, b) => b.score - a.score);
  const recentlyShown = new Set(state.preferences.smartRecentSuggestions || []);
  const freshIndex = list.findIndex((candidate) => !recentlyShown.has(candidate.recipe.id));
  if (freshIndex > 0) list.unshift(...list.splice(freshIndex, 1));
  smartRecommendationCache = list;
  return list;
}

function smartUseSoonItems() {
  return state.inventory.filter((item) => !item.staple && Number(item.qty) > 0 && ["Use soon", "Use today"].includes(itemStatus(item).label));
}

function mealProteinFamily(candidate) {
  const keys = new Set((candidate?.resolved?.ingredients || []).map((x) => x.key));
  const ordered = [
    ["chicken", ["chicken-breast"]],
    ["turkey", ["turkey-breast"]],
    ["beef", ["beef-mince-5"]],
    ["eggs", ["eggs"]],
    ["cottage-cheese", ["cottage-cheese"]],
    ["yoghurt", ["greek-yoghurt"]],
  ];
  for (const [family, familyKeys] of ordered) {
    if (familyKeys.some((key) => keys.has(key))) return family;
  }
  return `recipe:${candidate?.recipe?.id || "other"}`;
}

function smartCandidateReasons(candidate, options, meta = {}) {
  const { recipe, resolved, availability, mins } = candidate;
  const reasons = [];
  // When speed is the chosen priority, make that rationale impossible to miss.
  if (options.priority === "quick" && meta.fastestMinutes === mins) reasons.push(`Fastest suitable option: ${mins} min`);
  else if (meta.role === "quick") reasons.push(`Quick alternative: ${mins} min`);
  if (meta.diverseFromBest) reasons.push("Different main protein");
  if (recipe.source === "smart") reasons.push("Built from your kitchen");
  if (availability.complete) reasons.push("Everything available");
  if (availability.expiringBoost > 0) {
    const names = availability.details
      .filter((d) => d.item && ["Use soon", "Use today"].includes(itemStatus(d.item).label))
      .map((d) => d.item.name)
      .slice(0, 2);
    reasons.push(names.length ? `${names.join(" + ")} need using soon` : "Uses food to use soon");
  }
  const proteinNeed = Math.max(15, Math.min(50, remainingProtein() || 25));
  if (Number(resolved.protein) >= proteinNeed * 0.8) reasons.push(`${formatQty(resolved.protein)} g toward today's protein`);
  if (remainingCalories() > 0 && Number(resolved.calories) <= remainingCalories() + 50) reasons.push("Fits today's calories");
  if (!reasons.some((reason) => reason.includes("min")) && mins <= 10) reasons.push(`Ready in ${mins} min`);
  if (repetitionPenalty(recipe, resolved.ingredients, availability.expiringBoost) > 0) reasons.push("Similar to something eaten today");
  return [...new Set(reasons)].slice(0, 4);
}

function recommendationLabels(list) {
  if (!list.length) return [];
  const selected = [];
  const best = list[0];
  const bestFamily = mealProteinFamily(best);
  selected.push({ label: "BEST MATCH", role: "best", candidate: best, diverseFromBest: false });

  const unused = () => {
    const usedIds = new Set(selected.map((x) => x.candidate.recipe.id));
    return list.filter((x) => !usedIds.has(x.recipe.id));
  };

  // A useful alternative should not simply be another cottage-cheese (or other same-protein) variation.
  const quickPool = unused()
    .filter((x) => mealProteinFamily(x) !== bestFamily)
    .sort((a, b) => a.mins - b.mins || b.score - a.score);
  const quickAlternative = quickPool[0] || unused().sort((a, b) => a.mins - b.mins || b.score - a.score)[0];
  if (quickAlternative) {
    selected.push({
      label: "QUICK ALTERNATIVE",
      role: "quick",
      candidate: quickAlternative,
      diverseFromBest: mealProteinFamily(quickAlternative) !== bestFamily,
    });
  }

  const usedFamilies = new Set(selected.map((x) => mealProteinFamily(x.candidate)));
  const different = unused().find((x) => !usedFamilies.has(mealProteinFamily(x)))
    || unused().find((x) => mealProteinFamily(x) !== bestFamily)
    || unused()[0];
  if (different) {
    selected.push({
      label: "DIFFERENT OPTION",
      role: "different",
      candidate: different,
      diverseFromBest: mealProteinFamily(different) !== bestFamily,
    });
  }

  return selected.slice(0, 3);
}

function renderSmartRecommendation() {
  const wrap = document.getElementById("smartRecommendation");
  if (!wrap) return;
  const options = smartPlannerOptions();
  const availableFood = state.inventory.some((item) => !item.staple && Number(item.qty) > 0);
  if (options.onlyAvailable && !availableFood) {
    smartRecommendationCache = [];
    wrap.innerHTML = `<div class="empty-state"><strong>Nothing to recommend yet.</strong><br>Add ingredients to your kitchen, then ask for a meal.</div>`;
    return;
  }
  const list = smartRecommendationList();
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state">No meal currently matches all those choices. Try more time, another meal type, or allow meals with missing ingredients.</div>`;
    return;
  }
  const fastestMinutes = Math.min(...list.map((x) => x.mins));
  const useSoon = smartUseSoonItems();
  const priorityNote = options.priority === "use-soon" && !useSoon.length
    ? `<div class="smart-priority-note"><strong>No ingredients currently need using soon.</strong> I selected the strongest overall matches instead.</div>`
    : "";
  const selected = recommendationLabels(list);
  const currentCalories = remainingCalories();
  const currentProtein = remainingProtein();
  wrap.innerHTML = `${priorityNote}<div class="smart-recommendation-list">${selected.map(({ label, candidate, role, diverseFromBest }) => {
    const index = smartRecommendationCache.indexOf(candidate);
    const reasons = smartCandidateReasons(candidate, options, { fastestMinutes, role, diverseFromBest });
    const afterCalories = Math.max(0, Math.round(currentCalories - candidate.resolved.calories));
    const afterProtein = Math.max(0, Math.round((currentProtein - candidate.resolved.protein) * 10) / 10);
    const appetiteLabel = { light: "Light portion", normal: "Normal portion", hungry: "Hungry portion" }[options.appetite] || "Suggested portion";
    return `<article class="smart-recommendation-card smart-${role}">
      <div>
        <p class="eyebrow">${label}</p>
        <h3>${escapeHTML(candidate.recipe.name)}</h3>
        <p class="smart-fit-note"><strong>Today:</strong> ${currentCalories.toLocaleString()} kcal remaining · ${Math.round(currentProtein)} g protein remaining</p>
        <div class="smart-recommendation-meta"><span><strong>${candidate.resolved.calories}</strong> kcal</span><span><strong>${formatQty(candidate.resolved.protein)} g</strong> protein</span><span>${candidate.mins} min</span><span>${appetiteLabel}</span></div>
        <p class="smart-after-note">After this meal: about <strong>${afterCalories.toLocaleString()} kcal</strong> and <strong>${formatQty(afterProtein)} g protein</strong> remaining.</p>
        <div class="smart-why">${reasons.map((r) => `<span class="smart-reason">${escapeHTML(r)}</span>`).join("")}</div>
      </div>
      <button class="btn btn-primary" data-smart-rank="${index}" type="button">View suggestion</button>
    </article>`;
  }).join("")}</div>`;
}

function renderSmartPlannerControls() {
  const p = state.preferences || {};
  const values = [
    ["smartMealType", p.smartMealType || "auto"],
    ["smartTimeLimit", String(p.smartTimeLimit ?? 20)],
    ["smartAppetite", p.smartAppetite || "normal"],
    ["smartPriority", p.smartPriority || "balanced"],
  ];
  values.forEach(([id, value]) => { const el = document.getElementById(id); if (el && document.activeElement !== el) el.value = value; });
  const available = document.getElementById("smartOnlyAvailable");
  if (available && document.activeElement !== available) available.checked = p.smartOnlyAvailable ?? true;
}

function openSmartRecommendation(index) {
  const candidate = smartRecommendationCache[Number(index)];
  if (!candidate) return;
  const recipe = recipes.find((r) => r.id === candidate.recipe.id);
  if (!recipe) return;
  activeMealContext = { recipeId: recipe.id, selections: {}, amounts: { ...candidate.amounts }, servings: 1 };
  renderActiveMealDialog();
  document.getElementById("mealDialog").showModal();
}

function applianceScore(recipe) {
  let score = 0;
  const text = recipe.methods.join(" ").toLowerCase();
  if (state.preferences.airFryer && text.includes("air fryer")) score += 2;
  if (state.preferences.microwave && text.includes("microwave")) score += 2;
  if (state.preferences.hobException && text.includes("hob")) score -= 1;
  if (state.preferences.ovenException && text.includes("oven")) score -= 1;
  return score;
}

function remainingCalories() {
  return Math.max(0, (Number(state.goals.calories) || 0) - state.daily.calories);
}

function remainingProtein() {
  return Math.max(0, (Number(state.goals.protein) || 0) - state.daily.protein);
}

function applyTheme(theme = "default") {
  const safeTheme = ["default", "sage", "dark"].includes(theme) ? theme : "default";
  document.documentElement.dataset.theme = safeTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  const themeColours = { default: "#4a2147", sage: "#214c43", dark: "#18161b" };
  if (meta) meta.setAttribute("content", themeColours[safeTheme]);
}

function updateThemePreview(theme = "default") {
  const preview = document.getElementById("themePreview");
  if (!preview) return;
  preview.className = `theme-preview theme-preview-${["default", "sage", "dark"].includes(theme) ? theme : "default"}`;
}

function renderAll() {
  applyTheme(state.preferences?.theme || "default");
  // Pantry/history mutations call renderAll. Clear every prior candidate before
  // rebuilding so a deleted, cooked, restocked or reclassified item cannot
  // leave a clickable stale recommendation behind.
  smartRecommendationCache = [];
  refreshCustomRecipes();
  if (!state.daily || state.daily.date !== todayISO()) {
    state.daily = { date: todayISO(), calories: 0, protein: 0 };
    saveState();
  }
  renderSummary();
  renderDemoModeBanner();
  renderSmartPlannerControls();
  renderSmartRecommendation();
  renderMeals();
  renderToday();
  renderCustomRecipes();
  renderInventory();
  renderShopping();
  renderSettings();
  if (!state.onboardingComplete) queueMicrotask(openOnboarding);
}

function renderDemoModeBanner() {
  const banner = document.getElementById("demoModeBanner");
  if (!banner) return;
  banner.hidden = state.goals?.source !== "demo";
}

function renderSummary() {
  document.getElementById("caloriesRemaining").textContent = remainingCalories().toLocaleString();
  document.getElementById("proteinRemaining").textContent = `${Math.round(remainingProtein())} g`;
  document.getElementById("caloriesEaten").textContent = Math.round(state.daily.calories).toLocaleString();
  document.getElementById("proteinEaten").textContent = Math.round(state.daily.protein);
  document.getElementById("calorieTarget").textContent = (Number(state.goals.calories) || 0).toLocaleString();
  document.getElementById("proteinTarget").textContent = Number(state.goals.protein) || 0;
  document.getElementById("inventoryCount").textContent = state.inventory.filter((i) => i.qty > 0).length;
  document.getElementById("stapleCount").textContent = state.inventory.filter((i) => i.staple && i.qty > 0).length;
  document.getElementById("useSoonCount").textContent = state.inventory.filter((i) => ["Use soon", "Use today"].includes(itemStatus(i).label)).length;
}

function renderToday() {
  const container = document.getElementById("todayMealList");
  const undoBtn = document.getElementById("undoLastMealBtn");
  const showUndone = document.getElementById("showUndoneMeals")?.checked ?? false;
  if (!container || !undoBtn) return;
  const allToday = state.history.filter((entry) => historyLocalDate(entry.date) === todayISO());
  const activeEntries = allToday.filter((entry) => entry.status !== "undone");
  const todaysEntries = showUndone ? allToday : activeEntries;
  undoBtn.disabled = activeEntries.length === 0;
  if (!todaysEntries.length) {
    container.innerHTML = allToday.length
      ? `<div class="empty-state">No active meals are logged. Turn on <strong>Show undone</strong> if you want to see reverted entries.</div>`
      : `<div class="empty-state">Nothing logged today yet. Cook a meal and it will appear here automatically.</div>`;
    return;
  }
  container.innerHTML = todaysEntries.map((entry) => {
    const recipe = recipes.find((r) => r.id === entry.recipeId);
    const mealType = recipe?.type || entry.type || "meal";
    const time = entry.date ? new Date(entry.date).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
    const status = entry.status === "undone" ? "undone" : "active";
    const substitutionText = Object.keys(entry.substitutions || {}).length ? `<div class="substitute-note">Made with ingredient substitution${Object.keys(entry.substitutions).length === 1 ? "" : "s"}.</div>` : "";
    const actualIngredients = (entry.ingredientDetails?.length ? entry.ingredientDetails : (entry.perServingDeductions || []).map((x) => ({ ...x, qty: Number(x.qty) * Number(entry.servings || 1) })));
    const amountDetails = actualIngredients.length ? `<details class="actual-ingredients"><summary>Amounts used</summary><ul>${actualIngredients.map((x) => `<li>${escapeHTML(x.name)} — <strong>${formatQty(x.qty)} ${escapeHTML(x.unit)}</strong></li>`).join("")}</ul></details>` : "";
    return `
      <article class="today-card ${status === "undone" ? "undone" : ""}">
        <div>
          <p class="eyebrow">${escapeHTML(mealType)} · ${escapeHTML(time)}</p>
          <h3>${escapeHTML(entry.name)} <span class="history-status ${status}">${status === "undone" ? "UNDONE" : "LOGGED"}</span></h3>
          <div class="today-meta">
            <span><strong>${Math.round(entry.calories)}</strong> kcal</span>
            <span><strong>${formatQty(entry.protein)} g</strong> protein</span>
          </div>
          ${substitutionText}
          ${amountDetails}
        </div>
        <div class="today-actions">
          ${status === "active" ? `<button class="btn btn-small btn-secondary" data-history-edit="${entry.id}" type="button">Edit amounts</button><button class="btn btn-small btn-ghost" data-history-undo="${entry.id}" type="button">Undo</button>` : ""}
          <button class="btn btn-small btn-ghost" data-history-delete="${entry.id}" type="button">Delete</button>
        </div>
      </article>`;
  }).join("");
}

function renderMeals() {
  refreshCustomRecipes();
  refreshSmartRecipes();
  const smartOptions = smartPlannerOptions();
  const typeFilter = document.getElementById("mealTypeFilter").value;
  const availabilityFilter = document.getElementById("availabilityFilter").value;
  const list = recipes
    .map((recipe) => ({ recipe, availability: availabilityFor(recipe), score: recipeFitScore(recipe, smartOptions) }))
    .filter(({ recipe, availability }) => (typeFilter === "all" || recipe.type === typeFilter) && (availabilityFilter !== "complete" || availability.complete))
    .sort((a, b) => b.score - a.score);

  const container = document.getElementById("mealCards");
  if (!list.length) {
    container.innerHTML = `<div class="empty-state">No meals match those filters yet. Add more ingredients or show all meals.</div>`;
    return;
  }
  container.innerHTML = list.map(({ recipe, availability }) => {
    const missing = availability.details.filter((d) => !d.enough).length;
    const smartBadge = recipe.source === "smart" ? `<span class="badge smart">Smart pantry build</span>` : "";
    const reasons = smartReasons(recipe, availability, smartOptions);
    const methodBadges = recipe.methods.map((m) => `<span class="badge">${escapeHTML(m)}</span>`).join("");
    const availabilityBadge = availability.complete
      ? `<span class="badge good">Everything available</span>`
      : `<span class="badge warn">Missing ${missing} ingredient${missing === 1 ? "" : "s"}</span>`;
    const stapleInfo = stapleAvailability(recipe);
    const stapleMissing = stapleInfo.filter((x) => !x.inStock).length;
    const stapleBadge = recipe.staples?.length
      ? (stapleMissing ? `<span class="badge warn">${stapleMissing} pantry staple${stapleMissing === 1 ? "" : "s"} missing</span>` : `<span class="badge good">Pantry staples ready</span>`)
      : "";
    return `
      <article class="meal-card ${recipe.source === "smart" ? "smart-build" : ""}">
        <div class="meal-card-top">
          <div>
            <p class="eyebrow">${escapeHTML(recipe.type)}</p>
            <h3>${escapeHTML(recipe.name)}</h3>
            <div class="badge-row">${smartBadge}${availabilityBadge}${stapleBadge}${methodBadges}</div>
          </div>
          <div class="match-ring" style="--match:${availability.percent}%"><strong>${availability.percent}%</strong></div>
        </div>
        <div class="macro-row"><span><strong>${recipe.calories}</strong> kcal</span><span><strong>${recipe.protein} g</strong> protein</span><span>${escapeHTML(recipe.time)}</span></div>
        ${reasons.length ? `<div class="smart-why">${reasons.slice(0, 3).map((r) => `<span class="smart-reason">${escapeHTML(r)}</span>`).join("")}</div>` : ""}
        <div class="card-actions">
          <button class="btn btn-primary" data-view-meal="${recipe.id}" type="button">View meal</button>
          ${!availability.complete ? `<button class="btn btn-secondary" data-add-missing="${recipe.id}" type="button">Add missing to shopping</button>` : ""}
        </div>
      </article>`;
  }).join("");
}

function renderInventory() {
  const q = document.getElementById("inventorySearch").value.trim().toLowerCase();
  const loc = document.getElementById("locationFilter").value;
  const type = document.getElementById("inventoryTypeFilter").value;
  const tbody = document.getElementById("inventoryTableBody");
  const stocked = state.inventory.filter((item) => Number(item.qty) > 0).length;
  const urgent = state.inventory.filter((item) => Number(item.qty) > 0 && ["Use today", "Use soon"].includes(itemStatus(item).label)).length;
  const out = state.inventory.filter((item) => Number(item.qty) <= 0).length;
  document.getElementById("inventoryQuickStatus").innerHTML = `<span><strong>${stocked}</strong> in stock</span><span><strong>${urgent}</strong> use soon</span><span><strong>${out}</strong> out</span>`;
  const matchesType = (item) => {
    if (type === "all") return true;
    if (type === "staples") return Boolean(item.staple);
    if (type === "food") return !item.staple;
    if (type === "products") return !item.staple && item.kind === "product";
    if (type === "generic") return !item.staple && item.kind !== "product";
    return true;
  };
  const items = state.inventory
    .filter((item) => {
      const searchText = `${item.name} ${item.product?.brand || ""} ${item.product?.barcode || ""}`.toLowerCase();
      return (!q || searchText.includes(q)) && (loc === "all" || item.location === loc) && matchesType(item);
    })
    .sort((a, b) => {
      const priority = (item) => item.freshness === "today" ? -2 : item.freshness === "soon" ? -1 : 0;
      const ap = priority(a); const bp = priority(b);
      if (ap !== bp) return ap - bp;
      const ad = daysUntil(a.expiry); const bd = daysUntil(b.expiry);
      return (ad ?? 9999) - (bd ?? 9999) || a.name.localeCompare(b.name);
    });
  if (!items.length) {
    tbody.innerHTML = `<tr class="inventory-empty-row"><td colspan="6"><div class="empty-state">No ingredients found.</div></td></tr>`;
    return;
  }
  tbody.innerHTML = items.map((item) => {
    const status = itemStatus(item);
    const step = ["count", "slice", "pack"].includes(item.unit) ? 1 : item.unit === "ml" ? 50 : 50;
    const amountControl = item.staple
      ? `<button class="btn btn-small ${item.qty > 0 ? "btn-secondary" : "btn-primary"}" data-toggle-staple="${item.id}" type="button">${item.qty > 0 ? "In stock ✓" : "Mark in stock"}</button>`
      : `<div class="qty-controls"><button data-adjust="${item.id}" data-delta="-${step}" aria-label="Reduce ${escapeHTML(item.name)}">−</button><span>${formatQty(item.qty)} ${escapeHTML(item.unit)}</span><button data-adjust="${item.id}" data-delta="${step}" aria-label="Increase ${escapeHTML(item.name)}">+</button></div>`;
    const isProduct = item.kind === "product";
    const identity = item.staple
      ? `<br><small>pantry staple</small>`
      : isProduct
        ? `<br><span class="product-badge">BRANDED PRODUCT</span><span class="product-meta">${escapeHTML(item.product?.brand || "Brand not set")}${item.product?.barcode ? ` · barcode ${escapeHTML(item.product.barcode)}` : " · no barcode"}</span>`
        : `<br><span class="product-badge">GENERIC INGREDIENT</span>`;
    const nutritionLine = item.staple ? "" : (item.nutrition ? `<br><small class="nutrition-ready">nutrition ready</small>` : `<br><small class="nutrition-missing">nutrition missing</small>`);
    const approxLine = !item.staple && item.approx ? `<br><small>quantity estimate</small>` : "";
    const editButton = isProduct ? `<button data-edit-product="${item.id}">Edit product</button>` : `<button data-edit="${item.id}">Edit</button>`;
    const restockButton = item.staple ? "" : `<button data-restock="${item.id}">Restock</button>`;
    return `
      <tr class="inventory-row">
        <td class="inventory-name"><strong>${escapeHTML(item.name)}</strong>${identity}${approxLine}${nutritionLine}</td>
        <td class="inventory-amount" data-label="Amount">${amountControl}</td>
        <td class="inventory-location" data-label="Stored">${capitalise(item.location)}</td>
        <td class="inventory-date" data-label="Use by">${item.freshness === "today" ? "Use today" : item.freshness === "soon" ? "Use soon" : item.freshness === "fresh" ? "Fresh" : (item.expiry || "—")}</td>
        <td class="inventory-status"><span class="status-pill ${status.cls}">${status.label}</span></td>
        <td class="inventory-actions"><div class="row-actions">${restockButton}${editButton}<button data-delete="${item.id}">Delete</button></div></td>
      </tr>`;
  }).join("");
}

function renderShopping() {
  const container = document.getElementById("shoppingList");
  if (!state.shopping.length) {
    container.innerHTML = `<div class="empty-state"><strong>Your shopping list is empty.</strong><br>Add missing ingredients from a meal card.</div>`;
    return;
  }
  container.innerHTML = state.shopping.map((item) => {
    const productMeta = item.product ? `<span class="product-badge">BRANDED</span><small>${escapeHTML(item.product.brand || "")} ${item.product.barcode ? `· ${escapeHTML(item.product.barcode)}` : ""}</small>` : "";
    return `<div class="shopping-item">
      <div><strong>${escapeHTML(item.name)}</strong>${productMeta}<small>${item.unit === "stock" ? "1 pantry item" : `${formatQty(item.qty)} ${escapeHTML(item.unit)}`} · ${escapeHTML(item.reason || "Added manually")}</small></div>
      <button class="btn btn-primary btn-small" data-bought="${item.id}" type="button">Bought → kitchen</button>
      <button class="btn btn-ghost btn-small" data-remove-shopping="${item.id}" type="button">Remove</button>
    </div>`;
  }).join("");
}

function renderSettings() {
  document.getElementById("settingsCalories").value = state.goals.calories ?? "";
  document.getElementById("settingsProtein").value = state.goals.protein ?? "";
  const sourceLabel = { estimated: "Estimated from your profile", manual: "Set manually", demo: "Demo targets", unset: "Targets not set" }[state.goals.source] || "Targets set";
  document.getElementById("targetSourceNote").textContent = `${sourceLabel}. These are planning targets and can be changed at any time.`;
  document.getElementById("prefAirFryer").checked = state.preferences.airFryer;
  document.getElementById("prefMicrowave").checked = state.preferences.microwave;
  document.getElementById("microwaveWatts").value = String(state.preferences.microwaveWatts || 800);
  document.getElementById("prefHobException").checked = state.preferences.hobException;
  document.getElementById("prefOvenException").checked = state.preferences.ovenException;
  document.getElementById("autoDeduct").checked = state.preferences.autoDeduct;
  document.getElementById("autoLowStock").checked = state.preferences.autoLowStock;
  const theme = ["default", "sage", "dark"].includes(state.preferences.theme) ? state.preferences.theme : "default";
  document.getElementById("appearanceTheme").value = theme;
  updateThemePreview(theme);
}



// ---------- v1.2: packaged products, local barcode library & camera scanner ----------
let productFormMode = "add";
let barcodeScannerStream = null;
let barcodeScannerTimer = null;
let barcodeDetector = null;
let barcodeScannerControls = null;

function macroObjectFromProductForm() {
  const read = (id) => {
    const raw = document.getElementById(id).value;
    return raw === "" ? null : Number(raw);
  };
  return {
    calories: read("productCalories"),
    protein: read("productProtein"),
    carbs: read("productCarbs"),
    fat: read("productFat"),
    fibre: read("productFibre"),
  };
}

function scaleMacros(macros, factor) {
  return Object.fromEntries(Object.entries(macros).map(([key, value]) => [key, value === null ? null : Number(value) * factor]));
}

function normalisedNutritionFromProductForm() {
  const packSize = Number(document.getElementById("productPackSize").value) || 0;
  const unitsPerPack = Number(document.getElementById("productUnitsPerPack").value) || 0;
  const retailPackSize = packSize * unitsPerPack;
  const packUnit = document.getElementById("productPackUnit").value;
  const trackingMode = document.getElementById("productTrackingMode").value;
  const labelBasis = document.getElementById("productNutritionBasis").value;
  const servingSize = Number(document.getElementById("productServingSize").value) || 0;
  const raw = macroObjectFromProductForm();
  if (!(packSize > 0) || !(unitsPerPack >= 1) || raw.calories === null || raw.protein === null) return null;
  if (labelBasis === "perServing" && !(servingSize > 0)) return null;

  if (trackingMode === "packs") {
    let factor = 1;
    if (labelBasis === "per100") factor = retailPackSize / 100;
    if (labelBasis === "perServing") factor = retailPackSize / servingSize;
    return { basis: "perUnit", ...scaleMacros(raw, factor), source: "product-label" };
  }

  if (packUnit === "g" || packUnit === "ml") {
    let factor = 1;
    if (labelBasis === "perPack") factor = 100 / retailPackSize;
    if (labelBasis === "perServing") factor = 100 / servingSize;
    return { basis: "per100", ...scaleMacros(raw, factor), source: "product-label" };
  }

  let factor = 1;
  if (labelBasis === "perPack") factor = 1 / retailPackSize;
  if (labelBasis === "perServing") factor = 1 / servingSize;
  if (labelBasis === "per100") factor = 1 / 100;
  return { basis: "perUnit", ...scaleMacros(raw, factor), source: "product-label" };
}

function productStockFromForm() {
  const packSize = Number(document.getElementById("productPackSize").value) || 0;
  const unitsPerPack = Number(document.getElementById("productUnitsPerPack").value) || 0;
  const packs = Number(document.getElementById("productPacks").value) || 0;
  const packUnit = document.getElementById("productPackUnit").value;
  const trackingMode = document.getElementById("productTrackingMode").value;
  return trackingMode === "packs"
    ? { qty: packs, unit: "pack" }
    : { qty: packSize * unitsPerPack * packs, unit: packUnit };
}

function syncProductForm() {
  const packUnit = document.getElementById("productPackUnit").value;
  const basisSelect = document.getElementById("productNutritionBasis");
  const per100Option = basisSelect.querySelector('option[value="per100"]');
  per100Option.textContent = packUnit === "ml" ? "Per 100 ml" : packUnit === "g" ? "Per 100 g" : "Per 100 items";
  if (["count", "slice"].includes(packUnit) && basisSelect.value === "per100") basisSelect.value = "perServing";
  document.getElementById("productServingSizeWrap").hidden = basisSelect.value !== "perServing";
  document.getElementById("productServingUnitLabel").textContent = packUnit === "count" ? "items" : packUnit === "slice" ? "slices" : packUnit;

  const stock = productStockFromForm();
  const preview = productFormMode === "edit" && Number(document.getElementById("productPacks").value) === 0
    ? `Current stock stays unchanged`
    : `${formatQty(stock.qty)} ${stock.unit}`;
  document.getElementById("productTotalPreview").textContent = preview;

  const nutrition = normalisedNutritionFromProductForm();
  const nPreview = document.getElementById("productNutritionPreview");
  if (!nutrition || !document.getElementById("productCalories").value || !document.getElementById("productProtein").value) {
    nPreview.textContent = "Enter at least calories and protein from the label.";
    return;
  }
  const unitText = nutrition.basis === "per100" ? `per 100 ${packUnit}` : (document.getElementById("productTrackingMode").value === "packs" ? "per pack" : `per item`);
  nPreview.textContent = `Stored for calculations as approximately ${Math.round(nutrition.calories)} kcal and ${nutrition.protein.toFixed(1)} g protein ${unitText}.`;
}

function populateSavedProductSelect(selectedProductId = "") {
  const select = document.getElementById("savedProductSelect");
  const products = [...(state.productLibrary || [])].sort((a, b) => `${a.brand} ${a.name}`.localeCompare(`${b.brand} ${b.name}`));
  select.innerHTML = `<option value="">Start a new product</option>` + products.map((product) => `<option value="${escapeHTML(product.productId)}">${escapeHTML(product.brand ? `${product.brand} — ${product.name}` : product.name)}${product.barcode ? ` · ${escapeHTML(product.barcode)}` : ""}</option>`).join("");
  if (selectedProductId && products.some((product) => product.productId === selectedProductId)) select.value = selectedProductId;
}

function applyProductTemplate(product) {
  if (!product) return;
  document.getElementById("productLibraryId").value = product.productId || "";
  document.getElementById("productBarcode").value = product.barcode || "";
  document.getElementById("productBrand").value = product.brand || "";
  document.getElementById("productName").value = product.name || "";
  document.getElementById("productPackSize").value = Number(product.packSize) || 1;
  document.getElementById("productUnitsPerPack").value = Math.max(1, Number(product.unitsPerPack) || 1);
  document.getElementById("productPackUnit").value = product.packUnit || "g";
  document.getElementById("productTrackingMode").value = product.trackingMode || "contents";
  document.getElementById("productLocation").value = product.location || guessLocation(product.name || "");
  document.getElementById("productServingSize").value = Number(product.servingSize) || 100;
  document.getElementById("productNutritionBasis").value = product.labelBasis || "per100";
  const label = product.labelNutrition || {};
  const displayValue = (value) => value === null || value === undefined || value === "" || !Number.isFinite(Number(value)) ? "" : Math.round(Number(value) * 10) / 10;
  document.getElementById("productCalories").value = displayValue(label.calories);
  document.getElementById("productProtein").value = displayValue(label.protein);
  document.getElementById("productCarbs").value = displayValue(label.carbs);
  document.getElementById("productFat").value = displayValue(label.fat);
  document.getElementById("productFibre").value = displayValue(label.fibre);
  syncProductForm();
}

function resetProductForm() {
  document.getElementById("productInventoryId").value = "";
  document.getElementById("productLibraryId").value = "";
  document.getElementById("productBarcode").value = "";
  document.getElementById("productBrand").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productPackSize").value = 400;
  document.getElementById("productUnitsPerPack").value = 1;
  document.getElementById("productPackUnit").value = "g";
  document.getElementById("productPacks").value = 1;
  document.getElementById("productTrackingMode").value = "contents";
  document.getElementById("productLocation").value = "fridge";
  document.getElementById("productExpiry").value = "";
  document.getElementById("productNutritionBasis").value = "per100";
  document.getElementById("productServingSize").value = 100;
  ["productCalories", "productProtein", "productCarbs", "productFat", "productFibre"].forEach((id) => document.getElementById(id).value = "");
  document.getElementById("barcodeLookupStatus").textContent = "Barcode lookup checks your saved products first, then Open Food Facts. Always verify imported details against the packet.";
}

function openProductDialog(item = null, mode = "add") {
  productFormMode = mode;
  resetProductForm();
  populateSavedProductSelect(item?.product?.productId || "");
  const title = mode === "edit" ? "Edit product" : mode === "restock" ? "Restock product" : "Add product";
  document.getElementById("productDialogTitle").textContent = title;
  document.getElementById("saveProductBtn").textContent = mode === "edit" ? "Save product changes" : mode === "restock" ? "Add stock" : "Save product to kitchen";
  document.getElementById("productPacks").min = mode === "edit" ? "0" : "1";
  document.getElementById("productPacks").value = mode === "edit" ? 0 : 1;
  if (item?.product) {
    document.getElementById("productInventoryId").value = item.id;
    const template = productTemplateFromInventory(item);
    applyProductTemplate(template);
    document.getElementById("productExpiry").value = item.expiry || "";
    document.getElementById("productPacks").value = mode === "edit" ? 0 : 1;
  }
  syncProductForm();
  document.getElementById("productDialog").showModal();
}

function upsertProductLibrary(item) {
  const template = productTemplateFromInventory(item);
  if (!template) return;
  const index = state.productLibrary.findIndex((product) => product.productId === template.productId || (template.barcode && product.barcode === template.barcode));
  if (index >= 0) state.productLibrary[index] = template;
  else state.productLibrary.unshift(template);
}

async function lookupAndApplySavedBarcode() {
  const barcode = normaliseBarcode(document.getElementById("productBarcode").value);
  const status = document.getElementById("barcodeLookupStatus");
  if (!barcode) { status.textContent = "Enter or scan a barcode first."; return false; }
  document.getElementById("productBarcode").value = barcode;
  status.textContent = "Checking saved products and the external food database…";
  const result = await lookupProductByBarcode(barcode);
  if (!result) {
    status.textContent = "No reliable product match was found. Enter the packet details once; the app will remember this barcode for future restocks.";
    return false;
  }
  applyProductTemplate(result.product);
  if (result.source === "saved") populateSavedProductSelect(result.product.productId);
  const missingNutrition = result.product.labelNutrition?.calories === "" || result.product.labelNutrition?.protein === "";
  status.textContent = result.source === "saved"
    ? `Loaded from your saved products: ${result.product.brand ? `${result.product.brand} ` : ""}${result.product.name}.`
    : `Found in Open Food Facts${result.product.name ? `: ${result.product.brand ? `${result.product.brand} ` : ""}${result.product.name}` : ""}.${missingNutrition ? " Check the packet and complete the missing nutrition fields." : " Check the details against the packet before saving."}`;
  return true;
}

function saveProductFromForm() {
  const inventoryId = document.getElementById("productInventoryId").value;
  const barcode = normaliseBarcode(document.getElementById("productBarcode").value);
  const brand = document.getElementById("productBrand").value.trim();
  const name = document.getElementById("productName").value.trim();
  const packSize = Number(document.getElementById("productPackSize").value);
  const unitsPerPack = Number(document.getElementById("productUnitsPerPack").value);
  const packUnit = document.getElementById("productPackUnit").value;
  const packs = Number(document.getElementById("productPacks").value);
  const trackingMode = document.getElementById("productTrackingMode").value;
  const location = document.getElementById("productLocation").value;
  const expiry = document.getElementById("productExpiry").value;
  const labelBasis = document.getElementById("productNutritionBasis").value;
  const servingSize = labelBasis === "perServing" ? Number(document.getElementById("productServingSize").value) : null;
  const labelNutrition = macroObjectFromProductForm();
  const nutrition = normalisedNutritionFromProductForm();
  const stock = productStockFromForm();
  if (!name || !(packSize > 0) || !(unitsPerPack >= 1) || !nutrition || !Number.isFinite(packs) || packs < (productFormMode === "edit" ? 0 : 1)) return false;

  let item = state.inventory.find((entry) => entry.id === inventoryId) || null;
  if (!item && barcode) item = findProductInventoryByBarcode(barcode);
  if (!item) {
    const nameMatch = normaliseKey(`${brand}-${name}`);
    item = state.inventory.find((entry) => entry.kind === "product" && normaliseKey(`${entry.product?.brand || ""}-${entry.name}`) === nameMatch) || null;
  }

  const productId = item?.product?.productId || document.getElementById("productLibraryId").value || productKey(barcode, brand, name);
  const product = { productId, barcode, brand, packSize, unitsPerPack, packUnit, trackingMode, location, servingSize, labelBasis, labelNutrition, updatedAt: new Date().toISOString() };
  const newUnit = trackingMode === "packs" ? "pack" : packUnit;
  const addQty = productFormMode === "edit" ? (packs > 0 ? stock.qty : 0) : stock.qty;

  if (item) {
    if (item.unit !== newUnit && item.qty > 0) {
      showToast(`This product is currently tracked in ${item.unit}. Use the same tracking method while stock remains, or reduce the old stock to zero first.`);
      return false;
    }
    item.name = name;
    item.unit = newUnit;
    item.location = location;
    if (expiry) item.expiry = expiry;
    item.freshness = item.freshness || "auto";
    item.approx = false;
    item.staple = false;
    item.kind = "product";
    item.product = product;
    item.nutrition = nutrition;
    item.lowThreshold = newUnit === "pack" ? 1 : (["count", "slice"].includes(newUnit) ? Math.max(1, Math.ceil((packSize * unitsPerPack) / 4)) : Math.max(1, packSize * unitsPerPack * 0.25));
    item.key = item.key || productKey(barcode, brand, name);
    if (addQty > 0) item.qty += addQty;
  } else {
    if (!(addQty > 0)) { showToast("Add at least one pack for a new product."); return false; }
    item = {
      id: uid(), key: productKey(barcode, brand, name), name, qty: addQty, unit: newUnit, location, expiry, freshness: "auto", approx: false,
      lowThreshold: newUnit === "pack" ? 1 : (["count", "slice"].includes(newUnit) ? Math.max(1, Math.ceil((packSize * unitsPerPack) / 4)) : Math.max(1, packSize * unitsPerPack * 0.25)),
      staple: false, kind: "product", product, nutrition,
    };
    state.inventory.push(item);
  }

  upsertProductLibrary(item);
  state.shopping = state.shopping.filter((entry) => !(entry.key === item.key || (barcode && entry.product?.barcode === barcode)));
  saveState(); renderAll();
  const action = addQty > 0 ? `Added ${formatQty(addQty)} ${newUnit}` : "Product details updated";
  showToast(`${action}: ${brand ? `${brand} ` : ""}${name}.`);
  return true;
}

async function startBarcodeScanner() {
  const dialog = document.getElementById("barcodeScannerDialog");
  const status = document.getElementById("barcodeScannerStatus");
  if (!navigator.mediaDevices?.getUserMedia) {
    status.textContent = "Camera access is unavailable here. Enter the barcode manually instead.";
    dialog.showModal();
    return;
  }
  try {
    stopBarcodeScanner(false);
    dialog.showModal();
    const video = document.getElementById("barcodeVideo");
    if (window.ZXingBrowser?.BrowserMultiFormatReader) {
      status.textContent = "Point the rear camera at the barcode. Scanning stops automatically when a code is found.";
      const reader = new window.ZXingBrowser.BrowserMultiFormatReader();
      barcodeScannerControls = await reader.decodeFromConstraints(
        { video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
        video,
        async (result) => {
          const barcode = normaliseBarcode(result?.getText?.() || result?.text || "");
          if (!barcode) return;
          document.getElementById("productBarcode").value = barcode;
          stopBarcodeScanner();
          await lookupAndApplySavedBarcode();
        },
      );
      return;
    }
    if (!("BarcodeDetector" in window)) throw new Error("scanner library unavailable");
    const supported = typeof BarcodeDetector.getSupportedFormats === "function" ? await BarcodeDetector.getSupportedFormats() : [];
    const wanted = ["ean_13", "ean_8", "upc_a", "upc_e", "code_128"].filter((format) => !supported.length || supported.includes(format));
    barcodeDetector = new BarcodeDetector(wanted.length ? { formats: wanted } : undefined);
    barcodeScannerStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    video.srcObject = barcodeScannerStream;
    await video.play();
    status.textContent = "Point the camera at the barcode. Scanning will stop automatically when a code is found.";
    const scan = async () => {
      if (!barcodeScannerStream || !barcodeDetector) return;
      try {
        const codes = await barcodeDetector.detect(video);
        if (codes?.length) {
          const barcode = normaliseBarcode(codes[0].rawValue || "");
          if (barcode) {
            document.getElementById("productBarcode").value = barcode;
            stopBarcodeScanner();
            await lookupAndApplySavedBarcode();
            return;
          }
        }
      } catch { /* keep scanning */ }
      barcodeScannerTimer = setTimeout(scan, 300);
    };
    scan();
  } catch (error) {
    status.textContent = `Could not start the camera (${error?.name || "camera error"}). You can still type the barcode manually.`;
    stopBarcodeScanner(false);
  }
}

function stopBarcodeScanner(closeDialog = true) {
  if (barcodeScannerControls) {
    barcodeScannerControls.stop();
    barcodeScannerControls = null;
  }
  if (barcodeScannerTimer) clearTimeout(barcodeScannerTimer);
  barcodeScannerTimer = null;
  barcodeDetector = null;
  if (barcodeScannerStream) barcodeScannerStream.getTracks().forEach((track) => track.stop());
  barcodeScannerStream = null;
  const video = document.getElementById("barcodeVideo");
  if (video) video.srcObject = null;
  const dialog = document.getElementById("barcodeScannerDialog");
  if (closeDialog && dialog?.open) dialog.close();
}

function openPurchaseDialog(preselectId = null) {
  const select = document.getElementById("purchaseIngredient");
  const current = state.inventory
    .filter((item) => !item.staple && item.kind !== "product")
    .sort((a, b) => a.name.localeCompare(b.name));
  select.innerHTML = `<option value="__new__">+ New ingredient</option>` + current
    .map((item) => `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)} — currently ${formatQty(item.qty)} ${escapeHTML(item.unit)}</option>`)
    .join("");

  // Make chicken the convenient first suggestion when it already exists.
  const chicken = current.find((item) => item.key === "chicken-breast");
  const selected = current.find((item) => item.id === preselectId) || chicken;
  select.value = selected?.id || "__new__";
  document.getElementById("purchaseNewName").value = selected ? "" : "Chicken breast";
  document.getElementById("purchasePackSize").value = 500;
  document.getElementById("purchasePacks").value = 1;
  document.getElementById("purchaseUnit").value = selected?.unit || "g";
  document.getElementById("purchaseLocation").value = selected?.location || "fridge";
  document.getElementById("purchaseExpiry").value = "";
  syncPurchaseForm();
  updatePurchaseTotal();
  document.getElementById("purchaseDialog").showModal();
}

function syncPurchaseForm() {
  const id = document.getElementById("purchaseIngredient").value;
  const isNew = id === "__new__";
  document.getElementById("purchaseNewNameWrap").hidden = !isNew;
  const item = state.inventory.find((x) => x.id === id);
  if (item) {
    document.getElementById("purchaseUnit").value = item.unit;
    document.getElementById("purchaseLocation").value = item.location;
  }
  updatePurchaseTotal();
}

function updatePurchaseTotal() {
  const size = Number(document.getElementById("purchasePackSize").value) || 0;
  const packs = Number(document.getElementById("purchasePacks").value) || 0;
  const unit = document.getElementById("purchaseUnit").value;
  document.getElementById("purchaseTotal").textContent = `${formatQty(size * packs)} ${unit}`;
}

function savePurchaseFromForm() {
  const selectedId = document.getElementById("purchaseIngredient").value;
  const size = Number(document.getElementById("purchasePackSize").value);
  const packs = Number(document.getElementById("purchasePacks").value);
  const unit = document.getElementById("purchaseUnit").value;
  const location = document.getElementById("purchaseLocation").value;
  const expiry = document.getElementById("purchaseExpiry").value;
  const total = size * packs;
  if (!Number.isFinite(total) || total <= 0) return false;

  let item = state.inventory.find((x) => x.id === selectedId);
  let name;
  if (selectedId === "__new__") {
    name = document.getElementById("purchaseNewName").value.trim();
    if (!name) {
      showToast("Enter the ingredient name first.");
      return false;
    }
    const key = normaliseKey(name);
    item = state.inventory.find((x) => !x.staple && x.key === key && x.unit === unit);
    if (!item) {
      item = {
        id: uid(), key, name, qty: 0, unit, location, expiry: "", freshness: "auto", approx: false,
        lowThreshold: ["count", "slice", "pack"].includes(unit) ? 2 : 100, staple: false, kind: "generic",
        nutrition: catalogNutritionRecord(key, unit),
      };
      state.inventory.push(item);
    }
  } else if (!item) {
    return false;
  }

  name = item.name;
  if (item.unit !== unit) {
    showToast(`Unit mismatch: ${item.name} is stored in ${item.unit}. Edit the ingredient first if you want to change units.`);
    return false;
  }
  item.qty += total;
  item.location = location;
  if (expiry) item.expiry = expiry;
  item.approx = false;

  // Remove matching low-stock shopping entries because this purchase has replenished it.
  state.shopping = state.shopping.filter((s) => !(s.key === item.key && s.unit === item.unit));
  saveState();
  renderAll();
  showToast(`${formatQty(total)} ${unit} of ${name} added. You now have ${formatQty(item.qty)} ${unit}.`);
  return true;
}

function openIngredientDialog(item = null) {
  document.getElementById("ingredientDialogTitle").textContent = item ? "Edit ingredient" : "Add ingredient";
  document.getElementById("ingredientId").value = item?.id || "";
  document.getElementById("ingredientName").value = item?.name || "";
  document.getElementById("ingredientQty").value = item?.qty ?? "";
  document.getElementById("ingredientUnit").value = item?.unit || "g";
  document.getElementById("ingredientLocation").value = item?.location || "fridge";
  document.getElementById("ingredientExpiry").value = item?.expiry || "";
  document.getElementById("ingredientFreshness").value = item?.freshness || "auto";
  document.getElementById("ingredientStaple").checked = item?.staple ?? false;
  document.getElementById("ingredientApprox").checked = item?.approx ?? false;
  const record = item?.nutrition || catalogNutritionRecord(item?.key || normaliseKey(item?.name || ""), item?.unit || "g") || {};
  document.getElementById("ingredientCalories").value = record.calories ?? "";
  document.getElementById("ingredientProtein").value = record.protein ?? "";
  document.getElementById("ingredientCarbs").value = record.carbs ?? "";
  document.getElementById("ingredientFat").value = record.fat ?? "";
  document.getElementById("ingredientFibre").value = record.fibre ?? "";
  syncStapleForm();
  syncIngredientNutritionForm();
  document.getElementById("ingredientDialog").showModal();
}

function syncStapleForm() {
  const staple = document.getElementById("ingredientStaple").checked;
  const qtyEl = document.getElementById("ingredientQty");
  const unitEl = document.getElementById("ingredientUnit");
  const locationEl = document.getElementById("ingredientLocation");
  document.getElementById("ingredientNutritionDetails").hidden = staple;
  if (staple) {
    if (!qtyEl.value || Number(qtyEl.value) <= 0) qtyEl.value = 1;
    unitEl.value = "stock";
    locationEl.value = "cupboard";
    qtyEl.disabled = true; unitEl.disabled = true;
  } else {
    qtyEl.disabled = false; unitEl.disabled = false;
    if (unitEl.value === "stock") unitEl.value = "g";
  }
}

function saveIngredientFromForm() {
  const id = document.getElementById("ingredientId").value;
  const name = document.getElementById("ingredientName").value.trim();
  const staple = document.getElementById("ingredientStaple").checked;
  const qty = staple ? 1 : Number(document.getElementById("ingredientQty").value);
  const unit = staple ? "stock" : document.getElementById("ingredientUnit").value;
  const location = staple ? "cupboard" : document.getElementById("ingredientLocation").value;
  const expiry = document.getElementById("ingredientExpiry").value;
  const freshness = staple ? "auto" : document.getElementById("ingredientFreshness").value;
  const approx = document.getElementById("ingredientApprox").checked;
  const nutrition = staple ? null : readIngredientNutritionForm(unit);
  if (!name || Number.isNaN(qty) || qty < 0) return;
  if (id) {
    const item = state.inventory.find((x) => x.id === id);
    if (!item) return;
    Object.assign(item, { name, qty, unit, location, expiry, freshness, approx, staple, nutrition, kind: staple ? "staple" : (item.kind === "product" ? "product" : "generic"), lowThreshold: staple ? 0 : (["count", "slice", "pack"].includes(unit) ? 2 : 100) });
    if (!item.key) item.key = normaliseKey(name);
  } else {
    state.inventory.push({ id: uid(), key: normaliseKey(name), name, qty, unit, location, expiry, freshness, approx, staple, nutrition, kind: staple ? "staple" : "generic", lowThreshold: staple ? 0 : (["count", "slice", "pack"].includes(unit) ? 2 : 100) });
  }
  saveState();
  renderAll();
  showToast(`${name} saved.`);
}

function amountStep(unit) {
  if (unit === "g" || unit === "ml") return 10;
  if (unit === "count") return 0.25;
  if (unit === "slice") return 0.5;
  return 1;
}

function openMeal(recipeId) {
  refreshSmartRecipes();
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;
  activeMealContext = { recipeId, selections: {}, amounts: {}, servings: 1 };
  renderActiveMealDialog();
  document.getElementById("mealDialog").showModal();
}

function renderActiveMealDialog() {
  if (!activeMealContext) return;
  const recipe = recipes.find((r) => r.id === activeMealContext.recipeId);
  if (!recipe) return;
  const resolved = resolveMeal(recipe, activeMealContext.selections, activeMealContext.amounts, activeMealContext.servings || 1);
  const availability = availabilityForIngredients(resolved.ingredients);
  const missingCount = availability.details.filter((d) => !d.enough).length;
  const stapleInfo = stapleAvailability(recipe);
  const missingStaples = stapleInfo.filter((x) => !x.inStock);

  document.getElementById("mealDialogType").textContent = recipe.type;
  document.getElementById("mealDialogTitle").textContent = recipe.name;

  const ingredientHTML = availability.details.map((d) => {
    const originalReq = recipe.ingredients.find((req) => req.key === d.originalKey) || d;
    const substituteLabel = d.substituted ? ` <span class="substitute-note">(instead of ${escapeHTML(d.originalName)})</span>` : "";
    const stockText = d.item && d.item.unit === d.unit
      ? `${formatQty(d.item.qty)} ${escapeHTML(d.unit)} available`
      : `Not currently in your kitchen`;
    let substituteBox = "";
    if (!d.enough && !d.substituted) {
      const candidates = substitutionCandidatesFor(originalReq);
      if (candidates.length) {
        substituteBox = `<div class="substitute-box"><strong>Available substitute${candidates.length === 1 ? "" : "s"}</strong><div class="substitute-actions">${candidates.map((candidate) => `<button class="btn btn-small btn-secondary" data-use-substitute="${escapeHTML(originalReq.key)}" data-substitute-key="${escapeHTML(candidate.key)}" type="button">Use ${escapeHTML(candidate.name)} · ${formatQty(candidate.qty)} ${escapeHTML(candidate.unit)}</button>`).join("")}</div></div>`;
      }
    }
    if (d.substituted) {
      substituteBox = `<div class="substitute-box"><strong>Substitution selected</strong><p class="substitute-note">${escapeHTML(d.name)} will be used instead of ${escapeHTML(d.originalName)}.</p><div class="substitute-actions"><button class="btn btn-small btn-ghost" data-remove-substitute="${escapeHTML(d.originalKey)}" type="button">Use original ingredient</button></div></div>`;
    }
    const step = amountStep(d.unit);
    return `<div class="amount-row ${d.enough ? "" : "over-stock"}">
      <div class="amount-name">
        <strong>${d.enough ? "✓" : "✕"} ${escapeHTML(d.name)}${substituteLabel}</strong>
        <small>Suggested ${formatQty(d.suggestedQty)} ${escapeHTML(d.unit)} · ${escapeHTML(stockText)}</small>
      </div>
      <div class="amount-controls">
        <button class="step-btn" data-meal-amount-step="-${step}" data-amount-key="${escapeHTML(d.originalKey)}" type="button" aria-label="Reduce ${escapeHTML(d.name)}">−</button>
        <input data-meal-amount data-amount-key="${escapeHTML(d.originalKey)}" data-unit="${escapeHTML(d.unit)}" type="number" min="${step}" step="${step}" value="${formatQty(d.qty)}" aria-label="Amount of ${escapeHTML(d.name)}" />
        <span class="unit-label">${escapeHTML(d.unit)}</span>
        <button class="step-btn" data-meal-amount-step="${step}" data-amount-key="${escapeHTML(d.originalKey)}" type="button" aria-label="Increase ${escapeHTML(d.name)}">+</button>
      </div>
    </div>${substituteBox}`;
  }).join("");

  const statusHTML = availability.complete
    ? `<div class="cook-status good"><strong>Ready to cook.</strong>&nbsp; The exact amounts above will be deducted from your kitchen.</div>`
    : `<div class="cook-status"><strong>Missing ${missingCount} ingredient${missingCount === 1 ? "" : "s"}.</strong>&nbsp; Reduce an amount, add stock, or choose an available substitute.</div>`;

  document.getElementById("mealDialogContent").innerHTML = `
    <div id="mealLiveNutrition" class="live-nutrition"><span><strong data-live-calories>${resolved.calories}</strong> kcal</span><span><strong data-live-protein>${resolved.protein}</strong> g protein</span><span>${escapeHTML(recipe.time)}</span></div>
    <div class="meal-editor-toolbar v11"><p class="hint">Suggested amounts are only a starting point. Change grams, ml, slices or counts before cooking.</p><label class="serving-control">Scale recipe <select data-meal-servings><option value="1" ${(activeMealContext.servings || 1) === 1 ? "selected" : ""}>1 serving</option><option value="2" ${(activeMealContext.servings || 1) === 2 ? "selected" : ""}>2 servings</option><option value="3" ${(activeMealContext.servings || 1) === 3 ? "selected" : ""}>3 servings</option></select></label><button class="btn btn-small btn-ghost" data-reset-meal-amounts type="button">Reset suggested amounts</button></div>
    ${resolved.substitutionNotes.length ? `<div class="substitution-change"><strong>Adjusted nutrition:</strong> calories and protein have been recalculated for your substitution${resolved.substitutionNotes.length === 1 ? "" : "s"}.</div>` : ""}
    <h3>Ingredients</h3>
    <div class="meal-amount-editor">${ingredientHTML}${(recipe.optional || []).map((d) => `<div class="ingredient-line"><span>Optional · ${escapeHTML(d.name)}</span><strong>${formatQty(d.qty)} ${escapeHTML(d.unit)}</strong></div>`).join("")}</div>
    ${stapleInfo.length ? `<h3>Seasoning guide</h3><p class="hint">Suggested seasoning amounts are per serving${(activeMealContext.servings || 1) > 1 ? ` — multiply them by ${activeMealContext.servings}` : ""}. Pantry staples stay tracked as in stock / out rather than being deducted each time.</p><div class="ingredient-list">${stapleInfo.map((staple) => `<div class="ingredient-line ${staple.inStock ? "" : "missing"}"><span>${staple.inStock ? "✓" : "○"} ${escapeHTML(staple.name)}${staple.amount ? ` <small class="seasoning-amount">· ${escapeHTML(staple.amount)}</small>` : ""}</span><strong>${staple.inStock ? "In stock" : "Out / not listed"}</strong></div>`).join("")}</div>` : ""}
    ${resolved.substitutionNotes.length ? `<h3>Substitution changes</h3>${resolved.substitutionNotes.map((note) => `<div class="substitution-change">${escapeHTML(note)}</div>`).join("")}` : ""}
    <h3>How to make it</h3>
    ${recipe.methods.some((m) => m.toLowerCase().includes("microwave")) ? `<p class="hint"><strong>Microwave guide: ${Number(state.preferences?.microwaveWatts) || 800} W.</strong> Times are starting guides; use the food pack instructions when they differ.</p>` : ""}
    <ol class="instructions">${resolved.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
    ${statusHTML}
    ${recipe.source === "smart" ? `<div class="save-smart-note"><div><strong>Like this Smart Planner meal?</strong><br><small>Save the current ingredients and quantities as your own reusable recipe.</small></div><button class="btn btn-secondary" data-save-smart-recipe type="button">Save to My recipes</button></div>` : ""}
    <div class="dialog-actions">
      ${!availability.complete ? `<button class="btn btn-secondary" data-add-missing="${recipe.id}" type="button">Add missing to shopping</button>` : ""}
      ${missingStaples.length ? `<button class="btn btn-secondary" data-add-staples="${recipe.id}" type="button">Add missing staples</button>` : ""}
      ${availability.complete ? `<button class="btn btn-secondary" data-cook="${recipe.id}" type="button">Log meal now</button><button class="btn btn-primary" data-start-cooking="${recipe.id}" type="button">Start cooking →</button>` : `<button class="btn btn-primary" disabled type="button">Missing ${missingCount} ingredient${missingCount === 1 ? "" : "s"}</button>`}
    </div>`;
}

function addMissingToShopping(recipeId) {
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;
  const selections = activeMealContext?.recipeId === recipeId ? activeMealContext.selections : {};
  const amounts = activeMealContext?.recipeId === recipeId ? activeMealContext.amounts : {};
  const servings = activeMealContext?.recipeId === recipeId ? (activeMealContext.servings || 1) : 1;
  const resolved = resolveMeal(recipe, selections, amounts, servings);
  const availability = availabilityForIngredients(resolved.ingredients);
  availability.details.filter((d) => !d.enough).forEach((d) => {
    const sourceItem = state.inventory.find((item) => item.key === d.key && item.unit === d.unit);
    let needed = Math.max(d.qty, d.missingQty);
    if (sourceItem?.kind === "product" && sourceItem.product) {
      needed = sourceItem.product.trackingMode === "packs" ? Math.max(1, Math.ceil(needed)) : Math.max(needed, Number(sourceItem.product.packSize) || needed);
    }
    const existing = state.shopping.find((item) => item.key === d.key && item.unit === d.unit);
    if (existing) existing.qty = Math.max(existing.qty, needed);
    else {
      state.shopping.push({ id: uid(), key: d.key, name: d.name, qty: needed, unit: d.unit, reason: `For ${recipe.name}`, product: sourceItem?.kind === "product" ? structuredClone(sourceItem.product) : null, nutrition: sourceItem?.nutrition ? structuredClone(sourceItem.nutrition) : null });
    }
  });
  saveState();
  renderAll();
  showToast(`Missing ingredients for ${recipe.name} added to shopping.`);
}

function addMissingStaplesToShopping(recipeId) {
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;
  stapleAvailability(recipe).filter((s) => !s.inStock).forEach((s) => {
    const existing = state.shopping.find((x) => x.key === s.key);
    if (!existing) state.shopping.push({ id: uid(), key: s.key, name: s.name, qty: 1, unit: "stock", reason: `Pantry staple for ${recipe.name}`, staple: true });
  });
  saveState(); renderAll(); showToast("Missing pantry staples added to shopping.");
}

function cookRecipe(recipeId) {
  const recipe = recipes.find((r) => r.id === recipeId);
  if (!recipe) return;
  const selections = activeMealContext?.recipeId === recipeId ? activeMealContext.selections : {};
  const amounts = activeMealContext?.recipeId === recipeId ? activeMealContext.amounts : {};
  const servings = activeMealContext?.recipeId === recipeId ? (activeMealContext.servings || 1) : 1;
  const resolved = resolveMeal(recipe, selections, amounts, servings);
  const availability = availabilityForIngredients(resolved.ingredients);
  if (!availability.complete) return showToast("You are still missing ingredients for this meal.");

  const perServingDeductions = resolved.ingredients.map((req) => ({
    key: req.key, name: req.name, qty: req.qty, unit: req.unit,
  }));

  if (state.preferences.autoDeduct) {
    perServingDeductions.forEach((req) => {
      const item = findInventory(req.key);
      if (item && item.unit === req.unit) item.qty = Math.max(0, item.qty - req.qty);
    });
  }

  state.daily.calories += resolved.calories;
  state.daily.protein += resolved.protein;
  state.history.unshift({
    id: uid(),
    date: new Date().toISOString(),
    recipeId: recipe.id,
    name: recipe.name,
    type: recipe.type,
    baseCalories: resolved.calories,
    baseProtein: resolved.protein,
    calories: resolved.calories,
    protein: resolved.protein,
    servings: 1,
    status: "active",
    deducted: Boolean(state.preferences.autoDeduct),
    perServingDeductions,
    ingredientDetails: perServingDeductions.map((x) => ({ ...x })),
    substitutions: { ...selections },
  });
  if (state.history.length > 60) state.history.length = 60;
  if (state.preferences.autoLowStock) addLowStockToShopping();
  saveState();
  activeMealContext = null;
  const mealDialog = document.getElementById("mealDialog");
  if (mealDialog.open) mealDialog.close();
  renderAll();
  showToast(`${recipe.name} logged${state.preferences.autoDeduct ? " and ingredients deducted" : ""}.`);
}

function canApplyExtraDeductions(entry, servingsDelta) {
  if (!entry.deducted || servingsDelta <= 0) return { ok: true, missing: [] };
  const missing = (entry.perServingDeductions || []).filter((req) => {
    const item = findInventory(req.key);
    return !item || item.unit !== req.unit || item.qty < req.qty * servingsDelta;
  });
  return { ok: missing.length === 0, missing };
}

function adjustInventoryForHistory(entry, servingsDelta) {
  if (!entry.deducted || !servingsDelta) return;
  (entry.perServingDeductions || []).forEach((req) => {
    const amount = req.qty * Math.abs(servingsDelta);
    let item = findInventory(req.key);
    if (servingsDelta > 0) {
      if (item && item.unit === req.unit) item.qty = Math.max(0, item.qty - amount);
      return;
    }
    if (item && item.unit === req.unit) {
      item.qty += amount;
    } else {
      state.inventory.push({
        id: uid(), key: req.key, name: req.name, qty: amount, unit: req.unit,
        location: guessLocation(req.name), expiry: "", freshness: "auto", approx: true,
        lowThreshold: req.unit === "count" || req.unit === "slice" ? 2 : 100,
        staple: false,
      });
    }
  });
}

function cleanupLowStockShopping() {
  state.shopping = state.shopping.filter((shoppingItem) => {
    if (shoppingItem.reason !== "Low stock") return true;
    const item = findInventory(shoppingItem.key);
    if (!item) return true;
    return item.qty <= (item.lowThreshold || 0);
  });
}

function revertHistoryEntry(entry) {
  if (!entry || entry.status === "undone") return;
  adjustInventoryForHistory(entry, -Number(entry.servings || 1));
  state.daily.calories = Math.max(0, state.daily.calories - Number(entry.calories || 0));
  state.daily.protein = Math.max(0, state.daily.protein - Number(entry.protein || 0));
  cleanupLowStockShopping();
}

function undoHistoryEntry(entryId) {
  const entry = state.history.find((x) => x.id === entryId);
  if (!entry || entry.status === "undone") return;
  revertHistoryEntry(entry);
  entry.status = "undone";
  entry.undoneAt = new Date().toISOString();
  saveState();
  renderAll();
  showToast(`${entry.name} undone. Ingredients and nutrition were restored.`);
}

function deleteHistoryEntry(entryId) {
  const entry = state.history.find((x) => x.id === entryId);
  if (!entry) return;
  if (entry.status !== "undone") revertHistoryEntry(entry);
  state.history = state.history.filter((x) => x.id !== entryId);
  saveState();
  renderAll();
  showToast("Meal entry deleted.");
}

function undoLastMeal() {
  const entry = state.history.find((x) => historyLocalDate(x.date) === todayISO() && x.status !== "undone");
  if (!entry) return showToast("There is no active meal to undo today.");
  undoHistoryEntry(entry.id);
}

function entryActualIngredients(entry) {
  if (Array.isArray(entry.ingredientDetails) && entry.ingredientDetails.length) return entry.ingredientDetails.map((x) => ({ ...x }));
  const servings = Number(entry.servings || 1);
  return (entry.perServingDeductions || []).map((x) => ({ ...x, qty: Number(x.qty) * servings }));
}

function openHistoryEdit(entryId) {
  const entry = state.history.find((x) => x.id === entryId);
  if (!entry || entry.status === "undone") return;
  document.getElementById("historyEditId").value = entry.id;
  document.getElementById("historyEditTitle").textContent = entry.name;
  const ingredients = entryActualIngredients(entry);
  document.getElementById("historyIngredientEditor").innerHTML = ingredients.map((x, index) => {
    const step = amountStep(x.unit);
    return `<div class="amount-row" data-history-row="${index}">
      <div class="amount-name"><strong>${escapeHTML(x.name)}</strong><small>Currently logged: ${formatQty(x.qty)} ${escapeHTML(x.unit)}</small></div>
      <div class="amount-controls">
        <button class="step-btn" data-history-step="-${step}" data-history-index="${index}" type="button">−</button>
        <input data-history-amount data-history-index="${index}" data-key="${escapeHTML(x.key)}" data-name="${escapeHTML(x.name)}" data-unit="${escapeHTML(x.unit)}" data-original="${x.qty}" type="number" min="${step}" step="${step}" value="${formatQty(x.qty)}" />
        <span class="unit-label">${escapeHTML(x.unit)}</span>
        <button class="step-btn" data-history-step="${step}" data-history-index="${index}" type="button">+</button>
      </div>
    </div>`;
  }).join("");
  updateHistoryEditPreview();
  document.getElementById("historyEditDialog").showModal();
}

function readHistoryEditIngredients() {
  return [...document.querySelectorAll("#historyIngredientEditor [data-history-amount]")].map((input) => ({
    key: input.dataset.key,
    name: input.dataset.name,
    unit: input.dataset.unit,
    oldQty: Number(input.dataset.original),
    qty: Number(input.value),
  }));
}

function updatedNutritionForHistoryEntry(entry, ingredients) {
  let calories = Number(entry.calories || 0);
  let protein = Number(entry.protein || 0);
  ingredients.forEach((item) => {
    const delta = nutritionDelta(item.key, item.unit, item.qty - item.oldQty);
    calories += delta.calories;
    protein += delta.protein;
  });
  return { calories: Math.max(0, Math.round(calories)), protein: Math.max(0, Math.round(protein * 10) / 10) };
}

function updateHistoryEditPreview() {
  const entry = state.history.find((x) => x.id === document.getElementById("historyEditId").value);
  if (!entry) return;
  const ingredients = readHistoryEditIngredients();
  const invalid = ingredients.some((x) => !Number.isFinite(x.qty) || x.qty <= 0);
  if (invalid) {
    document.getElementById("historyEditPreview").textContent = "Enter a positive amount for every required ingredient.";
    return;
  }
  const n = updatedNutritionForHistoryEntry(entry, ingredients);
  document.getElementById("historyEditPreview").innerHTML = `<strong>Updated estimate:</strong> ${n.calories} kcal · ${formatQty(n.protein)} g protein`;
}

function saveHistoryEdit() {
  const entry = state.history.find((x) => x.id === document.getElementById("historyEditId").value);
  if (!entry || entry.status === "undone") return false;
  const ingredients = readHistoryEditIngredients();
  if (!ingredients.length || ingredients.some((x) => !Number.isFinite(x.qty) || x.qty <= 0)) return false;

  const missing = [];
  if (entry.deducted) {
    ingredients.forEach((x) => {
      const diff = x.qty - x.oldQty;
      if (diff <= 0) return;
      const item = findInventory(x.key);
      if (!item || item.unit !== x.unit || item.qty < diff) missing.push(`${x.name} (${formatQty(diff)} ${x.unit} extra needed)`);
    });
  }
  if (missing.length) {
    alert(`There is not enough stock for that correction:\n\n${missing.join("\n")}`);
    return false;
  }

  const oldCalories = Number(entry.calories || 0);
  const oldProtein = Number(entry.protein || 0);
  const n = updatedNutritionForHistoryEntry(entry, ingredients);

  if (entry.deducted) {
    ingredients.forEach((x) => {
      const diff = x.qty - x.oldQty;
      if (!diff) return;
      let item = findInventory(x.key);
      if (diff > 0) {
        if (item && item.unit === x.unit) item.qty = Math.max(0, item.qty - diff);
      } else {
        if (item && item.unit === x.unit) item.qty += Math.abs(diff);
        else state.inventory.push({ id: uid(), key: x.key, name: x.name, qty: Math.abs(diff), unit: x.unit, location: guessLocation(x.name), expiry: "", freshness: "auto", approx: true, lowThreshold: x.unit === "count" || x.unit === "slice" ? 2 : 100, staple: false });
      }
    });
  }

  const finalIngredients = ingredients.map((x) => ({ key: x.key, name: x.name, qty: x.qty, unit: x.unit }));
  entry.ingredientDetails = finalIngredients.map((x) => ({ ...x }));
  entry.perServingDeductions = finalIngredients.map((x) => ({ ...x }));
  entry.servings = 1;
  entry.calories = n.calories;
  entry.protein = n.protein;
  entry.baseCalories = n.calories;
  entry.baseProtein = n.protein;
  state.daily.calories = Math.max(0, state.daily.calories + (n.calories - oldCalories));
  state.daily.protein = Math.max(0, state.daily.protein + (n.protein - oldProtein));
  if (state.preferences.autoLowStock) addLowStockToShopping();
  cleanupLowStockShopping();
  saveState();
  renderAll();
  showToast(`${entry.name} amounts updated.`);
  return true;
}

function addLowStockToShopping() {
  state.inventory.forEach((item) => {
    if (item.staple) {
      if (item.qty > 0 || state.shopping.some((s) => s.key === item.key)) return;
      state.shopping.push({ id: uid(), key: item.key, name: item.name, qty: 1, unit: "stock", reason: "Pantry staple out", staple: true });
      return;
    }
    if (!item.lowThreshold || item.qty > item.lowThreshold) return;
    if (state.shopping.some((s) => s.key === item.key && s.unit === item.unit)) return;
    let restock;
    if (item.kind === "product" && item.product) {
      restock = item.product.trackingMode === "packs" ? 1 : Number(item.product.packSize) || 1;
    } else {
      restock = ["count", "slice", "pack"].includes(item.unit) ? Math.max(4, item.lowThreshold * 2) : Math.max(300, item.lowThreshold * 3);
    }
    state.shopping.push({
      id: uid(), key: item.key, name: item.name, qty: restock, unit: item.unit, reason: "Low stock",
      product: item.kind === "product" ? structuredClone(item.product) : null,
      nutrition: item.nutrition ? structuredClone(item.nutrition) : null,
    });
  });
}

function moveBoughtToKitchen(shoppingId) {
  const s = state.shopping.find((x) => x.id === shoppingId);
  if (!s) return;
  const existing = state.inventory.find((item) => item.key === s.key && item.unit === s.unit);
  if (existing) {
    existing.qty = s.unit === "stock" ? 1 : existing.qty + s.qty;
    if (s.product) { existing.kind = "product"; existing.product = structuredClone(s.product); }
    if (s.nutrition) existing.nutrition = structuredClone(s.nutrition);
  } else {
    state.inventory.push({
      id: uid(), key: s.key, name: s.name, qty: s.unit === "stock" ? 1 : s.qty, unit: s.unit,
      location: s.unit === "stock" ? "cupboard" : (s.product?.location || guessLocation(s.name)), expiry: "", freshness: "auto", approx: false,
      lowThreshold: s.unit === "stock" ? 0 : (["count", "slice", "pack"].includes(s.unit) ? 2 : 100), staple: s.unit === "stock" || Boolean(s.staple),
      kind: s.unit === "stock" ? "staple" : (s.product ? "product" : "generic"),
      product: s.product ? structuredClone(s.product) : null,
      nutrition: s.unit === "stock" ? null : (s.nutrition ? structuredClone(s.nutrition) : catalogNutritionRecord(s.key, s.unit)),
    });
  }
  state.shopping = state.shopping.filter((x) => x.id !== shoppingId);
  saveState();
  renderAll();
  showToast(`${s.name} moved into your kitchen.`);
}

function guessLocation(name) {
  const n = name.toLowerCase();
  if (n.includes("frozen")) return "freezer";
  if (["chicken", "turkey", "beef", "cheese", "yoghurt", "milk", "egg", "lettuce", "salad"].some((w) => n.includes(w))) return "fridge";
  if (["banana", "apple", "orange", "pear", "onion"].some((w) => n.includes(w))) return "counter";
  return "cupboard";
}

function formatQty(qty) {
  return Number.isInteger(qty) ? qty : Number(qty.toFixed(2));
}
function capitalise(str) { return str ? str[0].toUpperCase() + str.slice(1) : ""; }
function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[c]));
}
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}


// ---------- v1.1: ingredient nutrition + custom recipes ----------
let recipeDraftIngredients = [];
let recipeDraftStaples = [];

function refreshCustomRecipes() {
  for (let i = recipes.length - 1; i >= 0; i -= 1) {
    if (recipes[i].source === "custom") recipes.splice(i, 1);
  }
  (state.customRecipes || []).forEach((recipe) => recipes.push(structuredClone({ ...recipe, source: "custom" })));
}

function syncIngredientNutritionForm() {
  const staple = document.getElementById("ingredientStaple")?.checked;
  if (staple) return;
  const unit = document.getElementById("ingredientUnit").value;
  const basis = unit === "g" || unit === "ml" ? "per100" : "perUnit";
  const label = basis === "per100" ? `per 100 ${unit}` : `per 1 ${unit}`;
  document.getElementById("nutritionBasisHint").textContent = `Enter nutrition ${label}. Use the product label when available.`;
  const cal = document.getElementById("ingredientCalories").value;
  const protein = document.getElementById("ingredientProtein").value;
  const status = document.getElementById("ingredientNutritionStatus");
  status.textContent = cal !== "" && protein !== "" ? "Nutrition ready ✓" : "Calories and protein are needed for recipe calculations.";
  status.className = cal !== "" && protein !== "" ? "hint nutrition-ready" : "hint nutrition-missing";
}

function readIngredientNutritionForm(unit) {
  const values = {
    calories: document.getElementById("ingredientCalories").value,
    protein: document.getElementById("ingredientProtein").value,
    carbs: document.getElementById("ingredientCarbs").value,
    fat: document.getElementById("ingredientFat").value,
    fibre: document.getElementById("ingredientFibre").value,
  };
  if (values.calories === "" && values.protein === "" && values.carbs === "" && values.fat === "" && values.fibre === "") return null;
  return {
    basis: unit === "g" || unit === "ml" ? "per100" : "perUnit",
    calories: Number(values.calories) || 0,
    protein: Number(values.protein) || 0,
    carbs: Number(values.carbs) || 0,
    fat: Number(values.fat) || 0,
    fibre: Number(values.fibre) || 0,
    source: "custom",
  };
}

function fillGenericIngredientNutrition() {
  const name = document.getElementById("ingredientName").value.trim();
  const key = normaliseKey(name);
  const unit = document.getElementById("ingredientUnit").value;
  const record = catalogNutritionRecord(key, unit);
  if (!record) return showToast("No built-in generic estimate matches this ingredient. Enter the product-label values instead.");
  document.getElementById("ingredientCalories").value = record.calories;
  document.getElementById("ingredientProtein").value = record.protein;
  document.getElementById("ingredientCarbs").value = record.carbs;
  document.getElementById("ingredientFat").value = record.fat;
  document.getElementById("ingredientFibre").value = record.fibre;
  syncIngredientNutritionForm();
  showToast("Generic nutrition estimate loaded. Replace it with the packet label when possible.");
}

function recipeIngredientOptions(selectedKey = "") {
  return state.inventory.filter((x) => !x.staple).sort((a,b) => a.name.localeCompare(b.name)).map((item) =>
    `<option value="${escapeHTML(item.key)}" ${item.key === selectedKey ? "selected" : ""}>${escapeHTML(item.name)} · ${formatQty(item.qty)} ${escapeHTML(item.unit)}${item.nutrition ? " · nutrition ✓" : " · nutrition needed"}</option>`
  ).join("");
}

function recipeStapleOptions(selectedKey = "") {
  return state.inventory.filter((x) => x.staple).sort((a,b) => a.name.localeCompare(b.name)).map((item) =>
    `<option value="${escapeHTML(item.key)}" ${item.key === selectedKey ? "selected" : ""}>${escapeHTML(item.name)}${item.qty > 0 ? " · in stock" : " · out"}</option>`
  ).join("");
}

function normaliseRecipeDraftIngredient(row) {
  const item = findInventory(row.key);
  if (!item) return row;
  return { key: item.key, name: item.name, qty: Number(row.qty) || (item.unit === "g" || item.unit === "ml" ? 100 : 1), unit: item.unit };
}

function renderRecipeBuilderRows() {
  const ingredientWrap = document.getElementById("recipeIngredientRows");
  const stapleWrap = document.getElementById("recipeStapleRows");
  if (!ingredientWrap || !stapleWrap) return;
  if (!recipeDraftIngredients.length) ingredientWrap.innerHTML = `<div class="empty-state compact">No ingredients yet. Add at least one food from My kitchen.</div>`;
  else ingredientWrap.innerHTML = recipeDraftIngredients.map((row, index) => {
    const item = findInventory(row.key);
    return `<div class="recipe-builder-row" data-recipe-ingredient-row="${index}">
      <select data-recipe-ingredient-key="${index}">${recipeIngredientOptions(row.key)}</select>
      <input data-recipe-ingredient-qty="${index}" type="number" min="0.01" step="${amountStep(row.unit)}" value="${formatQty(row.qty)}" aria-label="Ingredient quantity" />
      <span class="recipe-builder-unit">${escapeHTML(row.unit)}</span>
      <button class="recipe-builder-remove" data-remove-recipe-ingredient="${index}" type="button">Remove</button>
      ${item?.nutrition ? "" : `<small class="nutrition-missing">Add nutrition to ${escapeHTML(row.name)} in My kitchen for accurate totals.</small>`}
    </div>`;
  }).join("");
  if (!recipeDraftStaples.length) stapleWrap.innerHTML = `<div class="empty-state compact">No seasonings added.</div>`;
  else stapleWrap.innerHTML = recipeDraftStaples.map((row, index) => `<div class="recipe-builder-row staple-row" data-recipe-staple-row="${index}">
    <select data-recipe-staple-key="${index}">${recipeStapleOptions(row.key)}</select>
    <input data-recipe-staple-amount="${index}" type="text" value="${escapeHTML(row.amount || "")}" placeholder="e.g. 1 tsp" />
    <button class="recipe-builder-remove" data-remove-recipe-staple="${index}" type="button">Remove</button>
  </div>`).join("");
  updateRecipeNutritionPreview();
}

function updateRecipeNutritionPreview() {
  const totals = nutritionForIngredients(recipeDraftIngredients);
  document.getElementById("recipeCaloriesPreview").textContent = `${Math.round(totals.calories)} kcal`;
  document.getElementById("recipeProteinPreview").textContent = `${formatQty(totals.protein)} g`;
  document.getElementById("recipeCarbsPreview").textContent = `${formatQty(totals.carbs)} g`;
  document.getElementById("recipeFatPreview").textContent = `${formatQty(totals.fat)} g`;
  document.getElementById("recipeFibrePreview").textContent = `${formatQty(totals.fibre)} g`;
  const warning = document.getElementById("recipeNutritionWarning");
  warning.hidden = totals.unknown.length === 0;
  warning.textContent = totals.unknown.length ? `Nutrition is incomplete for: ${[...new Set(totals.unknown)].join(", ")}. Edit those ingredients in My kitchen before saving this recipe.` : "";
}

function openRecipeDialog(recipe = null) {
  document.getElementById("recipeDialogTitle").textContent = recipe ? "Edit recipe" : "Create recipe";
  document.getElementById("recipeId").value = recipe?.id || "";
  document.getElementById("recipeName").value = recipe?.name || "";
  document.getElementById("recipeType").value = recipe?.type || "dinner";
  document.getElementById("recipeTime").value = parseInt(recipe?.time, 10) || 20;
  document.getElementById("recipeMethod").value = recipe?.methods?.[0] || "Air fryer";
  document.getElementById("recipeSteps").value = (recipe?.steps || []).join("\n");
  recipeDraftIngredients = (recipe?.ingredients || []).map((x) => ({ key: x.key, name: x.name, qty: Number(x.qty), unit: x.unit }));
  recipeDraftStaples = (recipe?.staples || []).map((x) => ({ key: x.key, name: x.name, amount: x.amount || "" }));
  renderRecipeBuilderRows();
  document.getElementById("recipeDialog").showModal();
}

function readRecipeBuilderFromDOM() {
  recipeDraftIngredients = recipeDraftIngredients.map((row, index) => {
    const key = document.querySelector(`[data-recipe-ingredient-key="${index}"]`)?.value || row.key;
    const item = findInventory(key);
    const qty = Number(document.querySelector(`[data-recipe-ingredient-qty="${index}"]`)?.value) || row.qty;
    return item ? { key: item.key, name: item.name, qty, unit: item.unit } : row;
  });
  recipeDraftStaples = recipeDraftStaples.map((row, index) => {
    const key = document.querySelector(`[data-recipe-staple-key="${index}"]`)?.value || row.key;
    const item = findInventory(key);
    const amount = document.querySelector(`[data-recipe-staple-amount="${index}"]`)?.value.trim() || "";
    return item ? { key: item.key, name: item.name, amount } : row;
  });
}

function saveCustomRecipeFromForm() {
  readRecipeBuilderFromDOM();
  const name = document.getElementById("recipeName").value.trim();
  const type = document.getElementById("recipeType").value;
  const timeMinutes = Number(document.getElementById("recipeTime").value);
  const method = document.getElementById("recipeMethod").value;
  const steps = document.getElementById("recipeSteps").value.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  if (!name || !recipeDraftIngredients.length || !steps.length || !Number.isFinite(timeMinutes) || timeMinutes <= 0) return false;
  const totals = nutritionForIngredients(recipeDraftIngredients);
  if (totals.unknown.length) {
    alert(`Add nutrition data in My kitchen before saving this recipe:\n\n${[...new Set(totals.unknown)].join("\n")}`);
    return false;
  }
  const id = document.getElementById("recipeId").value;
  const existing = state.customRecipes.find((x) => x.id === id);
  const recipe = {
    id: existing?.id || `custom-${uid()}`,
    name, type, time: `${Math.round(timeMinutes)} min`, methods: [method], source: "custom", baseServings: 1,
    calories: Math.round(totals.calories), protein: Math.round(totals.protein * 10) / 10,
    carbs: Math.round(totals.carbs * 10) / 10, fat: Math.round(totals.fat * 10) / 10, fibre: Math.round(totals.fibre * 10) / 10,
    ingredients: recipeDraftIngredients.map((x) => ({ ...x })), staples: recipeDraftStaples.map((x) => ({ ...x })), steps,
    createdAt: existing?.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  if (existing) Object.assign(existing, recipe);
  else state.customRecipes.unshift(recipe);
  saveState(); refreshCustomRecipes(); renderAll(); showToast(`${name} saved to My recipes.`); return true;
}

function duplicateCustomRecipe(id) {
  const recipe = state.customRecipes.find((x) => x.id === id);
  if (!recipe) return;
  const copy = structuredClone(recipe);
  copy.id = `custom-${uid()}`; copy.name = `${recipe.name} — copy`; copy.createdAt = new Date().toISOString(); copy.updatedAt = copy.createdAt;
  state.customRecipes.unshift(copy); saveState(); renderAll(); showToast("Recipe duplicated.");
}

function deleteCustomRecipe(id) {
  const recipe = state.customRecipes.find((x) => x.id === id);
  if (!recipe) return;
  if (!confirm(`Delete ${recipe.name} from My recipes?`)) return;
  state.customRecipes = state.customRecipes.filter((x) => x.id !== id); saveState(); renderAll(); showToast("Recipe deleted.");
}

function renderCustomRecipes() {
  const wrap = document.getElementById("customRecipeCards");
  if (!wrap) return;
  const q = document.getElementById("recipeSearch")?.value.trim().toLowerCase() || "";
  const type = document.getElementById("recipeTypeFilter")?.value || "all";
  const list = (state.customRecipes || []).filter((recipe) => (!q || recipe.name.toLowerCase().includes(q)) && (type === "all" || recipe.type === type));
  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state"><strong>No saved recipes yet.</strong><br>Create one from your kitchen, or save a Smart Planner meal you like.</div>`;
    return;
  }
  wrap.innerHTML = list.map((recipe) => {
    const availability = availabilityForIngredients(recipe.ingredients || []);
    return `<article class="my-recipe-card">
      <p class="eyebrow">${escapeHTML(recipe.type)} · MY RECIPE</p>
      <h3>${escapeHTML(recipe.name)}</h3>
      <div class="recipe-card-macros"><span><strong>${recipe.calories}</strong> kcal</span><span><strong>${formatQty(recipe.protein)} g</strong> protein</span><span>${formatQty(recipe.carbs || 0)} g carbs</span><span>${formatQty(recipe.fat || 0)} g fat</span><span>${formatQty(recipe.fibre || 0)} g fibre</span><span>${escapeHTML(recipe.time)}</span></div>
      <div class="badge-row"><span class="badge ${availability.complete ? "good" : "warn"}">${availability.complete ? "Everything available" : `Missing ${availability.details.filter((x) => !x.enough).length}`}</span><span class="badge">${escapeHTML(recipe.methods?.[0] || "Custom")}</span></div>
      <div class="card-actions"><button class="btn btn-primary" data-custom-view="${recipe.id}" type="button">View / cook</button><button class="btn btn-secondary" data-custom-edit="${recipe.id}" type="button">Edit</button><button class="btn btn-ghost" data-custom-duplicate="${recipe.id}" type="button">Duplicate</button><button class="btn btn-ghost" data-custom-delete="${recipe.id}" type="button">Delete</button></div>
    </article>`;
  }).join("");
}

function saveCurrentMealToMyRecipes() {
  if (!activeMealContext) return;
  const recipe = recipes.find((x) => x.id === activeMealContext.recipeId);
  if (!recipe) return;
  const resolved = resolveMeal(recipe, activeMealContext.selections, activeMealContext.amounts, activeMealContext.servings || 1);
  const totals = nutritionForIngredients(resolved.ingredients);
  const saved = {
    id: `custom-${uid()}`, name: recipe.name.replace(/^Smart\s+/i, ""), type: recipe.type, time: recipe.time,
    methods: [...(recipe.methods || [])], source: "custom", baseServings: 1,
    calories: Math.round(totals.calories || resolved.calories), protein: Math.round((totals.protein || resolved.protein) * 10) / 10,
    carbs: Math.round(totals.carbs * 10) / 10, fat: Math.round(totals.fat * 10) / 10, fibre: Math.round(totals.fibre * 10) / 10,
    ingredients: resolved.ingredients.map((x) => ({ key: x.key, name: x.name, qty: Number(x.qty), unit: x.unit })),
    staples: (recipe.staples || []).map((x) => ({ ...x })), steps: [...resolved.steps], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };
  state.customRecipes.unshift(saved); saveState(); refreshCustomRecipes(); renderAll(); showToast(`${saved.name} saved to My recipes.`);
}

// Tabs
function activateTab(tabId) {
  document.querySelectorAll(".tab, .mobile-tab").forEach((x) => x.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach((x) => x.classList.remove("active"));
  document.querySelectorAll(`[data-tab="${CSS.escape(tabId)}"]`).forEach((x) => x.classList.add("active"));
  document.getElementById(tabId)?.classList.add("active");
  if (["my-recipes", "settings"].includes(tabId)) document.getElementById("mobileMoreBtn")?.classList.add("active");
  if (window.matchMedia("(max-width: 780px)").matches) window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll(".tab, .mobile-tab[data-tab]").forEach((btn) => btn.addEventListener("click", () => activateTab(btn.dataset.tab)));
document.getElementById("mobileMoreBtn").addEventListener("click", () => document.getElementById("mobileMoreDialog").showModal());
document.getElementById("closeMobileMoreBtn").addEventListener("click", () => document.getElementById("mobileMoreDialog").close());
document.querySelectorAll(".mobile-more-link").forEach((btn) => btn.addEventListener("click", () => {
  document.getElementById("mobileMoreDialog").close();
  activateTab(btn.dataset.tab);
}));

// Smart planner
["smartMealType", "smartTimeLimit", "smartAppetite", "smartPriority", "smartOnlyAvailable"].forEach((id) => {
  document.getElementById(id).addEventListener("change", (e) => {
    const map = { smartMealType: "smartMealType", smartTimeLimit: "smartTimeLimit", smartAppetite: "smartAppetite", smartPriority: "smartPriority", smartOnlyAvailable: "smartOnlyAvailable" };
    const key = map[id];
    state.preferences[key] = id === "smartOnlyAvailable" ? e.target.checked : (id === "smartTimeLimit" ? Number(e.target.value) : e.target.value);
    saveState();
    renderSmartRecommendation();
    renderMeals();
  });
});
document.getElementById("smartRecommendBtn").addEventListener("click", () => { renderSmartRecommendation(); renderMeals(); showToast("Smart recommendations refreshed from your current kitchen and targets."); });
document.getElementById("differentIdeasBtn").addEventListener("click", () => {
  const shown = smartRecommendationCache.slice(0, 3).map((candidate) => candidate.recipe.id);
  state.preferences.smartRecentSuggestions = [...shown, ...(state.preferences.smartRecentSuggestions || [])].filter((id, index, list) => list.indexOf(id) === index).slice(0, 6);
  state.preferences.smartVariation = (Number(state.preferences.smartVariation) || 0) + 1;
  saveState();
  renderSmartRecommendation();
  renderMeals();
  showToast("Showing different ideas from your current kitchen.");
});
document.getElementById("smartRecommendation").addEventListener("click", (e) => {
  const view = e.target.closest("[data-smart-rank]");
  if (view) openSmartRecommendation(view.dataset.smartRank);
});

// Meal filters and actions
document.getElementById("mealTypeFilter").addEventListener("change", renderMeals);
document.getElementById("availabilityFilter").addEventListener("change", renderMeals);
document.getElementById("mealCards").addEventListener("click", (e) => {
  const view = e.target.closest("[data-view-meal]");
  const missing = e.target.closest("[data-add-missing]");
  if (view) openMeal(view.dataset.viewMeal);
  if (missing) addMissingToShopping(missing.dataset.addMissing);
});
document.getElementById("mealDialogContent").addEventListener("click", (e) => {
  const cook = e.target.closest("[data-cook]");
  const startCooking = e.target.closest("[data-start-cooking]");
  const missing = e.target.closest("[data-add-missing]");
  const staples = e.target.closest("[data-add-staples]");
  const useSubstitute = e.target.closest("[data-use-substitute]");
  const removeSubstitute = e.target.closest("[data-remove-substitute]");
  const amountStepBtn = e.target.closest("[data-meal-amount-step]");
  const resetAmounts = e.target.closest("[data-reset-meal-amounts]");
  const saveSmart = e.target.closest("[data-save-smart-recipe]");
  if (useSubstitute && activeMealContext) {
    activeMealContext.selections[useSubstitute.dataset.useSubstitute] = useSubstitute.dataset.substituteKey;
    delete activeMealContext.amounts[useSubstitute.dataset.useSubstitute];
    renderActiveMealDialog();
  }
  if (removeSubstitute && activeMealContext) {
    delete activeMealContext.selections[removeSubstitute.dataset.removeSubstitute];
    delete activeMealContext.amounts[removeSubstitute.dataset.removeSubstitute];
    renderActiveMealDialog();
  }
  if (amountStepBtn && activeMealContext) {
    const key = amountStepBtn.dataset.amountKey;
    const input = document.querySelector(`[data-meal-amount][data-amount-key="${CSS.escape(key)}"]`);
    const current = Number(input?.value) || 0;
    const delta = Number(amountStepBtn.dataset.mealAmountStep) || 0;
    const minimum = Math.abs(delta) || 0.1;
    activeMealContext.amounts[key] = Math.max(minimum, current + delta);
    renderActiveMealDialog();
  }
  if (resetAmounts && activeMealContext) {
    activeMealContext.amounts = {};
    activeMealContext.servings = 1;
    renderActiveMealDialog();
  }
  if (saveSmart) saveCurrentMealToMyRecipes();
  if (startCooking) startCookingMode(startCooking.dataset.startCooking);
  if (cook) cookRecipe(cook.dataset.cook);
  if (missing) addMissingToShopping(missing.dataset.addMissing);
  if (staples) addMissingStaplesToShopping(staples.dataset.addStaples);
});
document.getElementById("mealDialogContent").addEventListener("input", (e) => {
  const input = e.target.closest("[data-meal-amount]");
  if (!input || !activeMealContext) return;
  const value = Number(input.value);
  if (Number.isFinite(value) && value > 0) activeMealContext.amounts[input.dataset.amountKey] = value;
  const recipe = recipes.find((r) => r.id === activeMealContext.recipeId);
  if (recipe) {
    const preview = resolveMeal(recipe, activeMealContext.selections, activeMealContext.amounts, activeMealContext.servings || 1);
    const cal = document.querySelector("[data-live-calories]");
    const protein = document.querySelector("[data-live-protein]");
    if (cal) cal.textContent = preview.calories;
    if (protein) protein.textContent = preview.protein;
  }
});
document.getElementById("mealDialogContent").addEventListener("change", (e) => {
  const servingSelect = e.target.closest("[data-meal-servings]");
  if (servingSelect && activeMealContext) {
    const oldServings = Number(activeMealContext.servings || 1);
    const newServings = Number(servingSelect.value) || 1;
    const ratio = newServings / oldServings;
    Object.keys(activeMealContext.amounts || {}).forEach((key) => { activeMealContext.amounts[key] = Number(activeMealContext.amounts[key]) * ratio; });
    activeMealContext.servings = newServings;
    renderActiveMealDialog();
    return;
  }
  const input = e.target.closest("[data-meal-amount]");
  if (!input || !activeMealContext) return;
  const value = Number(input.value);
  if (Number.isFinite(value) && value > 0) activeMealContext.amounts[input.dataset.amountKey] = value;
  else delete activeMealContext.amounts[input.dataset.amountKey];
  // Defer the rerender so a Cook button click made while leaving the input is not swallowed.
  setTimeout(() => { if (activeMealContext && document.getElementById("mealDialog").open) renderActiveMealDialog(); }, 0);
});
document.getElementById("closeMealDialog").addEventListener("click", () => {
  activeMealContext = null;
  document.getElementById("mealDialog").close();
});

// Guided cooking mode
document.getElementById("closeCookingDialog").addEventListener("click", () => closeCookingMode(true));
document.getElementById("cookingTimerStart").addEventListener("click", startCurrentCookingTimer);
document.getElementById("cookingTimerPause").addEventListener("click", pauseCurrentCookingTimer);
document.getElementById("cookingTimerReset").addEventListener("click", resetCurrentCookingTimer);
document.getElementById("cookingPrevBtn").addEventListener("click", () => {
  if (!cookingModeState) return;
  cookingModeState.index = Math.max(0, cookingModeState.index - 1);
  renderCookingMode();
});
document.getElementById("cookingNextBtn").addEventListener("click", () => {
  if (!cookingModeState) return;
  const plan = buildCookingPlan(cookingModeState.resolved);
  if (cookingModeState.index >= plan.length) {
    const activeTimers = Object.values(cookingModeState.timers || {}).filter((t) => t.status === "running" || t.status === "paused");
    if (activeTimers.length && !confirm(`${activeTimers.length} cooking timer${activeTimers.length === 1 ? " is" : "s are"} not finished. Log the meal anyway?`)) return;
    const recipeId = cookingModeState.recipeId;
    stopCookingTimerInterval();
    const dialog = document.getElementById("cookingDialog");
    if (dialog.open) dialog.close();
    cookingModeState = null;
    cookRecipe(recipeId);
    return;
  }
  cookingModeState.index += 1;
  renderCookingMode();
});
document.getElementById("cookingActiveTimers").addEventListener("click", (e) => {
  const jump = e.target.closest("[data-jump-cooking-step]");
  if (!jump || !cookingModeState) return;
  cookingModeState.index = Number(jump.dataset.jumpCookingStep) || 0;
  renderCookingMode();
});

// Today / meal history
document.getElementById("todayMealList").addEventListener("click", (e) => {
  const edit = e.target.closest("[data-history-edit]");
  const undo = e.target.closest("[data-history-undo]");
  const del = e.target.closest("[data-history-delete]");
  if (edit) openHistoryEdit(edit.dataset.historyEdit);
  if (undo && confirm("Undo this meal? Its calories/protein will be removed and deducted ingredients will be returned to your kitchen.")) undoHistoryEntry(undo.dataset.historyUndo);
  if (del && confirm("Delete this meal entry? If it is still active, its nutrition and deducted ingredients will also be reversed.")) deleteHistoryEntry(del.dataset.historyDelete);
});
document.getElementById("undoLastMealBtn").addEventListener("click", () => {
  if (confirm("Undo the most recently logged meal?")) undoLastMeal();
});
document.getElementById("showUndoneMeals").addEventListener("change", renderToday);
document.getElementById("historyIngredientEditor").addEventListener("input", (e) => {
  if (e.target.closest("[data-history-amount]")) updateHistoryEditPreview();
});
document.getElementById("historyIngredientEditor").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-history-step]");
  if (!btn) return;
  const input = document.querySelector(`#historyIngredientEditor [data-history-amount][data-history-index="${btn.dataset.historyIndex}"]`);
  if (!input) return;
  const delta = Number(btn.dataset.historyStep) || 0;
  const min = Math.abs(delta) || 0.1;
  input.value = formatQty(Math.max(min, (Number(input.value) || 0) + delta));
  updateHistoryEditPreview();
});
document.getElementById("historyEditForm").addEventListener("submit", (e) => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault();
  if (saveHistoryEdit()) document.getElementById("historyEditDialog").close();
});

// My recipes / recipe builder
document.getElementById("addRecipeBtn").addEventListener("click", () => openRecipeDialog());
document.getElementById("recipeSearch").addEventListener("input", renderCustomRecipes);
document.getElementById("recipeTypeFilter").addEventListener("change", renderCustomRecipes);
document.getElementById("customRecipeCards").addEventListener("click", (e) => {
  const view = e.target.closest("[data-custom-view]");
  const edit = e.target.closest("[data-custom-edit]");
  const duplicate = e.target.closest("[data-custom-duplicate]");
  const del = e.target.closest("[data-custom-delete]");
  if (view) { refreshCustomRecipes(); openMeal(view.dataset.customView); }
  if (edit) openRecipeDialog(state.customRecipes.find((x) => x.id === edit.dataset.customEdit));
  if (duplicate) duplicateCustomRecipe(duplicate.dataset.customDuplicate);
  if (del) deleteCustomRecipe(del.dataset.customDelete);
});
document.getElementById("addRecipeIngredientBtn").addEventListener("click", () => {
  readRecipeBuilderFromDOM();
  const first = state.inventory.find((x) => !x.staple);
  if (!first) return showToast("Add a food ingredient to My kitchen first.");
  recipeDraftIngredients.push({ key: first.key, name: first.name, qty: first.unit === "g" || first.unit === "ml" ? 100 : 1, unit: first.unit });
  renderRecipeBuilderRows();
});
document.getElementById("addRecipeStapleBtn").addEventListener("click", () => {
  readRecipeBuilderFromDOM();
  const first = state.inventory.find((x) => x.staple);
  if (!first) return showToast("Add pantry staples to My kitchen first.");
  recipeDraftStaples.push({ key: first.key, name: first.name, amount: "1 tsp" });
  renderRecipeBuilderRows();
});
document.getElementById("recipeIngredientRows").addEventListener("change", (e) => {
  const select = e.target.closest("[data-recipe-ingredient-key]");
  const qty = e.target.closest("[data-recipe-ingredient-qty]");
  if (select) {
    const index = Number(select.dataset.recipeIngredientKey); const item = findInventory(select.value);
    if (item) recipeDraftIngredients[index] = { key: item.key, name: item.name, qty: item.unit === "g" || item.unit === "ml" ? 100 : 1, unit: item.unit };
    renderRecipeBuilderRows(); return;
  }
  if (qty) { recipeDraftIngredients[Number(qty.dataset.recipeIngredientQty)].qty = Number(qty.value) || 0; updateRecipeNutritionPreview(); }
});
document.getElementById("recipeIngredientRows").addEventListener("input", (e) => {
  const qty = e.target.closest("[data-recipe-ingredient-qty]");
  if (qty) { recipeDraftIngredients[Number(qty.dataset.recipeIngredientQty)].qty = Number(qty.value) || 0; updateRecipeNutritionPreview(); }
});
document.getElementById("recipeIngredientRows").addEventListener("click", (e) => {
  const remove = e.target.closest("[data-remove-recipe-ingredient]");
  if (!remove) return; readRecipeBuilderFromDOM(); recipeDraftIngredients.splice(Number(remove.dataset.removeRecipeIngredient), 1); renderRecipeBuilderRows();
});
document.getElementById("recipeStapleRows").addEventListener("change", (e) => {
  const select = e.target.closest("[data-recipe-staple-key]");
  if (select) { const index = Number(select.dataset.recipeStapleKey); const item = findInventory(select.value); if (item) recipeDraftStaples[index] = { key: item.key, name: item.name, amount: recipeDraftStaples[index]?.amount || "1 tsp" }; renderRecipeBuilderRows(); }
});
document.getElementById("recipeStapleRows").addEventListener("input", (e) => {
  const amount = e.target.closest("[data-recipe-staple-amount]"); if (amount) recipeDraftStaples[Number(amount.dataset.recipeStapleAmount)].amount = amount.value;
});
document.getElementById("recipeStapleRows").addEventListener("click", (e) => {
  const remove = e.target.closest("[data-remove-recipe-staple]"); if (!remove) return; readRecipeBuilderFromDOM(); recipeDraftStaples.splice(Number(remove.dataset.removeRecipeStaple), 1); renderRecipeBuilderRows();
});
document.getElementById("recipeForm").addEventListener("submit", (e) => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault(); if (saveCustomRecipeFromForm()) document.getElementById("recipeDialog").close();
});

// Inventory
document.getElementById("addProductBtn").addEventListener("click", () => openProductDialog());
document.getElementById("addPurchaseBtn").addEventListener("click", () => openPurchaseDialog());
document.getElementById("addIngredientBtn").addEventListener("click", () => openIngredientDialog());
document.getElementById("purchaseIngredient").addEventListener("change", syncPurchaseForm);
["purchasePackSize", "purchasePacks", "purchaseUnit"].forEach((id) => document.getElementById(id).addEventListener("input", updatePurchaseTotal));
document.getElementById("purchaseForm").addEventListener("submit", (e) => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault();
  if (savePurchaseFromForm()) document.getElementById("purchaseDialog").close();
});

["productUnitsPerPack", "productPackSize", "productPacks", "productPackUnit", "productTrackingMode", "productNutritionBasis", "productServingSize", "productCalories", "productProtein", "productCarbs", "productFat", "productFibre"].forEach((id) => {
  document.getElementById(id).addEventListener("input", syncProductForm);
  document.getElementById(id).addEventListener("change", syncProductForm);
});
document.getElementById("savedProductSelect").addEventListener("change", (e) => {
  const product = state.productLibrary.find((entry) => entry.productId === e.target.value);
  if (product) applyProductTemplate(product);
});
document.getElementById("lookupSavedBarcodeBtn").addEventListener("click", lookupAndApplySavedBarcode);
document.getElementById("productBarcode").addEventListener("change", lookupAndApplySavedBarcode);
document.getElementById("scanBarcodeBtn").addEventListener("click", startBarcodeScanner);
document.getElementById("stopBarcodeScannerBtn").addEventListener("click", () => stopBarcodeScanner());
document.getElementById("closeBarcodeScannerBtn").addEventListener("click", () => stopBarcodeScanner());
document.getElementById("barcodeScannerDialog").addEventListener("close", () => stopBarcodeScanner(false));
document.getElementById("productForm").addEventListener("submit", (e) => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault();
  if (saveProductFromForm()) document.getElementById("productDialog").close();
});
document.getElementById("inventorySearch").addEventListener("input", renderInventory);
document.getElementById("locationFilter").addEventListener("change", renderInventory);
document.getElementById("inventoryTypeFilter").addEventListener("change", renderInventory);
document.getElementById("ingredientStaple").addEventListener("change", () => { syncStapleForm(); syncIngredientNutritionForm(); });
document.getElementById("ingredientUnit").addEventListener("change", syncIngredientNutritionForm);
["ingredientCalories","ingredientProtein","ingredientCarbs","ingredientFat","ingredientFibre"].forEach((id) => document.getElementById(id).addEventListener("input", syncIngredientNutritionForm));
document.getElementById("ingredientUseGeneric").addEventListener("click", fillGenericIngredientNutrition);
document.getElementById("inventoryTableBody").addEventListener("click", (e) => {
  const edit = e.target.closest("[data-edit]");
  const editProduct = e.target.closest("[data-edit-product]");
  const restock = e.target.closest("[data-restock]");
  const del = e.target.closest("[data-delete]");
  const adjust = e.target.closest("[data-adjust]");
  const toggleStaple = e.target.closest("[data-toggle-staple]");
  if (edit) openIngredientDialog(state.inventory.find((i) => i.id === edit.dataset.edit));
  if (editProduct) openProductDialog(state.inventory.find((i) => i.id === editProduct.dataset.editProduct), "edit");
  if (restock) {
    const item = state.inventory.find((i) => i.id === restock.dataset.restock);
    if (item?.kind === "product") openProductDialog(item, "restock");
    else if (item) openPurchaseDialog(item.id);
  }
  if (del) {
    const item = state.inventory.find((i) => i.id === del.dataset.delete);
    if (item && confirm(`Delete ${item.name} from your kitchen?`)) {
      state.inventory = state.inventory.filter((i) => i.id !== item.id);
      saveState(); renderAll();
    }
  }
  if (toggleStaple) {
    const item = state.inventory.find((i) => i.id === toggleStaple.dataset.toggleStaple);
    if (item) {
      item.qty = item.qty > 0 ? 0 : 1;
      if (state.preferences.autoLowStock) addLowStockToShopping();
      saveState(); renderAll();
    }
  }
  if (adjust) {
    const item = state.inventory.find((i) => i.id === adjust.dataset.adjust);
    if (item) {
      item.qty = Math.max(0, item.qty + Number(adjust.dataset.delta));
      if (state.preferences.autoLowStock) addLowStockToShopping();
      saveState(); renderAll();
    }
  }
});

document.getElementById("ingredientForm").addEventListener("submit", (e) => {
  if (e.submitter?.value === "cancel") return;
  e.preventDefault();
  saveIngredientFromForm();
  document.getElementById("ingredientDialog").close();
});

// Shopping
document.getElementById("shoppingList").addEventListener("click", (e) => {
  const bought = e.target.closest("[data-bought]");
  const remove = e.target.closest("[data-remove-shopping]");
  if (bought) moveBoughtToKitchen(bought.dataset.bought);
  if (remove) {
    state.shopping = state.shopping.filter((s) => s.id !== remove.dataset.removeShopping);
    saveState(); renderShopping();
  }
});
document.getElementById("clearShoppingBtn").addEventListener("click", () => {
  if (!state.shopping.length) return;
  if (confirm("Clear the whole shopping list?")) {
    state.shopping = []; saveState(); renderShopping();
  }
});

// Settings
document.getElementById("saveTargetsBtn").addEventListener("click", () => {
  const calories = Number(document.getElementById("settingsCalories").value);
  const protein = Number(document.getElementById("settingsProtein").value);
  if (!(calories >= 800 && calories <= 5000) || !(protein >= 20 && protein <= 400)) {
    showToast("Enter calories from 800–5,000 and protein from 20–400 g.");
    return;
  }
  state.goals.calories = calories;
  state.goals.protein = protein;
  state.goals.source = "manual";
  state.onboardingComplete = true;
  saveState(); renderAll(); showToast("Targets updated.");
});
document.getElementById("recalculateTargetsBtn").addEventListener("click", openOnboarding);
document.getElementById("closeOnboardingBtn").addEventListener("click", closeOnboarding);
document.getElementById("onboardingDialog").addEventListener("cancel", (e) => {
  if (!state.onboardingComplete) e.preventDefault();
  else document.body.classList.remove("onboarding-active");
});
document.getElementById("profileGoal").addEventListener("change", syncGoalRateVisibility);
document.getElementById("profileUnits").addEventListener("change", syncProfileMeasurementVisibility);
document.getElementById("estimateTargetsBtn").addEventListener("click", calculateOnboardingEstimate);
document.getElementById("onboardingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!document.getElementById("onboardingForm").reportValidity()) return;
  const profile = profileFromForm();
  if (!estimateNutritionTargets(profile) || document.getElementById("onboardingEstimate").hidden) return;
  const calories = Number(document.getElementById("estimatedCalories").value);
  const protein = Number(document.getElementById("estimatedProtein").value);
  if (!(calories >= 800 && calories <= 5000) || !(protein >= 20 && protein <= 400)) return;
  state.profile = profile;
  state.goals = { calories, protein, source: "estimated" };
  state.onboardingComplete = true;
  saveState();
  closeOnboarding();
  renderAll();
  showToast("Your estimated targets are ready. Add food to your kitchen next.");
});
document.getElementById("loadDemoFromOnboardingBtn").addEventListener("click", () => {
  if (confirm("Load the optional demo kitchen and demo targets? This is only sample data.")) loadExplicitDemoData();
});
[
  ["prefAirFryer", "airFryer"], ["prefMicrowave", "microwave"], ["prefHobException", "hobException"],
  ["prefOvenException", "ovenException"], ["autoDeduct", "autoDeduct"], ["autoLowStock", "autoLowStock"],
].forEach(([id, key]) => document.getElementById(id).addEventListener("change", (e) => {
  state.preferences[key] = e.target.checked; saveState(); renderMeals();
}));
document.getElementById("appearanceTheme").addEventListener("change", (e) => {
  const theme = ["default", "sage", "dark"].includes(e.target.value) ? e.target.value : "default";
  state.preferences.theme = theme;
  applyTheme(theme);
  updateThemePreview(theme);
  saveState();
  const label = { default: "Plum & cream", sage: "Sage green", dark: "Dark" }[theme];
  showToast(`${label} theme selected.`);
});

document.getElementById("microwaveWatts").addEventListener("change", (e) => {
  state.preferences.microwaveWatts = Number(e.target.value) || 800;
  saveState();
  renderMeals();
  showToast(`Microwave guide set to ${state.preferences.microwaveWatts} W.`);
});

document.getElementById("exportBtn").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `pantry-meal-planner-backup-${todayISO()}.json`; a.click();
  URL.revokeObjectURL(url);
});
document.getElementById("importInput").addEventListener("change", async (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const imported = JSON.parse(await file.text());
    if (!imported.inventory || !imported.goals) throw new Error("Invalid backup");
    state = migrateState(imported); saveState(); renderAll(); showToast("Backup imported.");
  } catch {
    alert("That file does not look like a Pantry Meal Planner backup.");
  } finally { e.target.value = ""; }
});

document.getElementById("resetDemoBtn").addEventListener("click", () => {
  if (!confirm("Replace your current browser data with the optional demo kitchen? Export a backup first if you want to keep your current data.")) return;
  loadExplicitDemoData();
});

document.getElementById("deleteAllDataBtn").addEventListener("click", () => {
  if (!confirm("Delete all Pantry Meal Planner data saved in this browser and start fresh? This removes your profile, targets, kitchen, meals, recipes, shopping list and saved products. Export a backup first if you may want them later.")) return;
  resetToFreshState();
});

renderAll();
