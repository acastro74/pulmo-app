import { useState, useRef, useCallback, useEffect } from 'react';
import { getTechniqueById } from '../constants/techniques';
import * as Haptics from 'expo-haptics';
import { BreathingPhase } from '../types';

interface BreathingEngineReturn {
  currentPhase: 'inhale' | 'hold' | 'exhale' | 'holdEmpty' | 'idle';
  phaseLabel: string;
  countdown: number;
  totalRemaining: number;
  cyclesCompleted: number;
  totalCycles: number;
  progress: number;
  isRunning: boolean;
  isPaused: boolean;
  isComplete: boolean;
  phaseDuration: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
}

const TICK_MS = 100;
const TICK_SECONDS = TICK_MS / 1000;

export function useBreathingEngine(
  techniqueId: string,
  durationMinutes: number
): BreathingEngineReturn {
  // ---------------------------------------------------------------------------
  // Technique & derived constants
  // ---------------------------------------------------------------------------
  const technique = getTechniqueById(techniqueId);
  const pattern: BreathingPhase[] = technique?.pattern ?? [];

  const cycleDuration = pattern.reduce((sum, p) => sum + p.duration, 0);

  const totalDurationSeconds = durationMinutes * 60;
  const computedTotalCycles =
    cycleDuration > 0 ? Math.max(1, Math.floor(totalDurationSeconds / cycleDuration)) : 0;

  // ---------------------------------------------------------------------------
  // Render state — single object to avoid cascading re-renders
  // ---------------------------------------------------------------------------
  const [engineState, setEngineState] = useState({
    currentPhaseIndex: 0,
    cyclesCompleted: 0,
    countdown: 0,
    totalRemaining: totalDurationSeconds,
    isRunning: false,
    isPaused: false,
    isComplete: false,
  });

  const isRunning = engineState.isRunning;
  const isPaused = engineState.isPaused;
  const isComplete = engineState.isComplete;
  const currentPhaseIndex = engineState.currentPhaseIndex;
  const cyclesCompleted = engineState.cyclesCompleted;
  const countdown = engineState.countdown;
  const totalRemaining = engineState.totalRemaining;

  // ---------------------------------------------------------------------------
  // Mutable refs (avoids stale closures in the interval callback)
  // ---------------------------------------------------------------------------
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const phaseIndexRef = useRef(0);
  const cyclesRef = useRef(0);
  const countdownRef = useRef(0);
  const totalRemainingRef = useRef(totalDurationSeconds);
  const totalCyclesRef = useRef(computedTotalCycles);
  const patternRef = useRef(pattern);
  const isRunningRef = useRef(false);
  // Track last values pushed to state so we only re-render on real changes
  const lastSyncRef = useRef({ phaseIndex: -1, cycles: -1, countdown: -1, remaining: -1 });

  // Keep pattern ref in sync if technique changes while not running
  useEffect(() => {
    patternRef.current = pattern;
    totalCyclesRef.current = computedTotalCycles;
  }, [pattern, computedTotalCycles]);

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  const clearTimer = useCallback(() => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  /** Flush mutable refs into React state — only re-renders when display values change. */
  const syncState = useCallback(() => {
    const newPhase = phaseIndexRef.current;
    const newCycles = cyclesRef.current;
    const newCountdown = Math.ceil(countdownRef.current);
    const newRemaining = Math.ceil(totalRemainingRef.current);
    const last = lastSyncRef.current;

    if (
      newPhase !== last.phaseIndex ||
      newCycles !== last.cycles ||
      newCountdown !== last.countdown ||
      newRemaining !== last.remaining
    ) {
      lastSyncRef.current = {
        phaseIndex: newPhase,
        cycles: newCycles,
        countdown: newCountdown,
        remaining: newRemaining,
      };
      setEngineState((prev) => ({
        ...prev,
        currentPhaseIndex: newPhase,
        cyclesCompleted: newCycles,
        countdown: newCountdown,
        totalRemaining: newRemaining,
      }));
    }
  }, []);

  // ---------------------------------------------------------------------------
  // Core tick – runs every TICK_MS
  // ---------------------------------------------------------------------------
  const tick = useCallback(() => {
    const pat = patternRef.current;
    if (pat.length === 0) return;

    // Decrement counters
    countdownRef.current = Math.max(0, countdownRef.current - TICK_SECONDS);
    totalRemainingRef.current = Math.max(0, totalRemainingRef.current - TICK_SECONDS);

    // Phase transition when countdown exhausted
    if (countdownRef.current <= 0.05) {
      // Determine next phase
      let nextIndex = phaseIndexRef.current + 1;
      let nextCycles = cyclesRef.current;

      if (nextIndex >= pat.length) {
        // One cycle finished
        nextIndex = 0;
        nextCycles += 1;
      }

      // Check completion
      if (nextCycles >= totalCyclesRef.current || totalRemainingRef.current <= 0.05) {
        // Session complete
        clearTimer();
        phaseIndexRef.current = 0;
        cyclesRef.current = nextCycles;
        countdownRef.current = 0;
        totalRemainingRef.current = 0;
        isRunningRef.current = false;

        setEngineState({
          currentPhaseIndex: 0,
          cyclesCompleted: nextCycles,
          countdown: 0,
          totalRemaining: 0,
          isRunning: false,
          isPaused: false,
          isComplete: true,
        });

        // Completion haptic
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
        return;
      }

      // Advance to next phase
      phaseIndexRef.current = nextIndex;
      cyclesRef.current = nextCycles;
      countdownRef.current = pat[nextIndex].duration;

      // Haptic on every phase transition
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    }

    // Sync to React state
    syncState();
  }, [clearTimer, syncState]);

  // ---------------------------------------------------------------------------
  // Start the interval loop
  // ---------------------------------------------------------------------------
  const startInterval = useCallback(() => {
    clearTimer();
    intervalRef.current = setInterval(tick, TICK_MS);
  }, [clearTimer, tick]);

  // ---------------------------------------------------------------------------
  // Public API
  // ---------------------------------------------------------------------------
  const start = useCallback(() => {
    const pat = patternRef.current;
    if (pat.length === 0 || totalCyclesRef.current === 0) return;

    // Reset mutable refs
    phaseIndexRef.current = 0;
    cyclesRef.current = 0;
    countdownRef.current = pat[0].duration;
    totalRemainingRef.current = totalCyclesRef.current * cycleDuration;
    isRunningRef.current = true;

    // Reset React state
    setEngineState({
      currentPhaseIndex: 0,
      cyclesCompleted: 0,
      countdown: pat[0].duration,
      totalRemaining: totalCyclesRef.current * cycleDuration,
      isRunning: true,
      isPaused: false,
      isComplete: false,
    });

    // Haptic for session start
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});

    startInterval();
  }, [cycleDuration, startInterval]);

  const pause = useCallback(() => {
    clearTimer();
    isRunningRef.current = false;
    setEngineState((prev) => ({ ...prev, isRunning: false, isPaused: true }));
  }, [clearTimer]);

  const resume = useCallback(() => {
    isRunningRef.current = true;
    setEngineState((prev) => ({ ...prev, isRunning: true, isPaused: false }));
    startInterval();
  }, [startInterval]);

  const stop = useCallback(() => {
    clearTimer();
    isRunningRef.current = false;

    phaseIndexRef.current = 0;
    cyclesRef.current = 0;
    countdownRef.current = 0;
    totalRemainingRef.current = totalDurationSeconds;

    setEngineState({
      currentPhaseIndex: 0,
      cyclesCompleted: 0,
      countdown: 0,
      totalRemaining: totalDurationSeconds,
      isRunning: false,
      isPaused: false,
      isComplete: false,
    });
  }, [clearTimer, totalDurationSeconds]);

  // ---------------------------------------------------------------------------
  // Cleanup on unmount
  // ---------------------------------------------------------------------------
  useEffect(() => {
    return () => {
      clearTimer();
    };
  }, [clearTimer]);

  // ---------------------------------------------------------------------------
  // Derived display values
  // ---------------------------------------------------------------------------
  const actualTotalSeconds = computedTotalCycles * cycleDuration;
  const currentPhase: BreathingEngineReturn['currentPhase'] =
    isRunning || isPaused ? (pattern[currentPhaseIndex]?.type ?? 'idle') : 'idle';

  const phaseLabel: string =
    isRunning || isPaused
      ? (pattern[currentPhaseIndex]?.label ?? 'Preparado')
      : 'Preparado';

  const phaseDuration: number =
    isRunning || isPaused ? (pattern[currentPhaseIndex]?.duration ?? 0) : 0;

  const progress: number =
    actualTotalSeconds > 0 ? Math.min(1, 1 - totalRemaining / actualTotalSeconds) : 0;

  return {
    currentPhase,
    phaseLabel,
    countdown: Math.ceil(countdown),
    totalRemaining: Math.ceil(totalRemaining),
    cyclesCompleted,
    totalCycles: computedTotalCycles,
    progress,
    isRunning,
    isPaused,
    isComplete,
    phaseDuration,
    start,
    pause,
    resume,
    stop,
  };
}
