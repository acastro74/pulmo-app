import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/colors';
import { getTechniqueById } from '../../constants/techniques';
import GlassCard from '../../components/GlassCard';
import DurationSelector from '../../components/DurationSelector';

const PHASE_ICONS: Record<string, string> = {
  inhale: '\u2191',
  hold: '\u2225',
  exhale: '\u2193',
  holdEmpty: '\u2225',
};

export default function TechniqueDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const technique = getTechniqueById(id ?? '');

  const [selectedDuration, setSelectedDuration] = useState(
    technique?.duration ?? 5
  );

  if (!technique) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centered}>
          <Text style={styles.errorText}>Tecnica no encontrada</Text>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color={Colors.text} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const handleStart = () => {
    router.push(`/session/${technique.id}?duration=${selectedDuration}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Back button header */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.text} />
        </TouchableOpacity>

        {/* Technique icon */}
        <View style={styles.iconSection}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: technique.iconColor + '20' },
            ]}
          >
            <Ionicons
              name={technique.iconName as any}
              size={36}
              color={technique.iconColor}
            />
          </View>
        </View>

        {/* Technique name */}
        <Text style={styles.techniqueName}>{technique.name}</Text>

        {/* Purpose label */}
        <Text style={[styles.purposeLabel, { color: technique.iconColor }]}>
          {technique.purposeLabel}
        </Text>

        {/* Description */}
        <Text style={styles.description}>{technique.description}</Text>

        {/* "Que es?" section */}
        <Text style={styles.sectionTitle}>Que es?</Text>
        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoText}>{technique.whatIsIt}</Text>
        </GlassCard>

        {/* "Para que sirve?" section */}
        <Text style={styles.sectionTitle}>Para que sirve?</Text>
        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoText}>{technique.whatIsItFor}</Text>
        </GlassCard>

        {/* "Como funciona?" section */}
        <Text style={styles.sectionTitle}>Como funciona?</Text>
        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoText}>{technique.howItWorks}</Text>
        </GlassCard>

        {/* Breathing pattern section */}
        <Text style={styles.sectionTitle}>Patron de respiracion</Text>
        <GlassCard style={styles.infoCard}>
          {technique.pattern.map((phase, index) => (
            <View key={index} style={styles.patternRow}>
              <Text style={[styles.patternIcon, { color: technique.iconColor }]}>
                {PHASE_ICONS[phase.type] ?? '?'}
              </Text>
              <Text style={styles.patternLabel}>{phase.label}</Text>
              <View style={styles.patternDash} />
              <Text style={[styles.patternDuration, { color: technique.iconColor }]}>
                {phase.duration}s
              </Text>
            </View>
          ))}
        </GlassCard>

        {/* Contraindication warning */}
        {technique.contraindication ? (
          <GlassCard
            style={[styles.infoCard, styles.warningCard]}
          >
            <View style={styles.warningRow}>
              <Ionicons
                name="alert-circle"
                size={22}
                color={Colors.amber}
                style={styles.warningIcon}
              />
              <Text style={styles.warningText}>
                {technique.contraindication}
              </Text>
            </View>
          </GlassCard>
        ) : null}

        {/* Session configuration */}
        <Text style={styles.sectionTitle}>Duracion</Text>
        <DurationSelector
          options={[3, 5, 10, 15, 20]}
          selected={selectedDuration}
          onSelect={setSelectedDuration}
        />

        {/* Start button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStart}
          activeOpacity={0.8}
        >
          <Ionicons
            name="play-circle"
            size={24}
            color={Colors.background}
            style={styles.startIcon}
          />
          <Text style={styles.startButtonText}>Comenzar sesion</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 20,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.backgroundCard,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    marginBottom: 16,
  },
  iconSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  techniqueName: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 6,
  },
  purposeLabel: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
    marginTop: 8,
  },
  infoCard: {
    marginBottom: 16,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  patternRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  patternIcon: {
    fontSize: 20,
    fontWeight: '700',
    width: 28,
    textAlign: 'center',
  },
  patternLabel: {
    fontSize: 15,
    color: Colors.text,
    fontWeight: '500',
    marginLeft: 8,
  },
  patternDash: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 12,
  },
  patternDuration: {
    fontSize: 16,
    fontWeight: '700',
  },
  warningCard: {
    borderColor: Colors.amber + '40',
    backgroundColor: Colors.amber + '10',
  },
  warningRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  warningIcon: {
    marginRight: 10,
    marginTop: 1,
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: Colors.amber,
    lineHeight: 21,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.teal,
    borderRadius: 16,
    paddingVertical: 16,
    marginTop: 28,
  },
  startIcon: {
    marginRight: 8,
  },
  startButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.background,
  },
});
