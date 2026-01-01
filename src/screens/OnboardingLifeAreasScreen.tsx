import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface LifeArea {
  id: string;
  label: string;
}

const LIFE_AREAS: LifeArea[] = [
  { id: 'personal', label: 'Personal' },
  { id: 'professional', label: 'Professional' },
  { id: 'fitness', label: 'Fitness' },
  { id: 'financial', label: 'Financial' },
];

export const OnboardingLifeAreasScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onContinue = () => {
    navigation.navigate('OnboardingSupportStyle');
  };
  const [selectedAreas, setSelectedAreas] = useState<Set<string>>(new Set());

  const toggleArea = (id: string) => {
    const newSelected = new Set(selectedAreas);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedAreas(newSelected);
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
        <Text style={styles.title}>What do you want to improve?</Text>

        <View style={styles.grid}>
          {LIFE_AREAS.map((area) => {
            const isSelected = selectedAreas.has(area.id);
            return (
              <TouchableOpacity
                key={area.id}
                style={[
                  styles.card,
                  isSelected && styles.cardSelected,
                ]}
                onPress={() => toggleArea(area.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.cardText,
                    isSelected && styles.cardTextSelected,
                  ]}
                >
                  {area.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton
          title="Continue"
          onPress={onContinue}
          disabled={selectedAreas.size === 0}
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
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.md,
  },
  card: {
    width: '47%',
    aspectRatio: 1.2,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    borderWidth: 1,
    borderColor: Colors.divider,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  cardSelected: {
    backgroundColor: `${Colors.primary}1F`,
    borderColor: Colors.primary,
    borderWidth: 2,
  },
  cardText: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
  },
  cardTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
