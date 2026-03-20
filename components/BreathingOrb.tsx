import React, { useEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';

export interface BreathingOrbProps {
  phase: 'inhale' | 'hold' | 'exhale' | 'holdEmpty' | 'idle';
  phaseDuration: number;
  isRunning: boolean;
}

const PHASE_COLORS: Record<BreathingOrbProps['phase'], {
  orb: string;
  innerGlow: string;
  outerGlow: string;
}> = {
  idle:      { orb: 'rgba(78,205,196,0.45)', innerGlow: 'rgba(78,205,196,0.25)', outerGlow: 'rgba(78,205,196,0.10)' },
  inhale:    { orb: '#4ECDC4',               innerGlow: 'rgba(78,205,196,0.50)', outerGlow: 'rgba(78,205,196,0.20)' },
  hold:      { orb: '#7C6FE0',               innerGlow: 'rgba(124,111,224,0.45)',outerGlow: 'rgba(124,111,224,0.18)' },
  exhale:    { orb: '#2C3E7B',               innerGlow: 'rgba(44,62,123,0.40)',  outerGlow: 'rgba(44,62,123,0.15)' },
  holdEmpty: { orb: '#1A1040',               innerGlow: 'rgba(61,44,111,0.35)', outerGlow: 'rgba(61,44,111,0.12)' },
};

const ORB_SIZE = 200;
const INNER_GLOW_SIZE = ORB_SIZE + 40;
const OUTER_GLOW_SIZE = ORB_SIZE + 80;
const CONTAINER_SIZE = OUTER_GLOW_SIZE + 20;

export default function BreathingOrb({ phase, phaseDuration, isRunning }: BreathingOrbProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const [colors, setColors] = useState(PHASE_COLORS.idle);
  const idleAnimation = useRef<Animated.CompositeAnimation | null>(null);

  // Update colors immediately when phase changes
  useEffect(() => {
    setColors(PHASE_COLORS[phase]);
  }, [phase]);

  useEffect(() => {
    const durationMs = Math.max(phaseDuration * 1000, 50);

    // Stop any ongoing idle animation
    if (idleAnimation.current) {
      idleAnimation.current.stop();
      idleAnimation.current = null;
    }

    if (!isRunning || phase === 'idle') {
      // Gentle idle pulse
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.06,
            duration: 1600,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
          Animated.timing(scale, {
            toValue: 1.0,
            duration: 1600,
            easing: Easing.inOut(Easing.ease),
            useNativeDriver: true,
          }),
        ])
      );
      idleAnimation.current = pulse;
      pulse.start();
      return;
    }

    switch (phase) {
      case 'inhale':
        Animated.timing(scale, {
          toValue: 1.5,
          duration: durationMs,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }).start();
        break;

      case 'hold':
        Animated.timing(scale, {
          toValue: 1.5,
          duration: 200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }).start();
        break;

      case 'exhale':
        Animated.timing(scale, {
          toValue: 1.0,
          duration: durationMs,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }).start();
        break;

      case 'holdEmpty':
        Animated.timing(scale, {
          toValue: 1.0,
          duration: 200,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }).start();
        break;
    }
  }, [phase, phaseDuration, isRunning]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.outerGlow,
          { backgroundColor: colors.outerGlow, transform: [{ scale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.innerGlow,
          { backgroundColor: colors.innerGlow, transform: [{ scale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.orb,
          { backgroundColor: colors.orb, transform: [{ scale }] },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: CONTAINER_SIZE,
    height: CONTAINER_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerGlow: {
    position: 'absolute',
    width: OUTER_GLOW_SIZE,
    height: OUTER_GLOW_SIZE,
    borderRadius: OUTER_GLOW_SIZE / 2,
    opacity: 0.3,
  },
  innerGlow: {
    position: 'absolute',
    width: INNER_GLOW_SIZE,
    height: INNER_GLOW_SIZE,
    borderRadius: INNER_GLOW_SIZE / 2,
    opacity: 0.55,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 25,
  },
  orb: {
    position: 'absolute',
    width: ORB_SIZE,
    height: ORB_SIZE,
    borderRadius: ORB_SIZE / 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.9,
    shadowRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
});
