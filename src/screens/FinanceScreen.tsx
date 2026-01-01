import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';

export const FinanceScreen: React.FC = () => {
  const weeklySpending = 342;
  const weeklyBudget = 400;
  const savingsProgress = 65;
  const isOnTrack = weeklySpending < weeklyBudget * 0.8;

  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Finance</Text>

        <View style={styles.spendingCard}>
          <Text style={styles.spendingAmount}>${weeklySpending}</Text>
          <Text style={styles.spendingLabel}>This week you spent</Text>
          <View
            style={[
              styles.statusBadge,
              isOnTrack ? styles.statusOnTrack : styles.statusWarning,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                isOnTrack ? styles.statusTextOnTrack : styles.statusTextWarning,
              ]}
            >
              {isOnTrack ? 'On track' : 'Slightly over'}
            </Text>
          </View>
        </View>

        <View style={styles.savingsCard}>
          <View style={styles.savingsHeader}>
            <Text style={styles.savingsTitle}>Savings Goal</Text>
            <Text style={styles.savingsPercentage}>{savingsProgress}%</Text>
          </View>
          <View style={styles.progressBarContainer}>
            <View
              style={[
                styles.progressBar,
                { width: `${savingsProgress}%` },
              ]}
            />
          </View>
          <Text style={styles.savingsSubtext}>$1,950 of $3,000 saved</Text>
        </View>
      </ScrollView>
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
    paddingBottom: Spacing.xl,
  },
  title: {
    ...Typography.title,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  spendingCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
    alignItems: 'center',
  },
  spendingAmount: {
    ...Typography.title,
    fontSize: 36,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  spendingLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
    marginTop: Spacing.sm,
  },
  statusOnTrack: {
    backgroundColor: `${Colors.success}26`,
  },
  statusWarning: {
    backgroundColor: `${Colors.warning}26`,
  },
  statusText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  statusTextOnTrack: {
    color: Colors.success,
  },
  statusTextWarning: {
    color: Colors.warning,
  },
  savingsCard: {
    backgroundColor: `${Colors.primary}1A`,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: `${Colors.primary}33`,
  },
  savingsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  savingsTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
  },
  savingsPercentage: {
    ...Typography.sectionHeader,
    color: Colors.primary,
    fontWeight: '600',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  savingsSubtext: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
