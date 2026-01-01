import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';

export const ScreenTimeScreen: React.FC = () => {
  const todayMinutes = 142;
  const yesterdayMinutes = 168;
  const difference = yesterdayMinutes - todayMinutes;
  const isPositive = difference > 0;

  const dailyData = [
    { day: 'Mon', minutes: 180 },
    { day: 'Tue', minutes: 165 },
    { day: 'Wed', minutes: 172 },
    { day: 'Thu', minutes: 158 },
    { day: 'Fri', minutes: 142 },
  ];

  const maxMinutes = Math.max(...dailyData.map((d) => d.minutes));

  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Screen Time</Text>

        <View style={styles.summaryCard}>
          <Text style={styles.totalTime}>
            {Math.floor(todayMinutes / 60)}h {todayMinutes % 60}m
          </Text>
          <Text style={styles.totalLabel}>Total screen time today</Text>
          {isPositive && (
            <Text style={styles.comparisonText}>
              {difference} minutes less than yesterday
            </Text>
          )}
        </View>

        <View style={styles.chartCard}>
          <Text style={styles.chartTitle}>This week</Text>
          <View style={styles.barChart}>
            {dailyData.map((data, index) => {
              const height = (data.minutes / maxMinutes) * 120;
              return (
                <View key={index} style={styles.barContainer}>
                  <View style={styles.barWrapper}>
                    <View style={[styles.bar, { height }]} />
                  </View>
                  <Text style={styles.barLabel}>{data.day}</Text>
                </View>
              );
            })}
          </View>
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
  summaryCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
    alignItems: 'center',
  },
  totalTime: {
    ...Typography.title,
    fontSize: 36,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  totalLabel: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  comparisonText: {
    ...Typography.caption,
    color: Colors.success,
    fontWeight: '600',
  },
  chartCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  chartTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  barChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 140,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  barContainer: {
    flex: 1,
    alignItems: 'center',
  },
  barWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    width: '100%',
    maxWidth: 40,
    marginBottom: Spacing.sm,
  },
  bar: {
    width: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
