import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { Achievement } from '../types';

interface AchievementBadgeProps {
  achievement: Achievement;
  unlocked: boolean;
}

export default function AchievementBadge({ achievement, unlocked }: AchievementBadgeProps) {
  return (
    <View style={styles.container}>
      <View
        style={[
          styles.circle,
          {
            backgroundColor: unlocked
              ? achievement.iconColor + '20'
              : Colors.backgroundCard,
          },
        ]}
      >
        <Ionicons
          name={unlocked ? (achievement.iconName as any) : 'lock-closed'}
          size={28}
          color={unlocked ? achievement.iconColor : Colors.textTertiary}
        />
      </View>
      <Text
        style={[
          styles.name,
          { color: unlocked ? Colors.text : Colors.textTertiary },
        ]}
        numberOfLines={2}
      >
        {achievement.name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 80,
  },
  circle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
});
