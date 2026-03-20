import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useUserStore } from '../../stores/userStore';
import { Colors } from '../../constants/colors';

export default function NameScreen() {
  const router = useRouter();
  const setName = useUserStore((state) => state.setName);
  const [name, setLocalName] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const isValid = name.trim().length > 0;

  const handleNext = () => {
    if (!isValid) return;
    setName(name.trim());
    router.push('/onboarding/goal');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <Text style={styles.title}>¿Cómo te llamamos?</Text>
          <Text style={styles.subtitle}>
            Usaremos tu nombre para personalizar tu experiencia
          </Text>
          <TextInput
            style={[
              styles.input,
              isFocused && styles.inputFocused,
            ]}
            placeholder="Tu nombre"
            placeholderTextColor={Colors.textTertiary}
            value={name}
            onChangeText={setLocalName}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            autoFocus
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="next"
            onSubmitEditing={handleNext}
          />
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
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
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
  input: {
    backgroundColor: Colors.backgroundCard,
    borderWidth: 1.5,
    borderColor: Colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 18,
    color: Colors.text,
  },
  inputFocused: {
    borderColor: Colors.teal,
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
