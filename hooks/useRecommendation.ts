import { useMemo } from 'react';
import { techniques } from '../constants/techniques';
import { Technique } from '../types';

/**
 * Returns a recommended breathing technique based on the current time of day.
 *
 * - Morning   (05:00-11:59) → Coherent Breathing (energy / balance)
 * - Afternoon (12:00-17:59) → Cyclic Sighing (stress relief)
 * - Evening   (18:00-22:59) → 4-7-8 (sleep preparation)
 * - Late night (23:00-04:59) → 4-7-8 (sleep)
 *
 * Falls back to the first technique in the array if the expected technique
 * ID is not found.
 */
export function useRecommendation(): Technique {
  return useMemo(() => {
    const hour = new Date().getHours();

    const fallback = techniques[0];

    if (hour >= 5 && hour < 12) {
      return techniques.find((t) => t.id === 'coherent') ?? fallback;
    }

    if (hour >= 12 && hour < 18) {
      return techniques.find((t) => t.id === 'cyclic') ?? fallback;
    }

    if (hour >= 18 && hour < 23) {
      return techniques.find((t) => t.id === 'foursevenate') ?? fallback;
    }

    // Late night (23:00 - 04:59)
    return techniques.find((t) => t.id === 'foursevenate') ?? fallback;
  }, []);
}
