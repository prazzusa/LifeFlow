import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface MoodTag {
  id: string;
  label: string;
  color: string;
}

const MOOD_TAGS: MoodTag[] = [
  { id: 'calm', label: 'Calm', color: Colors.secondary },
  { id: 'happy', label: 'Happy', color: Colors.success },
  { id: 'stressed', label: 'Stressed', color: Colors.warning },
  { id: 'grateful', label: 'Grateful', color: Colors.primary },
];

export const ReflectionReviewScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const transcription = "Today was a good day. I felt calm and focused on my work. I'm grateful for the small moments of peace I found throughout the day.";
  
  const onSave = () => {
    navigation.navigate('Home');
  };
  const [editedText, setEditedText] = useState(transcription);
  const [selectedMoods, setSelectedMoods] = useState<Set<string>>(new Set());

  const toggleMood = (id: string) => {
    const newSelected = new Set(selectedMoods);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedMoods(newSelected);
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
        <Text style={styles.title}>Review Reflection</Text>

        <View style={styles.textBlock}>
          <TextInput
            style={styles.textInput}
            value={editedText}
            onChangeText={setEditedText}
            multiline
            textAlignVertical="top"
            placeholder="Your reflection..."
            placeholderTextColor={Colors.textTertiary}
          />
        </View>

        <View style={styles.moodsSection}>
          <Text style={styles.moodsTitle}>How are you feeling?</Text>
          <View style={styles.moodsContainer}>
            {MOOD_TAGS.map((mood) => {
              const isSelected = selectedMoods.has(mood.id);
              return (
                <TouchableOpacity
                  key={mood.id}
                  style={[
                    styles.moodTag,
                    {
                      backgroundColor: isSelected ? `${mood.color}26` : Colors.surface,
                      borderColor: isSelected ? mood.color : Colors.divider,
                    },
                  ]}
                  onPress={() => toggleMood(mood.id)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.moodTagText,
                      {
                        color: isSelected ? mood.color : Colors.textSecondary,
                      },
                    ]}
                  >
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton title="Save Reflection" onPress={onSave} />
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
  textBlock: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: Colors.divider,
    minHeight: 200,
  },
  textInput: {
    ...Typography.body,
    color: Colors.textPrimary,
    lineHeight: 24,
  },
  moodsSection: {
    marginBottom: Spacing.lg,
  },
  moodsTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  moodsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  moodTag: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 20,
    borderWidth: 1,
  },
  moodTagText: {
    ...Typography.body,
    fontWeight: '500',
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
