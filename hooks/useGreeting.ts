import { useMemo } from 'react';

/**
 * Returns a time-of-day greeting in Spanish for the given user name.
 *
 * - Before 12:00 → "Buenos dias, {name}"
 * - 12:00-17:59  → "Buenas tardes, {name}"
 * - 18:00+       → "Buenas noches, {name}"
 */
export function useGreeting(name: string): string {
  return useMemo(() => {
    const hour = new Date().getHours();

    if (hour < 12) return `Buenos d\u00edas, ${name}`;
    if (hour < 18) return `Buenas tardes, ${name}`;
    return `Buenas noches, ${name}`;
  }, [name]);
}
