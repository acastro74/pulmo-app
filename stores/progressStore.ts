import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session, WeeklyDay } from '../types';
import { achievements as achievementDefs } from '../constants/achievements';

interface UnlockedAchievement {
  id: string;
  unlockedAt: string;
}

interface ProgressState {
  currentStreak: number;
  maxStreak: number;
  totalMinutes: number;
  totalSessions: number;
  weeklyData: boolean[];
  achievements: UnlockedAchievement[];
  lastSessionDate: string;

  recordSession: (session: Session, uniqueTechniques: number) => void;
  checkAchievements: (
    totalSessions: number,
    totalMinutes: number,
    currentStreak: number,
    uniqueTechniques: number
  ) => void;
  getWeeklyDays: () => WeeklyDay[];
  reset: () => void;
}

/**
 * Returns the date string (YYYY-MM-DD) for a Date object in local time.
 */
function toLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns the ISO day-of-week index where Monday = 0, Sunday = 6.
 */
function getMondayBasedDayIndex(date: Date): number {
  const jsDay = date.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  return jsDay === 0 ? 6 : jsDay - 1;
}

/**
 * Checks whether dateA is exactly one calendar day before dateB.
 * Both parameters are YYYY-MM-DD strings.
 */
function isYesterday(dateA: string, dateB: string): boolean {
  const a = new Date(dateA + 'T12:00:00');
  const b = new Date(dateB + 'T12:00:00');
  const diffMs = b.getTime() - a.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return diffDays === 1;
}

const initialState = {
  currentStreak: 0,
  maxStreak: 0,
  totalMinutes: 0,
  totalSessions: 0,
  weeklyData: [false, false, false, false, false, false, false],
  achievements: [] as UnlockedAchievement[],
  lastSessionDate: '',
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      recordSession: (session: Session, uniqueTechniques: number) => {
        const state = get();
        const today = toLocalDateString(new Date());

        // 1. Increment totalSessions
        const newTotalSessions = state.totalSessions + 1;

        // 2. Add session duration (seconds -> minutes)
        const sessionMinutes = session.duration / 60;
        const newTotalMinutes = state.totalMinutes + sessionMinutes;

        // 3. Calculate streak
        let newStreak = state.currentStreak;
        const lastDate = state.lastSessionDate;

        if (!lastDate) {
          // First session ever
          newStreak = 1;
        } else if (lastDate === today) {
          // Already recorded a session today, streak unchanged
        } else if (isYesterday(lastDate, today)) {
          // Last session was yesterday, extend streak
          newStreak = state.currentStreak + 1;
        } else {
          // Gap of more than one day, reset streak
          newStreak = 1;
        }

        // 4. Update maxStreak
        const newMaxStreak = Math.max(state.maxStreak, newStreak);

        // 5. Update weeklyData: set today's index to true
        const dayIndex = getMondayBasedDayIndex(new Date());
        const newWeeklyData = [...state.weeklyData];
        newWeeklyData[dayIndex] = true;

        // Apply state updates
        set({
          totalSessions: newTotalSessions,
          totalMinutes: newTotalMinutes,
          currentStreak: newStreak,
          maxStreak: newMaxStreak,
          weeklyData: newWeeklyData,
          lastSessionDate: today,
        });

        // 6. Check achievement unlocks with updated stats
        get().checkAchievements(
          newTotalSessions,
          newTotalMinutes,
          newStreak,
          uniqueTechniques
        );
      },

      checkAchievements: (
        totalSessions: number,
        totalMinutes: number,
        currentStreak: number,
        uniqueTechniques: number
      ) => {
        const state = get();
        const alreadyUnlocked = new Set(state.achievements.map((a) => a.id));
        const newUnlocks: UnlockedAchievement[] = [];

        const statsMap: Record<string, number> = {
          totalSessions,
          totalMinutes,
          currentStreak,
          streak: currentStreak,
          uniqueTechniques,
        };

        for (const def of achievementDefs) {
          if (alreadyUnlocked.has(def.id)) continue;

          const currentValue = statsMap[def.condition];
          if (currentValue !== undefined && currentValue >= def.threshold) {
            newUnlocks.push({
              id: def.id,
              unlockedAt: new Date().toISOString(),
            });
          }
        }

        if (newUnlocks.length > 0) {
          set({
            achievements: [...state.achievements, ...newUnlocks],
          });
        }
      },

      getWeeklyDays: (): WeeklyDay[] => {
        const { weeklyData } = get();
        const dayLabels = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];

        return dayLabels.map((day, index) => ({
          day,
          completed: weeklyData[index] ?? false,
        }));
      },

      reset: () => set({ ...initialState, weeklyData: [...initialState.weeklyData] }),
    }),
    {
      name: 'pulmo-progress',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
