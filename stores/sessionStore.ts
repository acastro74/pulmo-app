import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Session } from '../types';

interface SessionState {
  sessions: Session[];
  addSession: (session: Session) => void;
  getSessionsByDate: (date: string) => Session[];
  getSessionsByTechnique: (techniqueId: string) => Session[];
  getRecentSessions: (count: number) => Session[];
  getTodaySessions: () => Session[];
  getUniqueTechniquesUsed: () => number;
}

export const useSessionStore = create<SessionState>()(
  persist(
    (set, get) => ({
      sessions: [],

      addSession: (session) =>
        set((state) => ({ sessions: [...state.sessions, session] })),

      getSessionsByDate: (date: string) => {
        const { sessions } = get();
        return sessions.filter((s) => s.completedAt.split('T')[0] === date);
      },

      getSessionsByTechnique: (techniqueId: string) => {
        const { sessions } = get();
        return sessions.filter((s) => s.techniqueId === techniqueId);
      },

      getRecentSessions: (count: number) => {
        const { sessions } = get();
        return [...sessions]
          .sort(
            (a, b) =>
              new Date(b.completedAt).getTime() -
              new Date(a.completedAt).getTime()
          )
          .slice(0, count);
      },

      getTodaySessions: () => {
        const { sessions } = get();
        const today = new Date().toISOString().split('T')[0];
        return sessions.filter((s) => s.completedAt.split('T')[0] === today);
      },

      getUniqueTechniquesUsed: () => {
        const { sessions } = get();
        const uniqueIds = new Set(sessions.map((s) => s.techniqueId));
        return uniqueIds.size;
      },
    }),
    {
      name: 'pulmo-sessions',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
