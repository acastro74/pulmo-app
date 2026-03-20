export interface BreathingPhase {
  type: 'inhale' | 'hold' | 'exhale' | 'holdEmpty';
  duration: number; // seconds
  label: string; // Spanish: "Inhala", "Retén", "Exhala", "Retén vacío"
}

export interface Technique {
  id: string;
  name: string;
  purposeLabel: string; // short Spanish label like "Relajación profunda"
  description: string; // 1-2 sentence Spanish description
  whatIsIt: string; // Spanish paragraph
  whatIsItFor: string; // Spanish paragraph
  howItWorks: string; // Spanish paragraph
  pattern: BreathingPhase[];
  iconName: string; // Ionicons name
  iconColor: string; // hex color
  duration: number; // default duration in minutes
  isFree: boolean;
  isAdvanced: boolean;
  contraindication?: string; // Spanish warning text
  category: 'relaxation' | 'energy' | 'focus' | 'sleep';
}

export interface Session {
  id: string;
  techniqueId: string;
  techniqueName: string;
  duration: number; // actual seconds completed
  targetDuration: number; // target seconds
  cyclesCompleted: number;
  totalCycles: number;
  completedAt: string; // ISO date string
  mood?: number; // 1-5
}

export interface User {
  name: string;
  goal: string;
  onboardingComplete: boolean;
  createdAt: string;
}

export interface Achievement {
  id: string;
  name: string; // Spanish
  description: string; // Spanish
  iconName: string;
  iconColor: string;
  condition: string; // internal key for checking
  threshold: number;
  unlockedAt?: string;
}

export interface Article {
  id: string;
  title: string; // Spanish
  subtitle: string; // Spanish
  iconName: string;
  readingTime: number; // minutes
  content: string; // Spanish paragraphs
}

export interface Settings {
  theme: 'dark' | 'light';
  voiceEnabled: boolean;
  soundEnabled: boolean;
  defaultSound: string;
  reminderEnabled: boolean;
  reminderTime: string; // HH:MM
}

export interface WeeklyDay {
  day: string; // "Lu", "Ma", etc.
  completed: boolean;
}
