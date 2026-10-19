import { useState } from 'react';
import styles from '../life-os.module.css';
import { scaledQuantity, type Recipe } from '../recipe';

export interface RecipeScreenProps {
  recipe: Recipe;
  onStartCooking: () => void;
}

const MIN_SERVINGS = 1;
const MAX_SERVINGS = 12;

export default function RecipeScreen({ recipe, onStartCooking }: RecipeScreenProps) {
  const [servings, setServings] = useState(recipe.servings);
  const [picking, setPicking] = useState(false);
  // Staples start unticked, everything else ticked, like the real sheet.
  const [ticked, setTicked] = useState<boolean[]>(() => recipe.ingredients.map((i) => !i.staple));
  const [message, setMessage] = useState<string | null>(null);

  const count = ticked.filter(Boolean).length;

  const openPicker = () => {
    setTicked(recipe.ingredients.map((i) => !i.staple));
    setMessage(null);
    setPicking(true);
  };

  const confirm = () => {
    setPicking(false);
    setMessage(count === 1 ? 'Added 1 item to your list' : `Added ${count} items to your list`);
  };

  const quantity = (index: number) =>
    scaledQuantity(recipe.ingredients[index], recipe.servings, servings) ?? 'to taste';

  return (
    <div className={styles.resultsContent}>
      <div
        className={styles.recipeBadge}
        style={{ background: `linear-gradient(135deg, ${recipe.gradient[0]}, ${recipe.gradient[1]})` }}
        aria-hidden="true"
      >
        <span className={styles.recipeBadgeEmoji}>{recipe.emoji}</span>
      </div>
      <h3 className={styles.recipeTitle}>{recipe.title}</h3>
      <p className={styles.jobSummary}>{recipe.description}</p>
      <div className={styles.cardMetaRow}>
        <span className={styles.dueHint}>Prep {recipe.prepMinutes} min</span>
        <span className={styles.dueHint}>Cook {recipe.cookMinutes} min</span>
        <span className={styles.dueHint}>{recipe.difficulty}</span>
      </div>

      <div className={styles.stepperRow}>
        <button
          type="button"
          className={styles.stepperButton}
          aria-label="Fewer servings"
          disabled={servings <= MIN_SERVINGS}
          onClick={() => setServings((s) => Math.max(MIN_SERVINGS, s - 1))}
        >
          -
        </button>
        <span className={styles.stepperValue} aria-live="polite">
          {servings} {servings === 1 ? 'serving' : 'servings'}
        </span>
        <button
          type="button"
          className={styles.stepperButton}
          aria-label="More servings"
          disabled={servings >= MAX_SERVINGS}
          onClick={() => setServings((s) => Math.min(MAX_SERVINGS, s + 1))}
        >
          +
        </button>
      </div>

      <h3 className={styles.sectionHeading}>Ingredients ({recipe.ingredients.length})</h3>
      <div className={styles.card}>
        {recipe.ingredients.map((ingredient, i) => (
          <div key={ingredient.name} className={styles.ingredientRow}>
            <span className={styles.ingredientQty}>{quantity(i)}</span>
            <span className={styles.ingredientName}>
              {ingredient.name}
              {ingredient.prep && <span className={styles.ingredientPrep}>, {ingredient.prep}</span>}
            </span>
            {ingredient.staple && <span className={styles.privateBadge}>Staple</span>}
          </div>
        ))}
      </div>

      {picking ? (
        <div className={styles.card}>
          <p className={styles.cardTitle}>Add to grocery list</p>
          <p className={styles.jobSummary}>
            For {servings} {servings === 1 ? 'serving' : 'servings'}. Staples and things you have are left
            unticked.
          </p>
          <div className={styles.pickerList}>
            {recipe.ingredients.map((ingredient, i) => (
              <label key={ingredient.name} className={styles.pickerRow}>
                <input
                  type="checkbox"
                  className={styles.toggleInput}
                  checked={ticked[i]}
                  onChange={() => setTicked((prev) => prev.map((v, j) => (j === i ? !v : v)))}
                />
                <span>
                  {ingredient.name} <span className={styles.ingredientPrep}>({quantity(i)})</span>
                </span>
              </label>
            ))}
          </div>
          <div className={styles.cardActions}>
            <button type="button" className={styles.addButton} disabled={count === 0} onClick={confirm}>
              {count === 1 ? 'Add 1 item' : `Add ${count} items`}
            </button>
            <button type="button" className={styles.dismissButton} onClick={() => setPicking(false)}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className={styles.ghostButton} onClick={openPicker}>
          Add to grocery list
        </button>
      )}

      <button
        type="button"
        className={styles.primaryButton}
        style={{ marginTop: 12 }}
        onClick={onStartCooking}
      >
        Start cooking
      </button>

      {message && (
        <div className={styles.snackbar} role="status">
          {message}
        </div>
      )}
    </div>
  );
}
