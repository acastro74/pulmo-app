import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  theme: 'dark' | 'light';
  voiceEnabled: boolean;
  soundEnabled: boolean;
  defaultSound: string;
  reminderEnabled: boolean;
  reminderTime: string;
  toggleTheme: () => void;
  toggleVoice: () => void;
  toggleSound: () => void;
  setDefaultSound: (sound: string) => void;
  toggleReminder: () => void;
  setReminderTime: (time: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      voiceEnabled: false,
      soundEnabled: true,
      defaultSound: 'none',
      reminderEnabled: false,
      reminderTime: '09:00',

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      toggleVoice: () =>
        set((state) => ({ voiceEnabled: !state.voiceEnabled })),

      toggleSound: () =>
        set((state) => ({ soundEnabled: !state.soundEnabled })),

      setDefaultSound: (sound) => set({ defaultSound: sound }),

      toggleReminder: () =>
        set((state) => ({ reminderEnabled: !state.reminderEnabled })),

      setReminderTime: (time) => set({ reminderTime: time }),
    }),
    {
      name: 'pulmo-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
