import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { getHealthServiceName, getScreenTimeServiceName } from '../utils/platform';

interface SettingSection {
  id: string;
  title: string;
  items: SettingItem[];
}

interface SettingItem {
  id: string;
  label: string;
  hasChevron?: boolean;
}

const getSettings = (): SettingSection[] => [
  {
    id: 'goals',
    title: 'Goals',
    items: [
      { id: 'daily', label: 'Daily Goals' },
      { id: 'weekly', label: 'Weekly Goals' },
      { id: 'longterm', label: 'Long-term Goals' },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations',
    items: [
      { id: 'health', label: getHealthServiceName() },
      { id: 'screentime', label: getScreenTimeServiceName() },
      { id: 'finance', label: 'Financial Accounts' },
    ],
  },
  {
    id: 'notifications',
    title: 'Notifications',
    items: [
      { id: 'habits', label: 'Habit Reminders' },
      { id: 'reviews', label: 'Review Reminders' },
      { id: 'insights', label: 'Insight Updates' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy',
    items: [
      { id: 'data', label: 'Data Management' },
      { id: 'export', label: 'Export Data' },
      { id: 'delete', label: 'Delete Account' },
    ],
  },
];

export const SettingsScreen: React.FC = () => {
  const SETTINGS = getSettings();
  
  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Settings</Text>

        {SETTINGS.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionContent}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.settingItem,
                    index === section.items.length - 1 && styles.settingItemLast,
                  ]}
                  activeOpacity={0.7}
                >
                  <Text style={styles.settingLabel}>{item.label}</Text>
                  {item.hasChevron !== false && (
                    <Text style={styles.chevron}>›</Text>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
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
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.caption,
    color: Colors.textTertiary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.sm,
  },
  sectionContent: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  settingItemLast: {
    borderBottomWidth: 0,
  },
  settingLabel: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  chevron: {
    fontSize: 24,
    color: Colors.textTertiary,
    fontWeight: '300',
  },
});
