import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const WelcomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onContinue = () => {
    navigation.navigate('OnboardingLifeAreas');
  };
  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.shapesContainer}>
          <View style={[styles.shape, styles.shape1]} />
          <View style={[styles.shape, styles.shape2]} />
          <View style={[styles.shape, styles.shape3]} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Welcome to LifeFlow</Text>
          <Text style={styles.body}>
            Your all-in-one companion for building better days. Track habits, stay mindful,
            and create the life you want—one step at a time.
          </Text>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton title="Get Started" onPress={onContinue} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl,
  },
  shapesContainer: {
    height: '40%',
    position: 'relative',
    marginBottom: Spacing.xl,
  },
  shape: {
    position: 'absolute',
    borderRadius: 100,
    opacity: 0.1,
  },
  shape1: {
    width: 200,
    height: 200,
    backgroundColor: Colors.secondary,
    top: 0,
    left: 20,
  },
  shape2: {
    width: 150,
    height: 150,
    backgroundColor: Colors.secondary,
    top: 80,
    right: 10,
  },
  shape3: {
    width: 100,
    height: 100,
    backgroundColor: Colors.secondary,
    top: 150,
    left: 100,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  body: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
