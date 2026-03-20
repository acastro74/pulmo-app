import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useUserStore } from '../../stores/userStore';
import { Colors } from '../../constants/colors';

interface GoalOption {
  id: string;
  emoji: string;
  label: string;
}

const GOALS: GoalOption[] = [
  { id: 'stress', emoji: '\u{1F9D8}', label: 'Reducir estrés' },
  { id: 'sleep', emoji: '\u{1F634}', label: 'Dormir mejor' },
  { id: 'focus', emoji: '\u{1F3AF}', label: 'Mejorar concentración' },
  { id: 'wellbeing', emoji: '\u{2728}', label: 'Bienestar general' },
];

export default function GoalScreen() {
  const router = useRouter();
  const setGoal = useUserStore((state) => state.setGoal);
  const [selectedGoal, setSelectedGoal] = useState<string | null>(null);

  const isValid = selectedGoal !== null;

  const handleNext = () => {
    if (!isValid || !selectedGoal) return;
    setGoal(selectedGoal);
    router.push('/onboarding/ready');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>¿Qué buscas mejorar?</Text>
        <Text style={styles.subtitle}>
          Esto nos ayudará a personalizar tus recomendaciones
        </Text>

        <View style={styles.grid}>
          {GOALS.map((goal) => (
            <View key={goal.id} style={styles.cardWrapper}>
              <Pressable
                style={({ pressed }) => [
                  styles.card,
                  selectedGoal === goal.id && styles.cardSelected,
                  pressed && styles.cardPressed,
                ]}
                onPress={() => setSelectedGoal(goal.id)}
              >
                <Text style={styles.cardEmoji}>{goal.emoji}</Text>
                <Text
                  style={[
                    styles.cardLabel,
                    selectedGoal === goal.id && styles.cardLabelSelected,
                  ]}
                >
                  {goal.label}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomSection}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            !isValid && styles.buttonDisabled,
            pressed && isValid && styles.buttonPressed,
          ]}
          onPress={handleNext}
          disabled={!isValid}
        >
          <Text
            style={[
              styles.buttonText,
              !isValid && styles.buttonTextDisabled,
            ]}
          >
            Siguiente
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
    marginBottom: 40,
    lineHeight: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 16,
  },
  cardWrapper: {
    width: '47%',
  },
  card: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 16,
    paddingVertical: 28,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardSelected: {
    borderColor: Colors.teal,
    backgroundColor: 'rgba(78, 205, 196, 0.08)',
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardEmoji: {
    fontSize: 36,
    marginBottom: 12,
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },
  cardLabelSelected: {
    color: Colors.teal,
  },
  bottomSection: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  button: {
    backgroundColor: Colors.teal,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: Colors.tealDark,
  },
  buttonDisabled: {
    backgroundColor: Colors.backgroundCard,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.background,
  },
  buttonTextDisabled: {
    color: Colors.textTertiary,
  },
});
