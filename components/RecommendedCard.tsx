import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Technique } from '../types';

interface RecommendedCardProps {
  technique: Technique;
  onPress: () => void;
}

export default function RecommendedCard({ technique, onPress }: RecommendedCardProps) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <LinearGradient
        colors={[technique.iconColor + '30', technique.iconColor + '08']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.recommendedLabel}>Recomendado para ti</Text>

        <View style={styles.header}>
          <View style={[styles.iconCircle, { backgroundColor: technique.iconColor + '25' }]}>
            <Ionicons
              name={technique.iconName as any}
              size={22}
              color={technique.iconColor}
            />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.name}>{technique.name}</Text>
            <Text style={styles.purpose}>{technique.purposeLabel}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.duration}>{technique.duration} min</Text>
          <View style={styles.startButton}>
            <Text style={styles.startText}>Comenzar</Text>
            <Ionicons name="arrow-forward" size={16} color={Colors.background} />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  gradient: {
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  recommendedLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  purpose: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  duration: {
    fontSize: 13,
    color: Colors.textTertiary,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.teal,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  startText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.background,
  },
});
