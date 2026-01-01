import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface SupportStyle {
  id: string;
  label: string;
  description: string;
}

const SUPPORT_STYLES: SupportStyle[] = [
  {
    id: 'calm',
    label: 'Calm & minimal',
    description: 'Simple, unobtrusive guidance',
  },
  {
    id: 'structured',
    label: 'Structured & guided',
    description: 'Clear steps and regular check-ins',
  },
  {
    id: 'smart',
    label: 'Smart & automated',
    description: 'AI-powered insights and suggestions',
  },
];

export const OnboardingSupportStyleScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onContinue = () => {
    navigation.navigate('Permissions');
  };
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>How would you like LifeFlow to support you?</Text>

        <View style={styles.optionsContainer}>
          {SUPPORT_STYLES.map((style) => {
            const isSelected = selectedStyle === style.id;
            return (
              <TouchableOpacity
                key={style.id}
                style={[
                  styles.optionCard,
                  isSelected && styles.optionCardSelected,
                ]}
                onPress={() => setSelectedStyle(style.id)}
                activeOpacity={0.7}
              >
                <View style={styles.optionContent}>
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                  <View style={styles.optionTextContainer}>
                    <Text
                      style={[
                        styles.optionLabel,
                        isSelected && styles.optionLabelSelected,
                      ]}
                    >
                      {style.label}
                    </Text>
                    <Text style={styles.optionDescription}>
                      {style.description}
                    </Text>
                  </View>
                </View>
                {isSelected && (
                  <View style={styles.selectedIndicator} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Continue"
          onPress={onContinue}
          disabled={!selectedStyle}
        />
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
    paddingTop: Spacing.xl,
  },
  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  optionsContainer: {
    gap: Spacing.md,
  },
  optionCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  optionCardSelected: {
    backgroundColor: `${Colors.secondary}26`,
    borderColor: Colors.secondary,
    borderWidth: 2,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.divider,
    marginRight: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: {
    borderColor: Colors.secondary,
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.secondary,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionLabel: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  optionLabelSelected: {
    color: Colors.secondary,
  },
  optionDescription: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  selectedIndicator: {
    position: 'absolute',
    right: Spacing.lg,
    top: Spacing.lg,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.secondary,
    opacity: 0.3,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
