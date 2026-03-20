import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../../constants/colors';
import { achievements as achievementDefs } from '../../constants/achievements';
import { techniques } from '../../constants/techniques';
import { useProgressStore } from '../../stores/progressStore';
import { useSessionStore } from '../../stores/sessionStore';

import GlassCard from '../../components/GlassCard';
import WeeklyDots from '../../components/WeeklyDots';
import AchievementBadge from '../../components/AchievementBadge';

export default function ProgressScreen() {
  const insets = useSafeAreaInsets();

  const currentStreak = useProgressStore((s) => s.currentStreak);
  const maxStreak = useProgressStore((s) => s.maxStreak);
  const totalMinutes = useProgressStore((s) => s.totalMinutes);
  const totalSessions = useProgressStore((s) => s.totalSessions);
  const unlockedAchievements = useProgressStore((s) => s.achievements);
  const weeklyData = useProgressStore((s) => s.weeklyData);

  const weeklyDays = useMemo(() => {
    const dayLabels = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];
    return dayLabels.map((day, index) => ({
      day,
      completed: weeklyData[index] ?? false,
    }));
  }, [weeklyData]);

  const sessions = useSessionStore((s) => s.sessions);

  const unlockedIds = useMemo(() => {
    return new Set(unlockedAchievements.map((a) => a.id));
  }, [unlockedAchievements]);

  const mostUsedTechnique = useMemo(() => {
    if (sessions.length === 0) return 'Sin datos';

    const counts: Record<string, number> = {};
    for (const session of sessions) {
      counts[session.techniqueId] = (counts[session.techniqueId] || 0) + 1;
    }

    let maxId = '';
    let maxCount = 0;
    for (const [id, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        maxId = id;
      }
    }

    const technique = techniques.find((t) => t.id === maxId);
    return technique ? technique.name : 'Sin datos';
  }, [sessions]);

  const averageDuration = useMemo(() => {
    if (totalSessions === 0) return '0 min';
    const avg = totalMinutes / totalSessions;
    return `${avg.toFixed(1)} min`;
  }, [totalMinutes, totalSessions]);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.title}>Tu Progreso</Text>

      {/* Streak Card */}
      <GlassCard style={styles.streakCard}>
        <Ionicons name="flame" size={36} color={Colors.teal} />
        <Text style={styles.streakNumber}>{currentStreak}</Text>
        <Text style={styles.streakLabel}>d{'\u00ED'}as consecutivos</Text>
        <Text style={styles.streakSubtitle}>
          Racha m{'\u00E1'}xima: {maxStreak} d{'\u00ED'}as
        </Text>
      </GlassCard>

      {/* Weekly Activity */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Actividad semanal</Text>
        <GlassCard>
          <WeeklyDots weeklyDays={weeklyDays} />
        </GlassCard>
      </View>

      {/* Stats Grid */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Estad{'\u00ED'}sticas</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <GlassCard style={styles.statCard}>
              <Ionicons name="time-outline" size={24} color={Colors.teal} />
              <Text style={styles.statValue}>{Math.round(totalMinutes)}</Text>
              <Text style={styles.statLabel}>Minutos totales</Text>
            </GlassCard>
            <View style={styles.statSpacer} />
            <GlassCard style={styles.statCard}>
              <Ionicons name="checkmark-circle-outline" size={24} color={Colors.lavender} />
              <Text style={styles.statValue}>{totalSessions}</Text>
              <Text style={styles.statLabel}>Sesiones totales</Text>
            </GlassCard>
          </View>
          <View style={styles.statsRow}>
            <GlassCard style={styles.statCard}>
              <Ionicons name="star-outline" size={24} color={Colors.amber} />
              <Text style={styles.statValueSmall} numberOfLines={2}>
                {mostUsedTechnique}
              </Text>
              <Text style={styles.statLabel}>M{'\u00E1'}s utilizada</Text>
            </GlassCard>
            <View style={styles.statSpacer} />
            <GlassCard style={styles.statCard}>
              <Ionicons name="hourglass-outline" size={24} color={Colors.coral} />
              <Text style={styles.statValue}>{averageDuration}</Text>
              <Text style={styles.statLabel}>Duraci{'\u00F3'}n promedio</Text>
            </GlassCard>
          </View>
        </View>
      </View>

      {/* Achievements */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Logros</Text>
        <View style={styles.achievementsGrid}>
          {achievementDefs.map((achievement) => (
            <View key={achievement.id} style={styles.achievementItem}>
              <AchievementBadge
                achievement={achievement}
                unlocked={unlockedIds.has(achievement.id)}
              />
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 16,
    marginBottom: 24,
  },
  streakCard: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 24,
  },
  streakNumber: {
    fontSize: 48,
    fontWeight: '700',
    color: Colors.teal,
    marginTop: 8,
  },
  streakLabel: {
    fontSize: 16,
    color: Colors.text,
    marginTop: 4,
  },
  streakSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  statsGrid: {
    gap: 10,
  },
  statsRow: {
    flexDirection: 'row',
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
  },
  statSpacer: {
    width: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },
  statValueSmall: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  achievementsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
  },
  achievementItem: {
    width: '33.33%',
    alignItems: 'center',
    marginBottom: 20,
  },
});
