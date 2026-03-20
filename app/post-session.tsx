import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { useUserStore } from '../stores/userStore';
import { useSessionStore } from '../stores/sessionStore';
import { useProgressStore } from '../stores/progressStore';
import GlassCard from '../components/GlassCard';
import MoodSelector from '../components/MoodSelector';

export default function PostSessionScreen() {
  const router = useRouter();
  const {
    techniqueId,
    duration,
    cycles,
    totalCycles,
    techniqueName,
  } = useLocalSearchParams<{
    techniqueId: string;
    duration: string;
    cycles: string;
    totalCycles: string;
    techniqueName: string;
  }>();

  const userName = useUserStore((s) => s.name);
  const sessionStore = useSessionStore();
  const progressStore = useProgressStore();

  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [recorded, setRecorded] = useState(false);

  useEffect(() => {
    if (recorded) return;
    setRecorded(true);

    const session = {
      id: Date.now().toString(),
      techniqueId: techniqueId ?? '',
      techniqueName: decodeURIComponent(techniqueName ?? ''),
      duration: parseInt(duration ?? '0', 10),
      targetDuration: parseInt(duration ?? '0', 10),
      cyclesCompleted: parseInt(cycles ?? '0', 10),
      totalCycles: parseInt(totalCycles ?? '0', 10),
      completedAt: new Date().toISOString(),
    };

    sessionStore.addSession(session);
    const uniqueTechniques = sessionStore.getUniqueTechniquesUsed();
    progressStore.recordSession(session, uniqueTechniques);
  }, []);

  const handleGoHome = () => {
    router.replace('/(tabs)');
  };

  const handleAnotherSession = () => {
    router.replace('/(tabs)/techniques' as any);
  };

  const durationSeconds = parseInt(duration ?? '0', 10);
  const durationDisplay =
    durationSeconds >= 60
      ? `${Math.round(durationSeconds / 60)} min`
      : `${durationSeconds} seg`;

  const decodedTechniqueName = decodeURIComponent(techniqueName ?? '');
  const greeting = userName
    ? `¡Bien hecho, ${userName}!`
    : '¡Excelente sesión!';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.iconWrapper}>
          <Ionicons
            name="checkmark-circle"
            size={80}
            color={Colors.teal}
          />
        </View>

        <Text style={styles.congratsText}>{greeting}</Text>
        <Text style={styles.congratsSubtext}>
          Has completado tu sesión de respiración
        </Text>

        <View style={styles.summaryRow}>
          <GlassCard style={styles.summaryCard}>
            <Ionicons name="time-outline" size={22} color={Colors.teal} />
            <Text style={styles.summaryValue}>{durationDisplay}</Text>
            <Text style={styles.summaryLabel}>Duración</Text>
          </GlassCard>

          <GlassCard style={styles.summaryCard}>
            <Ionicons name="leaf-outline" size={22} color={Colors.teal} />
            <Text style={styles.summaryValue} numberOfLines={1}>
              {decodedTechniqueName}
            </Text>
            <Text style={styles.summaryLabel}>Técnica</Text>
          </GlassCard>

          <GlassCard style={styles.summaryCard}>
            <Ionicons name="repeat-outline" size={22} color={Colors.teal} />
            <Text style={styles.summaryValue}>
              {cycles ?? '0'}/{totalCycles ?? '0'}
            </Text>
            <Text style={styles.summaryLabel}>Ciclos</Text>
          </GlassCard>
        </View>

        <View style={styles.moodSection}>
          <MoodSelector
            selected={selectedMood}
            onSelect={setSelectedMood}
          />
        </View>

        <TouchableOpacity
          style={styles.homeButton}
          onPress={handleGoHome}
          activeOpacity={0.8}
        >
          <Text style={styles.homeButtonText}>Volver al inicio</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.anotherButton}
          onPress={handleAnotherSession}
          activeOpacity={0.7}
        >
          <Text style={styles.anotherButtonText}>
            Hacer otra sesión
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 60,
    alignItems: 'center',
  },
  iconWrapper: {
    marginBottom: 24,
  },
  congratsText: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  congratsSubtext: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 36,
    width: '100%',
  },
  summaryCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 8,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  summaryLabel: {
    fontSize: 11,
    color: Colors.textTertiary,
    marginTop: 4,
    textAlign: 'center',
  },
  moodSection: {
    width: '100%',
    marginBottom: 36,
  },
  homeButton: {
    backgroundColor: Colors.teal,
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 48,
    alignItems: 'center',
    marginBottom: 16,
    minWidth: 260,
  },
  homeButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.background,
  },
  anotherButton: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  anotherButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.teal,
  },
});
