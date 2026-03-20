import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/colors';
import { WeeklyDay } from '../types';

interface WeeklyDotsProps {
  weeklyDays: WeeklyDay[];
}

export default function WeeklyDots({ weeklyDays }: WeeklyDotsProps) {
  return (
    <View style={styles.container}>
      {weeklyDays.map((item, index) => (
        <View key={index} style={styles.dayColumn}>
          <Text style={styles.dayLabel}>{item.day}</Text>
          <View
            style={[
              styles.dot,
              item.completed ? styles.dotCompleted : styles.dotIncomplete,
            ]}
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  dayLabel: {
    fontSize: 11,
    fontWeight: '500',
    color: Colors.textTertiary,
    marginBottom: 6,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotCompleted: {
    backgroundColor: Colors.teal,
  },
  dotIncomplete: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.textTertiary,
  },
});
