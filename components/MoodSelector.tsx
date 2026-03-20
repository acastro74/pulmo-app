import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface MoodSelectorProps {
  selected: number | null;
  onSelect: (mood: number) => void;
}

const moods = [
  { value: 1, emoji: '\uD83D\uDE2B', label: 'Mal' },
  { value: 2, emoji: '\uD83D\uDE15', label: 'Regular' },
  { value: 3, emoji: '\uD83D\uDE10', label: 'Normal' },
  { value: 4, emoji: '\uD83D\uDE42', label: 'Bien' },
  { value: 5, emoji: '\uD83D\uDE0A', label: 'Excelente' },
];

export default function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Como te sientes?</Text>
      <View style={styles.row}>
        {moods.map((mood) => {
          const isSelected = selected === mood.value;
          return (
            <TouchableOpacity
              key={mood.value}
              style={[styles.moodButton, isSelected && styles.moodButtonSelected]}
              onPress={() => onSelect(mood.value)}
              activeOpacity={0.7}
            >
              <Text style={[styles.emoji, isSelected && styles.emojiSelected]}>
                {mood.emoji}
              </Text>
              <Text style={[styles.label, isSelected && styles.labelSelected]}>
                {mood.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  moodButton: {
    alignItems: 'center',
    padding: 10,
    borderRadius: 16,
    flex: 1,
  },
  moodButtonSelected: {
    backgroundColor: Colors.teal + '15',
    borderWidth: 1.5,
    borderColor: Colors.teal,
  },
  emoji: {
    fontSize: 28,
  },
  emojiSelected: {
    fontSize: 36,
  },
  label: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 6,
    fontWeight: '500',
  },
  labelSelected: {
    color: Colors.teal,
    fontWeight: '600',
  },
});
