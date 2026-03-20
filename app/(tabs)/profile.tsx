import React, { useMemo } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { Colors } from '../../constants/colors';
import { useUserStore } from '../../stores/userStore';
import { useSettingsStore } from '../../stores/settingsStore';
import GlassCard from '../../components/GlassCard';

const MONTH_NAMES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();

  const name = useUserStore((s) => s.name);
  const createdAt = useUserStore((s) => s.createdAt);
  const resetUser = useUserStore((s) => s.reset);

  const voiceEnabled = useSettingsStore((s) => s.voiceEnabled);
  const soundEnabled = useSettingsStore((s) => s.soundEnabled);
  const toggleVoice = useSettingsStore((s) => s.toggleVoice);
  const toggleSound = useSettingsStore((s) => s.toggleSound);

  const initial = useMemo(() => {
    return name ? name.charAt(0).toUpperCase() : '?';
  }, [name]);

  const memberSince = useMemo(() => {
    if (!createdAt) return '';
    const date = new Date(createdAt);
    const month = MONTH_NAMES[date.getMonth()];
    const year = date.getFullYear();
    return `Miembro desde ${month} ${year}`;
  }, [createdAt]);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Profile header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.nameText}>{name}</Text>
        {memberSince !== '' && (
          <Text style={styles.memberSince}>{memberSince}</Text>
        )}
      </View>

      {/* Edit profile button */}
      <TouchableOpacity style={styles.editButton} activeOpacity={0.7}>
        <Ionicons name="create-outline" size={18} color={Colors.teal} />
        <Text style={styles.editButtonText}>Editar perfil</Text>
      </TouchableOpacity>

      {/* Preferences section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferencias</Text>
        <GlassCard>
          {/* Voice toggle */}
          <TouchableOpacity
            style={styles.settingsRow}
            onPress={toggleVoice}
            activeOpacity={0.7}
          >
            <View style={styles.settingsLeft}>
              <Ionicons name="mic-outline" size={22} color={Colors.text} />
              <Text style={styles.settingsLabel}>Gu{'\u00ED'}a de voz</Text>
            </View>
            <View
              style={[
                styles.toggle,
                voiceEnabled ? styles.toggleOn : styles.toggleOff,
              ]}
            >
              <View
                style={[
                  styles.toggleKnob,
                  voiceEnabled ? styles.toggleKnobOn : styles.toggleKnobOff,
                ]}
              />
            </View>
          </TouchableOpacity>

          <View style={styles.settingsDivider} />

          {/* Sound toggle */}
          <TouchableOpacity
            style={styles.settingsRow}
            onPress={toggleSound}
            activeOpacity={0.7}
          >
            <View style={styles.settingsLeft}>
              <Ionicons name="musical-notes-outline" size={22} color={Colors.text} />
              <Text style={styles.settingsLabel}>Sonidos ambientales</Text>
            </View>
            <View
              style={[
                styles.toggle,
                soundEnabled ? styles.toggleOn : styles.toggleOff,
              ]}
            >
              <View
                style={[
                  styles.toggleKnob,
                  soundEnabled ? styles.toggleKnobOn : styles.toggleKnobOff,
                ]}
              />
            </View>
          </TouchableOpacity>
        </GlassCard>
      </View>

      {/* About section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Sobre PULMO</Text>
        <GlassCard>
          <View style={styles.aboutRow}>
            <View style={styles.settingsLeft}>
              <Ionicons name="information-circle-outline" size={22} color={Colors.text} />
              <Text style={styles.settingsLabel}>Versi{'\u00F3'}n</Text>
            </View>
            <Text style={styles.aboutValue}>1.0.0</Text>
          </View>

          <View style={styles.settingsDivider} />

          <TouchableOpacity style={styles.aboutRow} activeOpacity={0.7}>
            <View style={styles.settingsLeft}>
              <Ionicons name="shield-checkmark-outline" size={22} color={Colors.text} />
              <Text style={styles.settingsLabel}>Pol{'\u00ED'}tica de privacidad</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>

          <View style={styles.settingsDivider} />

          <TouchableOpacity style={styles.aboutRow} activeOpacity={0.7}>
            <View style={styles.settingsLeft}>
              <Ionicons name="document-text-outline" size={22} color={Colors.text} />
              <Text style={styles.settingsLabel}>T{'\u00E9'}rminos de uso</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        </GlassCard>
      </View>

      {/* Danger zone: Reset data */}
      <TouchableOpacity
        style={styles.dangerButton}
        onPress={resetUser}
        activeOpacity={0.7}
      >
        <Ionicons name="trash-outline" size={18} color={Colors.coral} />
        <Text style={styles.dangerButtonText}>Restablecer datos</Text>
      </TouchableOpacity>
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
  profileHeader: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 20,
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.background,
  },
  nameText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 14,
  },
  memberSince: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.teal,
    borderRadius: 12,
    paddingVertical: 12,
    marginBottom: 32,
  },
  editButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.teal,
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
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  settingsLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingsLabel: {
    fontSize: 15,
    color: Colors.text,
  },
  settingsDivider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
  },
  toggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  toggleOn: {
    backgroundColor: Colors.teal,
  },
  toggleOff: {
    backgroundColor: Colors.backgroundCardSolid,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  toggleKnob: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: Colors.text,
  },
  toggleKnobOn: {
    alignSelf: 'flex-end',
  },
  toggleKnobOff: {
    alignSelf: 'flex-start',
  },
  aboutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  aboutValue: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: Colors.coral,
    borderRadius: 12,
    paddingVertical: 14,
    marginTop: 8,
    marginBottom: 20,
  },
  dangerButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.coral,
  },
});
