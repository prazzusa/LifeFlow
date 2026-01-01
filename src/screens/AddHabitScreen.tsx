import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Frequency {
  id: string;
  label: string;
}

const FREQUENCIES: Frequency[] = [
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'custom', label: 'Custom' },
];

const SUGGESTED_HABITS = [
  { id: '1', name: 'Morning meditation', icon: '🧘' },
  { id: '2', name: 'Drink water', icon: '💧' },
  { id: '3', name: 'Read 30 min', icon: '📚' },
  { id: '4', name: 'Exercise', icon: '🏃' },
  { id: '5', name: 'Journal', icon: '✍️' },
];

export const AddHabitScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onSave = () => {
    navigation.navigate('HabitSuccess');
  };
  
  const onCancel = () => {
    navigation.goBack();
  };
  const [habitName, setHabitName] = useState('');
  const [selectedFrequency, setSelectedFrequency] = useState<string>('daily');
  const [selectedTime, setSelectedTime] = useState('');

  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Add Habit</Text>

        <View style={styles.section}>
          <Text style={styles.label}>Habit name</Text>
          <TextInput
            style={styles.input}
            value={habitName}
            onChangeText={setHabitName}
            placeholder="e.g., Morning meditation"
            placeholderTextColor={Colors.textTertiary}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Frequency</Text>
          <View style={styles.frequencyContainer}>
            {FREQUENCIES.map((freq) => (
              <TouchableOpacity
                key={freq.id}
                style={[
                  styles.frequencyPill,
                  selectedFrequency === freq.id && styles.frequencyPillSelected,
                ]}
                onPress={() => setSelectedFrequency(freq.id)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.frequencyText,
                    selectedFrequency === freq.id && styles.frequencyTextSelected,
                  ]}
                >
                  {freq.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Time (optional)</Text>
          <TextInput
            style={styles.input}
            value={selectedTime}
            onChangeText={setSelectedTime}
            placeholder="e.g., 8:00 AM"
            placeholderTextColor={Colors.textTertiary}
          />
        </View>

        <View style={styles.suggestedSection}>
          <Text style={styles.suggestedTitle}>Suggested habits</Text>
          {SUGGESTED_HABITS.map((habit) => (
            <TouchableOpacity
              key={habit.id}
              style={styles.suggestedItem}
              onPress={() => setHabitName(habit.name)}
              activeOpacity={0.7}
            >
              <Text style={styles.suggestedIcon}>{habit.icon}</Text>
              <Text style={styles.suggestedName}>{habit.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancel}
          activeOpacity={0.7}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <PrimaryButton
          title="Save"
          onPress={onSave}
          disabled={!habitName.trim()}
          style={styles.saveButton}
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
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: 100,
  },
  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  label: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    ...Typography.body,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  frequencyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  frequencyPill: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  frequencyPillSelected: {
    backgroundColor: `${Colors.primary}26`,
    borderColor: Colors.primary,
  },
  frequencyText: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  frequencyTextSelected: {
    color: Colors.primary,
    fontWeight: '600',
  },
  suggestedSection: {
    marginTop: Spacing.lg,
  },
  suggestedTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  suggestedItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  suggestedIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
    opacity: 0.6,
  },
  suggestedName: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  buttonContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
  },
});
