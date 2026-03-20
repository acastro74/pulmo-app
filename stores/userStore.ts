import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserState {
  name: string;
  goal: string;
  onboardingComplete: boolean;
  createdAt: string;
  setName: (name: string) => void;
  setGoal: (goal: string) => void;
  completeOnboarding: () => void;
  reset: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      name: '',
      goal: '',
      onboardingComplete: false,
      createdAt: '',
      setName: (name) => set({ name }),
      setGoal: (goal) => set({ goal }),
      completeOnboarding: () =>
        set({ onboardingComplete: true, createdAt: new Date().toISOString() }),
      reset: () =>
        set({ name: '', goal: '', onboardingComplete: false, createdAt: '' }),
    }),
    {
      name: 'pulmo-user',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
