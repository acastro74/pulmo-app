import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { Colors } from '../../constants/colors';
import { phrases } from '../../constants/phrases';
import { articles } from '../../constants/articles';
import { useUserStore } from '../../stores/userStore';
import { useProgressStore } from '../../stores/progressStore';
import { useGreeting } from '../../hooks/useGreeting';
import { useRecommendation } from '../../hooks/useRecommendation';

import QuickAccessChip from '../../components/QuickAccessChip';
import RecommendedCard from '../../components/RecommendedCard';
import ProgressMiniCard from '../../components/ProgressMiniCard';
import LearnCard from '../../components/LearnCard';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const name = useUserStore((s) => s.name);
  const greeting = useGreeting(name);
  const recommendation = useRecommendation();

  const currentStreak = useProgressStore((s) => s.currentStreak);
  const totalMinutes = useProgressStore((s) => s.totalMinutes);
  const weeklyData = useProgressStore((s) => s.weeklyData);

  const weeklyDays = useMemo(() => {
    const dayLabels = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];
    return dayLabels.map((day, index) => ({
      day,
      completed: weeklyData[index] ?? false,
    }));
  }, [weeklyData]);

  const dailyPhrase = useMemo(() => {
    return phrases[new Date().getDate() % phrases.length];
  }, []);

  const sessionsThisWeek = useMemo(() => {
    return weeklyDays.filter((d) => d.completed).length;
  }, [weeklyDays]);

  const quickAccessItems = useMemo(
    () => [
      {
        label: 'Relajarme',
        iconName: 'leaf-outline',
        techniqueId: 'coherent',
      },
      {
        label: 'Dormir',
        iconName: 'moon-outline',
        techniqueId: 'foursevenate',
      },
      {
        label: 'Concentrarme',
        iconName: 'bulb-outline',
        techniqueId: 'box',
      },
      {
        label: 'Calmar ansiedad',
        iconName: 'heart-outline',
        techniqueId: 'cyclic',
      },
    ],
    []
  );

  const displayedArticles = useMemo(() => articles.slice(0, 3), []);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header: Greeting */}
      <Text style={styles.greeting}>{greeting}</Text>

      {/* Motivational phrase */}
      <Text style={styles.phrase}>{dailyPhrase}</Text>

      {/* Quick Access */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{'\u00BF'}Qu{'\u00E9'} necesitas?</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {quickAccessItems.map((item) => (
            <QuickAccessChip
              key={item.techniqueId}
              label={item.label}
              iconName={item.iconName}
              onPress={() => router.push(`/technique/${item.techniqueId}`)}
            />
          ))}
        </ScrollView>
      </View>

      {/* Recommended session */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sesi{'\u00F3'}n recomendada</Text>
        <RecommendedCard
          technique={recommendation}
          onPress={() => router.push(`/technique/${recommendation.id}`)}
        />
      </View>

      {/* Progress mini section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tu progreso</Text>
        <View style={styles.progressRow}>
          <ProgressMiniCard
            iconName="flame-outline"
            value={`${currentStreak} d\u00EDas`}
            label="Racha"
          />
          <View style={styles.progressSpacer} />
          <ProgressMiniCard
            iconName="checkmark-circle-outline"
            value={String(sessionsThisWeek)}
            label="Esta semana"
          />
          <View style={styles.progressSpacer} />
          <ProgressMiniCard
            iconName="time-outline"
            value={`${Math.round(totalMinutes)} min`}
            label="Total"
          />
        </View>
      </View>

      {/* Learn section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Aprende</Text>
        {displayedArticles.map((article) => (
          <View key={article.id} style={styles.learnCardWrapper}>
            <LearnCard
              article={article}
              onPress={() => router.push(`/learn/${article.id}`)}
            />
          </View>
        ))}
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
  greeting: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 16,
  },
  phrase: {
    fontSize: 14,
    fontStyle: 'italic',
    color: Colors.textSecondary,
    marginTop: 8,
    marginBottom: 24,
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
  chipsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  progressSpacer: {
    width: 10,
  },
  learnCardWrapper: {
    marginBottom: 12,
  },
});
