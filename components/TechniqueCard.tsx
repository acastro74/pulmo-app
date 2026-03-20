import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Technique } from '../types';

interface TechniqueCardProps {
  technique: Technique;
  onPress: () => void;
}

export default function TechniqueCard({ technique, onPress }: TechniqueCardProps) {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconCircle, { backgroundColor: technique.iconColor + '20' }]}>
        <Ionicons
          name={technique.iconName as any}
          size={24}
          color={technique.iconColor}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.name} numberOfLines={1}>
            {technique.name}
          </Text>
          {technique.isAdvanced && (
            <View style={styles.advancedBadge}>
              <Text style={styles.advancedText}>Avanzado</Text>
            </View>
          )}
        </View>
        <Text style={styles.purpose} numberOfLines={1}>
          {technique.purposeLabel}
        </Text>
        <Text style={styles.duration}>{technique.duration} min</Text>
      </View>

      <Ionicons
        name="arrow-forward"
        size={20}
        color={Colors.textTertiary}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.backgroundCard,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    marginLeft: 12,
    marginRight: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    flexShrink: 1,
  },
  advancedBadge: {
    backgroundColor: Colors.coral + '25',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  advancedText: {
    fontSize: 10,
    fontWeight: '600',
    color: Colors.coral,
    textTransform: 'uppercase',
  },
  purpose: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  duration: {
    fontSize: 12,
    color: Colors.textTertiary,
    marginTop: 2,
  },
});
