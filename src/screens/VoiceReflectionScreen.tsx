import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Typography, Spacing } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const VoiceReflectionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onStop = () => {
    navigation.navigate('ReflectionReview');
  };
  const [isRecording, setIsRecording] = useState(false);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0.5);

  const startRecording = () => {
    setIsRecording(true);
    scale.value = withRepeat(
      withTiming(1.2, { duration: 1000 }),
      -1,
      true
    );
    opacity.value = withRepeat(
      withTiming(0.8, { duration: 1000 }),
      -1,
      true
    );
  };

  const stopRecording = () => {
    setIsRecording(false);
    scale.value = withTiming(1);
    opacity.value = withTiming(0.5);
    onStop();
  };

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Voice Reflection</Text>
        <Text style={styles.subtitle}>Say anything. We'll listen.</Text>

        <View style={styles.micContainer}>
          <TouchableOpacity
            style={styles.micButton}
            onPress={isRecording ? stopRecording : startRecording}
            activeOpacity={0.8}
          >
            <Animated.View style={[styles.micCircle, buttonStyle]}>
              <Text style={styles.micIcon}>🎤</Text>
            </Animated.View>
          </TouchableOpacity>

          {isRecording && (
            <View style={styles.waveform}>
              {[1, 2, 3, 4, 5].map((i) => (
                <View
                  key={i}
                  style={[
                    styles.waveformBar,
                    {
                      height: 20 + Math.random() * 40,
                      animationDelay: i * 100,
                    },
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        {isRecording && (
          <Text style={styles.recordingText}>Recording...</Text>
        )}
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xxl,
    textAlign: 'center',
  },
  micContainer: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  micButton: {
    marginBottom: Spacing.xl,
  },
  micCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  micIcon: {
    fontSize: 48,
  },
  waveform: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 60,
  },
  waveformBar: {
    width: 4,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  recordingText: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.lg,
  },
});
