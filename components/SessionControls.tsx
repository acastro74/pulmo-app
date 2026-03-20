import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SessionControlsProps {
  isPaused: boolean;
  soundEnabled: boolean;
  onTogglePause: () => void;
  onToggleSound: () => void;
}

export default function SessionControls({
  isPaused,
  soundEnabled,
  onTogglePause,
  onToggleSound,
}: SessionControlsProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.button}
        onPress={onToggleSound}
        activeOpacity={0.5}
      >
        <Ionicons
          name={soundEnabled ? 'volume-high' : 'volume-mute'}
          size={26}
          color="rgba(255, 255, 255, 0.6)"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.mainButton}
        onPress={onTogglePause}
        activeOpacity={0.5}
      >
        <Ionicons
          name={isPaused ? 'play-circle' : 'pause-circle'}
          size={56}
          color="rgba(255, 255, 255, 0.6)"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={onToggleSound}
        activeOpacity={0.5}
        disabled
      >
        <View style={styles.placeholder} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 32,
  },
  button: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainButton: {
    width: 64,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 26,
    height: 26,
  },
});
