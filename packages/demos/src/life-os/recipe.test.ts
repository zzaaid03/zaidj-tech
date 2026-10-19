import { describe, expect, it } from 'vitest';
import { DEMO_RECIPE, formatFraction, formatTimer, scaledQuantity, type RecipeIngredient } from './recipe';

const byName = (name: string): RecipeIngredient => {
  const found = DEMO_RECIPE.ingredients.find((i) => i.name === name);
  if (!found) throw new Error(`no ingredient ${name}`);
  return found;
};

describe('scaledQuantity', () => {
  it('returns the base amount at the base servings', () => {
    expect(scaledQuantity(byName('penne'), 2, 2)).toBe('200 g');
    expect(scaledQuantity(byName('garlic cloves'), 2, 2)).toBe('2');
  });

  it('scales every numeric quantity up', () => {
    expect(scaledQuantity(byName('penne'), 2, 4)).toBe('400 g');
    expect(scaledQuantity(byName('double cream'), 2, 4)).toBe('200 ml');
    expect(scaledQuantity(byName('olive oil'), 2, 4)).toBe('2 tbsp');
    expect(scaledQuantity(byName('garlic cloves'), 2, 6)).toBe('6');
  });

  it('rolls grams over to kilograms when scaling up past 1000', () => {
    expect(scaledQuantity(byName('tomato passata'), 2, 6)).toBe('1.2 kg');
  });

  it('scales every numeric quantity down', () => {
    expect(scaledQuantity(byName('penne'), 2, 1)).toBe('100 g');
    expect(scaledQuantity(byName('parmesan'), 2, 1)).toBe('15 g');
    expect(scaledQuantity(byName('olive oil'), 2, 1)).toBe('½ tbsp');
    expect(scaledQuantity(byName('garlic cloves'), 2, 1)).toBe('1');
  });

  it('leaves a quantity with no number in it unchanged', () => {
    expect(scaledQuantity(byName('salt'), 2, 4)).toBeNull();
    expect(scaledQuantity(byName('black pepper'), 2, 1)).toBeNull();
    expect(byName('salt').amount).toBeNull();
  });
});

describe('formatFraction', () => {
  it('snaps to the nearest kitchen fraction', () => {
    expect(formatFraction(1.5)).toBe('1½');
    expect(formatFraction(0.33)).toBe('⅓');
    expect(formatFraction(2.9)).toBe('3');
    expect(formatFraction(0.05)).toBe('¼');
  });
});

describe('formatTimer', () => {
  it('formats a countdown as m:ss', () => {
    expect(formatTimer(30)).toBe('0:30');
    expect(formatTimer(605)).toBe('10:05');
  });
});
