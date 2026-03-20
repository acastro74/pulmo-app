import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { activateKeepAwakeAsync, deactivateKeepAwake } from 'expo-keep-awake';
import * as Haptics from 'expo-haptics';
import { useBreathingEngine } from '../hooks/useBreathingEngine';
import BreathingOrb from '../components/BreathingOrb';

const TECHNIQUE_ID = 'foursevenate';
const DURATION_MINUTES = 15;

type PreCountdownState = 'counting' | 'go' | 'done';

export default function SleepModeScreen() {
  const router = useRouter();
  const engine = useBreathingEngine(TECHNIQUE_ID, DURATION_MINUTES);

  const [preCountdown, setPreCountdown] = useState(3);
  const [preCountdownState, setPreCountdownState] =
    useState<PreCountdownState>('counting');

  const preTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    activateKeepAwakeAsync('sleep-mode').catch(() => {});
    return () => {
      deactivateKeepAwake('sleep-mode');
    };
  }, []);

  useEffect(() => {
    if (preCountdownState !== 'counting') return;

    if (preCountdown > 0) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
      preTimerRef.current = setTimeout(() => {
        setPreCountdown((prev) => prev - 1);
      }, 1000);
    } else {
      setPreCountdownState('go');
      preTimerRef.current = setTimeout(() => {
        setPreCountdownState('done');
        engine.start();
      }, 800);
    }

    return () => {
      if (preTimerRef.current) clearTimeout(preTimerRef.current);
    };
  }, [preCountdown, preCountdownState]);

  useEffect(() => {
    if (engine.isComplete) {
      router.back();
    }
  }, [engine.isComplete]);

  const handleClose = useCallback(() => {
    engine.stop();
    router.back();
  }, [engine, router]);

  if (preCountdownState !== 'done') {
    return (
      <View style={styles.container}>
        <View style={styles.preCountdownContainer}>
          {preCountdownState === 'counting' && preCountdown > 0 ? (
            <Text style={styles.preCountdownNumber}>{preCountdown}</Text>
          ) : (
            <Text style={styles.preCountdownGo}>Comienza</Text>
          )}
          <Text style={styles.preCountdownLabel}>Modo sueño</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={handleClose}
          activeOpacity={0.5}
        >
          <Ionicons name="close" size={26} color="rgba(255,255,255,0.3)" />
        </TouchableOpacity>

        <Text style={styles.title}>Modo sueño</Text>

        <View style={styles.closeButton} />
      </View>

      <View style={styles.orbSection}>
        <View style={styles.orbWrapper}>
          <BreathingOrb
            phase={engine.currentPhase}
            phaseDuration={engine.phaseDuration}
            isRunning={engine.isRunning}
          />
        </View>
      </View>

      <View style={styles.phaseSection}>
        <Text style={styles.phaseLabel}>{engine.phaseLabel}</Text>
        <Text style={styles.countdown}>
          {engine.countdown > 0 ? engine.countdown : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  preCountdownContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preCountdownNumber: {
    fontSize: 80,
    fontWeight: '800',
    color: 'rgba(78,205,196,0.5)',
  },
  preCountdownGo: {
    fontSize: 30,
    fontWeight: '700',
    color: 'rgba(78,205,196,0.5)',
  },
  preCountdownLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.3)',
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
  title: {
    fontSize: 14,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.3)',
    textAlign: 'center',
  },
  orbSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbWrapper: {
    transform: [{ scale: 0.75 }],
    opacity: 0.5,
  },
  phaseSection: {
    alignItems: 'center',
    paddingBottom: 80,
  },
  phaseLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.4)',
    marginBottom: 8,
  },
  countdown: {
    fontSize: 40,
    fontWeight: '800',
    color: 'rgba(78,205,196,0.4)',
    minHeight: 50,
  },
});
