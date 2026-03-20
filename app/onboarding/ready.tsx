import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../../stores/userStore';
import { Colors } from '../../constants/colors';

const FEATURES = [
  '6 técnicas de respiración científicas',
  'Seguimiento de tu progreso diario',
  'Sesiones personalizadas',
];

export default function ReadyScreen() {
  const router = useRouter();
  const name = useUserStore((state) => state.name);
  const completeOnboarding = useUserStore((state) => state.completeOnboarding);

  const handleStart = () => {
    completeOnboarding();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="checkmark-circle"
            size={80}
            color={Colors.teal}
          />
        </View>

        <Text style={styles.title}>
          {'\u00A1'}Todo listo, {name}!
        </Text>
        <Text style={styles.subtitle}>
          Tu espacio de respiración está preparado
        </Text>
        <Text style={styles.description}>
          Hemos personalizado tu experiencia basándonos en tus preferencias
        </Text>

        <View style={styles.featuresContainer}>
          {FEATURES.map((feature, index) => (
            <View key={index} style={styles.featureRow}>
              <Ionicons
                name="checkmark"
                size={20}
                color={Colors.teal}
                style={styles.featureIcon}
              />
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomSection}>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={handleStart}
        >
          <Text style={styles.buttonText}>Comenzar a respirar</Text>
        </Pressable>

        <Pressable
          style={styles.skipButton}
          onPress={handleStart}
        >
          <Text style={styles.skipText}>Saltar tutorial</Text>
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
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.teal,
    textAlign: 'center',
    marginBottom: 16,
    fontWeight: '600',
  },
  description: {
    fontSize: 15,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  featuresContainer: {
    alignSelf: 'stretch',
    backgroundColor: Colors.backgroundCard,
    borderRadius: 16,
    padding: 24,
    gap: 20,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    marginRight: 12,
  },
  featureText: {
    fontSize: 16,
    color: Colors.text,
    flex: 1,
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
    marginBottom: 16,
  },
  buttonPressed: {
    backgroundColor: Colors.tealDark,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.background,
  },
  skipButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  skipText: {
    fontSize: 14,
    color: Colors.textTertiary,
  },
});
