import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Haptics from 'expo-haptics';
import { Colors } from '../../constants/colors';
import { getTechniqueById } from '../../constants/techniques';
import { useBreathingEngine } from '../../hooks/useBreathingEngine';
import BreathingOrb from '../../components/BreathingOrb';
import SessionControls from '../../components/SessionControls';

export default function SessionScreen() {
  const router = useRouter();
  const { id, duration } = useLocalSearchParams<{
    id: string;
    duration: string;
  }>();

  const techniqueId = id ?? '';
  const durationMinutes = parseInt(duration ?? '5', 10) || 5;
  const technique = getTechniqueById(techniqueId);

  const engine = useBreathingEngine(techniqueId, durationMinutes);
  const engineStartRef = useRef(engine.start);
  engineStartRef.current = engine.start;

  const [soundEnabled, setSoundEnabled] = useState(true);
  // preCountdown: 3, 2, 1, 0 = "Comienza", -1 = session active
  const [preCountdown, setPreCountdown] = useState(3);
  const sessionActive = preCountdown < 0;

  useEffect(() => {
    activateKeepAwakeAsync('session').catch(() => {});
    return () => {
      deactivateKeepAwake('session');
    };
  }, []);

  // Pre-countdown: each value triggers a timeout. When it reaches 0 ("Comienza"),
  // the timer calls engine.start() BEFORE decrementing to -1, so the cleanup
  // canceling the timer never interferes with starting the engine.
  useEffect(() => {
    if (preCountdown < 0) return;

    const delay = preCountdown === 0 ? 800 : 1000;

    if (preCountdown > 0) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy).catch(() => {});
    }

    const timer = setTimeout(() => {
      if (preCountdown === 0) {
        engineStartRef.current();
      }
      setPreCountdown((n) => n - 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [preCountdown]);

  useEffect(() => {
    if (!engine.isComplete) return;

    const cycleDuration =
      technique?.pattern.reduce((sum, p) => sum + p.duration, 0) ?? 0;
    const actualDuration = engine.cyclesCompleted * cycleDuration;

    router.replace(
      `/post-session?techniqueId=${techniqueId}&duration=${actualDuration}&cycles=${engine.cyclesCompleted}&totalCycles=${engine.totalCycles}&techniqueName=${encodeURIComponent(technique?.name ?? '')}`
    );
  }, [engine.isComplete]);

  const handleClose = useCallback(() => {
    Alert.alert(
      'Terminar sesión',
      '¿Estás seguro de que quieres salir de la sesión?',
      [
        { text: 'Continuar', style: 'cancel' },
        {
          text: 'Salir',
          style: 'destructive',
          onPress: () => {
            engine.stop();
            router.back();
          },
        },
      ]
    );
  }, [engine, router]);

  const handleTogglePause = useCallback(() => {
    if (engine.isPaused) {
      engine.resume();
    } else {
      engine.pause();
    }
  }, [engine]);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!sessionActive) {
    return (
      <View style={styles.container}>
        <View style={styles.preCountdownContainer}>
          {preCountdown > 0 ? (
            <Text style={styles.preCountdownNumber}>{preCountdown}</Text>
          ) : (
            <Text style={styles.preCountdownGo}>Comienza</Text>
          )}
          <Text style={styles.preCountdownTechnique}>
            {technique?.name ?? ''}
          </Text>
        </View>
      </View>
    );
  }

  const progressWidth = `${Math.min(engine.progress * 100, 100)}%`;

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          activeOpacity={0.5}
        >
          <Ionicons name="close" size={28} color="rgba(255,255,255,0.5)" />
        </TouchableOpacity>

        <Text style={styles.topBarTitle} numberOfLines={1}>
          {technique?.name ?? ''}
        </Text>

        <Text style={styles.topBarTime}>
          {formatTime(engine.totalRemaining)}
        </Text>
      </View>

      <View style={styles.orbSection}>
        <BreathingOrb
          phase={engine.currentPhase}
          phaseDuration={engine.phaseDuration}
          isRunning={engine.isRunning}
        />
      </View>

      <View style={styles.phaseSection}>
        <Text style={styles.phaseLabel}>{engine.phaseLabel}</Text>
        <Text style={styles.countdown}>
          {engine.countdown > 0 ? engine.countdown : ''}
        </Text>
      </View>

      <View style={styles.bottomSection}>
        <Text style={styles.cyclesText}>
          {engine.cyclesCompleted} / {engine.totalCycles} ciclos
        </Text>

        <View style={styles.progressBarTrack}>
          <View
            style={[styles.progressBarFill, { width: progressWidth as any }]}
          />
        </View>

        <View style={styles.controlsWrapper}>
          <SessionControls
            isPaused={engine.isPaused}
            soundEnabled={soundEnabled}
            onTogglePause={handleTogglePause}
            onToggleSound={handleToggleSound}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  preCountdownContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preCountdownNumber: {
    fontSize: 96,
    fontWeight: '800',
    color: Colors.teal,
  },
  preCountdownGo: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.teal,
  },
  preCountdownTechnique: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginTop: 16,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  closeButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBarTitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    fontWeight: '500',
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 8,
  },
  topBarTime: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    minWidth: 50,
    textAlign: 'right',
  },
  orbSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseSection: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  phaseLabel: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  countdown: {
    fontSize: 48,
    fontWeight: '800',
    color: Colors.teal,
    minHeight: 60,
  },
  bottomSection: {
    paddingHorizontal: 20,
    paddingBottom: 60,
    alignItems: 'center',
  },
  cyclesText: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  progressBarTrack: {
    width: '100%',
    height: 3,
    backgroundColor: Colors.backgroundCard,
    borderRadius: 1.5,
    overflow: 'hidden',
    marginBottom: 24,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.teal,
    borderRadius: 1.5,
  },
  controlsWrapper: {
    marginBottom: 8,
  },
});
