import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LifeRing } from '../components/LifeRing';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Habit {
  id: string;
  name: string;
  completed: boolean;
}

const MOCK_HABITS: Habit[] = [
  { id: '1', name: 'Morning meditation', completed: true },
  { id: '2', name: 'Drink 8 glasses of water', completed: true },
  { id: '3', name: 'Read for 30 minutes', completed: false },
  { id: '4', name: 'Evening walk', completed: false },
  { id: '5', name: 'Gratitude journal', completed: false },
];

export const HomeScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const userName = 'Friend';
  
  const onAddHabit = () => {
    navigation.navigate('AddHabit');
  };
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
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
        <View style={styles.header}>
          <Text style={styles.greeting}>
            {getGreeting()}, {userName}
          </Text>
          <Text style={styles.subtext}>Today is about showing up.</Text>
        </View>

        <View style={styles.lifeRingContainer}>
          <LifeRing habits={75} fitness={60} finance={45} focus={80} />
        </View>

        <View style={styles.habitsSection}>
          <Text style={styles.sectionTitle}>Today's Habits</Text>
          {MOCK_HABITS.map((habit) => (
            <View
              key={habit.id}
              style={[
                styles.habitCard,
                habit.completed && styles.habitCardCompleted,
              ]}
            >
              <View style={styles.habitContent}>
                <View
                  style={[
                    styles.checkbox,
                    habit.completed && styles.checkboxCompleted,
                  ]}
                >
                  {habit.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
                <Text
                  style={[
                    styles.habitName,
                    habit.completed && styles.habitNameCompleted,
                  ]}
                >
                  {habit.name}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={onAddHabit} activeOpacity={0.8}>
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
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
  header: {
    marginBottom: Spacing.xl,
  },
  greeting: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  subtext: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  lifeRingContainer: {
    alignItems: 'center',
    marginVertical: Spacing.xl,
  },
  habitsSection: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  habitCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  habitCardCompleted: {
    opacity: 0.7,
  },
  habitContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.divider,
    marginRight: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  checkmark: {
    color: Colors.surface,
    fontSize: 16,
    fontWeight: 'bold',
  },
  habitName: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  habitNameCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    bottom: Spacing.xl,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    color: Colors.surface,
    fontSize: 32,
    fontWeight: '300',
    lineHeight: 32,
  },
});
