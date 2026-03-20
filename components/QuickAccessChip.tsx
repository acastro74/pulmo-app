import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';

interface QuickAccessChipProps {
  label: string;
  iconName: string;
  onPress: () => void;
  isActive?: boolean;
}

export default function QuickAccessChip({
  label,
  iconName,
  onPress,
  isActive = false,
}: QuickAccessChipProps) {
  return (
    <TouchableOpacity
      style={[styles.chip, isActive ? styles.chipActive : styles.chipInactive]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Ionicons
        name={iconName as any}
        size={16}
        color={isActive ? Colors.background : Colors.textSecondary}
      />
      <Text style={[styles.label, isActive ? styles.labelActive : styles.labelInactive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    gap: 6,
  },
  chipActive: {
    backgroundColor: Colors.teal,
  },
  chipInactive: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
  },
  labelActive: {
    color: Colors.background,
  },
  labelInactive: {
    color: Colors.textSecondary,
  },
});
