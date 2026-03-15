import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
} from 'react-native';
import { COLORS } from '../utils/constants';
import { useChat } from '../context/ChatContext';

const { width } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }) {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [step, setStep] = useState(0);
  const { setUser } = useChat();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const locationRef = useRef(null);

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleNext = () => {
    if (step === 0 && name.trim()) {
      setStep(1);
      setTimeout(() => locationRef.current?.focus(), 300);
    } else if (step === 1 && location.trim()) {
      setUser(name.trim(), location.trim());
      navigation.replace('Chat');
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>H</Text>
          </View>
          <Text style={styles.appName}>Harmony</Text>
          <Text style={styles.subtitle}>Seni tanimayi cok isterim</Text>
        </View>

        <View style={styles.formContainer}>
          {step === 0 ? (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Sana ne diyelim?</Text>
              <TextInput
                style={styles.input}
                placeholder="Adini yaz..."
                placeholderTextColor={COLORS.textMuted}
                value={name}
                onChangeText={setName}
                autoFocus
                returnKeyType="next"
                onSubmitEditing={handleNext}
                selectionColor={COLORS.primary}
              />
            </View>
          ) : (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Nerelisin {name}?</Text>
              <TextInput
                ref={locationRef}
                style={styles.input}
                placeholder="Sehrini yaz..."
                placeholderTextColor={COLORS.textMuted}
                value={location}
                onChangeText={setLocation}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleNext}
                selectionColor={COLORS.primary}
              />
            </View>
          )}

          <TouchableOpacity
            style={[
              styles.button,
              !(step === 0 ? name.trim() : location.trim()) && styles.buttonDisabled,
            ]}
            onPress={handleNext}
            disabled={!(step === 0 ? name.trim() : location.trim())}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>
              {step === 0 ? 'Devam' : 'Sohbete Basla'}
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.privacy}>Tamamen anonim. Veri saklanmaz.</Text>
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  logoText: {
    fontSize: 36,
    fontWeight: '700',
    color: COLORS.white,
  },
  appName: {
    fontSize: 32,
    fontWeight: '700',
    color: COLORS.text,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 8,
  },
  formContainer: {
    width: '100%',
    maxWidth: 340,
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    color: COLORS.textSecondary,
    marginBottom: 12,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 17,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  buttonDisabled: {
    opacity: 0.4,
    shadowOpacity: 0,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.white,
  },
  privacy: {
    position: 'absolute',
    bottom: 50,
    fontSize: 12,
    color: COLORS.textMuted,
  },
});
