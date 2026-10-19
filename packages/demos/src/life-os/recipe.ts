/*
  Recipe model, the canned demo recipe, and servings scaling for the Life OS
  recipes screens. Ported from the real app:
  - model fields: lib/features/recipes/data/models/recipe.dart
  - DEMO_RECIPE: lib/features/demo/data/demo_recipes.dart (the app's own
    demo-mode fixture, "Creamy Tomato Pasta", the one with a 30 second timer)
  - scaling and formatting: lib/features/recipes/domain/scaling.dart

  Scaling happens here, never by asking the model again: it is instant,
  free, and cannot change the dish.
*/

export interface RecipeIngredient {
  name: string;
  // null means "to taste": there is no number to scale.
  amount: number | null;
  unit?: string;
  prep?: string;
  staple?: boolean;
}

export interface RecipeStep {
  text: string;
  timerSeconds?: number;
  timerLabel?: string;
  ingredients: number[];
}

export interface Recipe {
  title: string;
  emoji: string;
  description: string;
  gradient: [string, string];
  servings: number;
  prepMinutes: number;
  cookMinutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  tips: string[];
}

export const DEMO_RECIPE: Recipe = {
  title: 'Creamy Tomato Pasta',
  emoji: '🍝',
  description:
    'A quick weeknight pasta in a silky tomato and parmesan sauce, ready in about 20 minutes.',
  gradient: ['#F28B66', '#C8423B'],
  servings: 2,
  prepMinutes: 5,
  cookMinutes: 15,
  difficulty: 'easy',
  ingredients: [
    { name: 'penne', amount: 200, unit: 'g' },
    { name: 'olive oil', amount: 1, unit: 'tbsp', staple: true },
    { name: 'garlic cloves', amount: 2, prep: 'finely chopped' },
    { name: 'tomato passata', amount: 400, unit: 'g' },
    { name: 'double cream', amount: 100, unit: 'ml' },
    { name: 'parmesan', amount: 30, unit: 'g', prep: 'finely grated' },
    { name: 'fresh basil', amount: 10, unit: 'g', prep: 'torn' },
    { name: 'salt', amount: null, staple: true },
    { name: 'black pepper', amount: null, staple: true },
  ],
  steps: [
    {
      text: 'Bring a large pan of well salted water to the boil and cook the penne until just tender.',
      timerSeconds: 600,
      timerLabel: 'Cook pasta',
      ingredients: [0, 7],
    },
    {
      text: 'Meanwhile, warm the olive oil in a frying pan and fry the garlic until fragrant but not brown.',
      timerSeconds: 30,
      timerLabel: 'Fry garlic',
      ingredients: [1, 2],
    },
    {
      text: 'Pour in the passata and let it bubble gently to thicken.',
      timerSeconds: 480,
      timerLabel: 'Simmer sauce',
      ingredients: [3],
    },
    {
      text: 'Stir in the cream and parmesan, then season with salt and pepper.',
      ingredients: [4, 5, 8],
    },
    {
      text: 'Drain the pasta, toss it through the sauce with a splash of the cooking water, and finish with the basil.',
      ingredients: [6],
    },
  ],
  tips: ['Save a mug of pasta water before draining. It makes the sauce glossy.'],
};

/**
 * The text for an ingredient's amount scaled from the recipe's base servings
 * to `servings`, e.g. "1.5 kg", "1½", "2 tbsp". Null for a "to taste"
 * ingredient, which never scales.
 */
export function scaledQuantity(
  ingredient: RecipeIngredient,
  baseServings: number,
  servings: number,
): string | null {
  if (ingredient.amount == null) return null;
  return formatQuantity((ingredient.amount * servings) / baseServings, ingredient.unit);
}

/**
 * Formats an amount of a unit for a cook to read.
 * - g / ml: whole numbers, rounded to 5 from 100 up, rolled over to kg / l from 1000.
 * - kg / l: up to two decimals, trailing zeros dropped.
 * - spoons and plain counts: the nearest kitchen fraction ("1½", "¾ tsp").
 * - any other unit: up to one decimal.
 */
export function formatQuantity(amount: number, unit?: string): string {
  const u = unit?.trim();
  const lower = u?.toLowerCase();

  if (lower === 'g' || lower === 'ml') {
    if (amount >= 1000) {
      return `${decimal(amount / 1000, 2)} ${lower === 'g' ? 'kg' : 'l'}`;
    }
    const rounded = amount >= 100 ? Math.round(amount / 5) * 5 : amount < 1 ? 1 : Math.round(amount);
    return `${rounded} ${u}`;
  }

  if (lower === 'kg' || lower === 'l') return `${decimal(amount, 2)} ${u}`;

  if (!u || lower === 'tsp' || lower === 'tbsp' || lower === 'cup' || lower === 'cups') {
    const text = formatFraction(amount);
    return u ? `${text} ${u}` : text;
  }

  return `${decimal(amount, 1)} ${u}`;
}

const FRACTIONS: Array<[number, string]> = [
  [0.25, '¼'],
  [1 / 3, '⅓'],
  [0.5, '½'],
  [2 / 3, '⅔'],
  [0.75, '¾'],
];

/**
 * A whole number plus the nearest of ¼ ⅓ ½ ⅔ ¾, e.g. 1.5 is "1½", 2.9 is "3".
 * Anything near zero shows as "¼" rather than "0", since the ingredient is
 * still needed.
 */
export function formatFraction(value: number): string {
  let whole = Math.floor(value);
  const rest = value - whole;

  // undefined: round down to the whole; '': round up; otherwise a glyph.
  let glyph: string | undefined;
  let best = rest;
  if (1 - rest < best) {
    best = 1 - rest;
    glyph = '';
  }
  for (const [fraction, text] of FRACTIONS) {
    const d = Math.abs(rest - fraction);
    if (d < best) {
      best = d;
      glyph = text;
    }
  }

  if (glyph === '') {
    whole += 1;
    glyph = undefined;
  }
  if (whole === 0 && glyph === undefined) return '¼';
  if (whole === 0) return glyph as string;
  return glyph === undefined ? `${whole}` : `${whole}${glyph}`;
}

function decimal(value: number, places: number): string {
  let text = value.toFixed(places);
  if (text.includes('.')) text = text.replace(/0+$/, '').replace(/\.$/, '');
  return text;
}

/** "30 sec", "8 min", or "1:30", matching the real app's timer start label. */
export function durationWords(seconds: number): string {
  if (seconds % 60 === 0) return `${seconds / 60} min`;
  if (seconds < 60) return `${seconds} sec`;
  return formatTimer(seconds);
}

/** m:ss for a countdown readout. */
export function formatTimer(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
