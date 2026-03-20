import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import GlassCard from './GlassCard';

interface ProgressMiniCardProps {
  iconName: string;
  label: string;
  value: string;
}

export default function ProgressMiniCard({ iconName, label, value }: ProgressMiniCardProps) {
  return (
    <GlassCard style={styles.card}>
      <Ionicons name={iconName as any} size={22} color={Colors.teal} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </GlassCard>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 12,
    flex: 1,
  },
  value: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },
  label: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
});
