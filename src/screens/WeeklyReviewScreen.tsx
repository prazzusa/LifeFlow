import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface ReviewCard {
  id: string;
  title: string;
  content: string;
  icon: string;
}

const REVIEW_CARDS: ReviewCard[] = [
  {
    id: '1',
    title: 'What went well',
    content: 'You completed 85% of your habits this week. Your morning routine is becoming a strong foundation.',
    icon: '✨',
  },
  {
    id: '2',
    title: 'What slipped',
    content: 'Evening walks were missed 3 times. Consider scheduling them earlier or making them shorter.',
    icon: '📉',
  },
  {
    id: '3',
    title: 'One suggestion',
    content: 'Try batching similar habits together. Your meditation and journaling flow well as a pair.',
    icon: '💡',
  },
];

export const WeeklyReviewScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  
  const onDone = () => {
    navigation.navigate('Home');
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
        <Text style={styles.title}>Weekly Review</Text>
        <Text style={styles.subtitle}>Reflect on your week</Text>

        <View style={styles.cardsContainer}>
          {REVIEW_CARDS.map((card) => (
            <View key={card.id} style={styles.card}>
              <Text style={styles.cardIcon}>{card.icon}</Text>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardContent}>{card.content}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton title="Done" onPress={onDone} />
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
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  cardsContainer: {
    gap: Spacing.md,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  cardIcon: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  cardContent: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
