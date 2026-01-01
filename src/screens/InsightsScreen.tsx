import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';

interface Insight {
  id: string;
  title: string;
  description: string;
}

const INSIGHTS: Insight[] = [
  {
    id: '1',
    title: 'Walking & Screen Time',
    description: 'When you walk more, screen time drops by an average of 23 minutes.',
  },
  {
    id: '2',
    title: 'Morning Routine Impact',
    description: 'Completing your morning habits leads to 40% more focus sessions.',
  },
  {
    id: '3',
    title: 'Sleep Quality',
    description: 'Evening walks correlate with better sleep quality. Keep it up!',
  },
];

export const InsightsScreen: React.FC = () => {
  return (
    <LinearGradient
      colors={[Colors.backgroundGradientTop, Colors.backgroundGradientBottom]}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Insights</Text>
        <Text style={styles.subtitle}>Discover patterns in your life</Text>

        <View style={styles.insightsContainer}>
          {INSIGHTS.map((insight, index) => (
            <View key={insight.id} style={styles.insightCard}>
              <LinearGradient
                colors={[Colors.secondary, Colors.primary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.accentBar}
              />
              <View style={styles.cardContent}>
                <Text style={styles.insightTitle}>{insight.title}</Text>
                <Text style={styles.insightDescription}>{insight.description}</Text>
              </View>
            </View>
          ))}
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
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  insightsContainer: {
    gap: Spacing.md,
  },
  insightCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  accentBar: {
    height: 4,
    width: '100%',
  },
  cardContent: {
    padding: Spacing.lg,
  },
  insightTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  insightDescription: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
});
