import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PrimaryButton } from '../components/PrimaryButton';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/DesignTokens';
import { RootStackParamList } from '../navigation/AppNavigator';
import { getHealthServiceName, getScreenTimeServiceName } from '../utils/platform';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface Permission {
  id: string;
  title: string;
  description: string;
  icon: string;
}

const getPermissions = (): Permission[] => [
  {
    id: 'health',
    title: getHealthServiceName(),
    description: 'Track fitness and wellness data',
    icon: '❤️',
  },
  {
    id: 'screentime',
    title: getScreenTimeServiceName(),
    description: 'Monitor device usage patterns',
    icon: '📱',
  },
  {
    id: 'financial',
    title: 'Financial Accounts',
    description: 'Connect banks for spending insights',
    icon: '💰',
  },
  {
    id: 'microphone',
    title: 'Microphone',
    description: 'Record voice reflections',
    icon: '🎤',
  },
];

export const PermissionsScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const PERMISSIONS = getPermissions();
  
  const onContinue = () => {
    navigation.navigate('Home');
  };
  const [permissions, setPermissions] = useState<Record<string, boolean>>({
    health: false,
    screentime: false,
    financial: false,
    microphone: false,
  });

  const togglePermission = (id: string) => {
    setPermissions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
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
        <Text style={styles.title}>Permissions</Text>
        <Text style={styles.subtitle}>
          Choose what LifeFlow can access to provide better insights
        </Text>

        <View style={styles.permissionsContainer}>
          {PERMISSIONS.map((permission) => (
            <View key={permission.id} style={styles.permissionCard}>
              <View style={styles.permissionIcon}>
                <Text style={styles.iconText}>{permission.icon}</Text>
              </View>
              <View style={styles.permissionContent}>
                <Text style={styles.permissionTitle}>{permission.title}</Text>
                <Text style={styles.permissionDescription}>
                  {permission.description}
                </Text>
              </View>
              <Switch
                value={permissions[permission.id]}
                onValueChange={() => togglePermission(permission.id)}
                trackColor={{ false: Colors.divider, true: Colors.primary }}
                thumbColor={Colors.surface}
              />
            </View>
          ))}
        </View>

        <Text style={styles.footerText}>You are always in control</Text>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <PrimaryButton title="Continue" onPress={onContinue} />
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
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  permissionsContainer: {
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  permissionCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.divider,
  },
  permissionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${Colors.primary}1F`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  iconText: {
    fontSize: 24,
  },
  permissionContent: {
    flex: 1,
  },
  permissionTitle: {
    ...Typography.sectionHeader,
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  permissionDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  footerText: {
    ...Typography.caption,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginBottom: Spacing.lg,
  },
  buttonContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
