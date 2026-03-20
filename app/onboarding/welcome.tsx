import { View, Text, Pressable, StyleSheet, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import { Colors } from '../../constants/colors';

export default function WelcomeScreen() {
  const router = useRouter();
  const orbOpacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(orbOpacity, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(orbOpacity, {
          toValue: 0.4,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [orbOpacity]);

  const orbAnimatedStyle = { opacity: orbOpacity };

  const handleStart = () => {
    router.push('/onboarding/name');
  };

  return (
    <LinearGradient
      colors={[Colors.background, Colors.backgroundLight, Colors.background]}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>PULMO</Text>

          <View style={styles.orbContainer}>
            <Animated.View style={[styles.orb, { opacity: orbOpacity }]}>
              <LinearGradient
                colors={[Colors.teal, Colors.tealDark]}
                style={styles.orbGradient}
              />
            </Animated.View>
            <View style={styles.orbGlow} />
          </View>

          <Text style={styles.tagline}>Tu coach de respiración</Text>
          <Text style={styles.subtitle}>
            Mejora tu bienestar con técnicas de respiración basadas en ciencia
          </Text>
        </View>

        <View style={styles.bottomSection}>
          <Pressable
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
            onPress={handleStart}
          >
            <Text style={styles.buttonText}>Comenzar</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: Colors.teal,
    letterSpacing: 8,
    textAlign: 'center',
    marginBottom: 40,
  },
  orbContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  orb: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
  },
  orbGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  orbGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.teal,
    opacity: 0.15,
  },
  tagline: {
    fontSize: 18,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textTertiary,
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: 16,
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
  buttonText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.background,
  },
});
