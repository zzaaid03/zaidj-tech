import { useEffect, useState } from 'react';
import styles from '../life-os.module.css';

// Labels from the real app's RecipeChip enum.
const CHIPS = ['Quick', 'Healthy', 'Comfort food', 'On a budget'] as const;

export interface RecipesScreenProps {
  onRecipeReady: () => void;
}

export default function RecipesScreen({ onRecipeReady }: RecipesScreenProps) {
  const [prompt, setPrompt] = useState('');
  const [thinking, setThinking] = useState(false);

  // The demo chef plays a short thinking beat, then always hands back the
  // same canned recipe, whatever was asked.
  useEffect(() => {
    if (!thinking) return;
    const timer = setTimeout(onRecipeReady, 1600);
    return () => clearTimeout(timer);
  }, [thinking, onRecipeReady]);

  return (
    <div>
      <div className={styles.appBar}>
        <span className={styles.appBarTitle}>Recipes</span>
      </div>
      <div className={styles.scanContent}>
        <h3 className={styles.recipeAskHeading}>What do you feel like?</h3>
        <input
          type="text"
          className={styles.textInput}
          placeholder="Something cosy with chicken..."
          aria-label="Ask the chef for a recipe"
          value={prompt}
          disabled={thinking}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && prompt.trim()) setThinking(true);
          }}
        />
        <div className={styles.chipRow}>
          {CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              className={styles.recipeChip}
              disabled={thinking}
              onClick={() => setThinking(true)}
            >
              {chip}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles.primaryButton}
          disabled={thinking}
          onClick={() => setThinking(true)}
        >
          {thinking && <span className={styles.spinner} aria-hidden="true" />}
          {thinking ? 'Cooking something up...' : 'Cook something up'}
        </button>
        <p className={styles.bodyText} style={{ marginTop: 20 }} aria-live="polite">
          {thinking
            ? 'The chef is writing a recipe for you.'
            : 'Type what you are in the mood for, or tap a chip.'}
        </p>
      </div>
    </div>
  );
}
