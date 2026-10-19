import { useCallback, useEffect, useRef, useState } from 'react';
import styles from '../life-os.module.css';
import { durationWords, formatTimer, type Recipe } from '../recipe';

export interface CookModeScreenProps {
  recipe: Recipe;
  stepIndex: number;
}

export default function CookModeScreen({ recipe, stepIndex }: CookModeScreenProps) {
  const step = recipe.steps[stepIndex];
  const duration = step.timerSeconds ?? 0;
  const [remaining, setRemaining] = useState(duration);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clear = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  // Never leave a ticking interval behind when the screen goes away.
  useEffect(() => clear, [clear]);

  useEffect(() => {
    if (remaining > 0) return;
    clear();
    setRunning(false);
  }, [remaining, clear]);

  const start = () => {
    if (remaining <= 0) return;
    clear();
    setRunning(true);
    intervalRef.current = setInterval(() => {
      setRemaining((r) => Math.max(0, r - 1));
    }, 1000);
  };

  const pause = () => {
    clear();
    setRunning(false);
  };

  const reset = () => {
    clear();
    setRunning(false);
    setRemaining(duration);
  };

  const started = running || remaining !== duration;
  const done = remaining === 0;

  const stepIngredients = step.ingredients.map((i) => recipe.ingredients[i].name);

  return (
    <div>
      <div className={styles.appBar}>
        <span className={styles.appBarTitle}>{recipe.title}</span>
      </div>
      <div className={styles.scanContent}>
        <p className={styles.reviewRowLabel}>
          Step {stepIndex + 1} of {recipe.steps.length}
        </p>
        <p className={styles.cookStepText}>{step.text}</p>
        {stepIngredients.length > 0 && (
          <p className={styles.jobSummary}>Uses: {stepIngredients.join(', ')}</p>
        )}

        {duration > 0 && (
          <div className={styles.card} style={{ marginTop: 24 }}>
            <p className={styles.reviewRowLabel}>{step.timerLabel}</p>
            <p className={styles.timerDigits} role="timer" aria-live={done ? 'assertive' : 'off'}>
              {done ? 'Done!' : formatTimer(remaining)}
            </p>
            <div className={styles.cardActions}>
              {running ? (
                <button type="button" className={styles.addButton} onClick={pause}>
                  Pause
                </button>
              ) : (
                <button type="button" className={styles.addButton} disabled={done} onClick={start}>
                  {started ? 'Resume' : `Start ${durationWords(duration)} timer`}
                </button>
              )}
              <button type="button" className={styles.dismissButton} disabled={!started} onClick={reset}>
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
