import React from 'react';
import { Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';

interface DurationSelectorProps {
  options: number[];
  selected: number;
  onSelect: (duration: number) => void;
}

export default function DurationSelector({ options, selected, onSelect }: DurationSelectorProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {options.map((duration) => {
        const isSelected = duration === selected;
        return (
          <TouchableOpacity
            key={duration}
            style={[styles.chip, isSelected ? styles.chipSelected : styles.chipDefault]}
            onPress={() => onSelect(duration)}
            activeOpacity={0.7}
          >
            <Text style={[styles.chipText, isSelected ? styles.textSelected : styles.textDefault]}>
              {duration} min
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 4,
  },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  chipSelected: {
    backgroundColor: Colors.teal,
  },
  chipDefault: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '600',
  },
  textSelected: {
    color: Colors.background,
  },
  textDefault: {
    color: Colors.textSecondary,
  },
});
