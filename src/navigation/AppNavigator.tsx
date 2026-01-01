import React, { useEffect } from 'react';
import { NavigationContainer, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import { LaunchScreen } from '../screens/LaunchScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { OnboardingLifeAreasScreen } from '../screens/OnboardingLifeAreasScreen';
import { OnboardingSupportStyleScreen } from '../screens/OnboardingSupportStyleScreen';
import { PermissionsScreen } from '../screens/PermissionsScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { AddHabitScreen } from '../screens/AddHabitScreen';
import { HabitSuccessScreen } from '../screens/HabitSuccessScreen';
import { FitnessScreen } from '../screens/FitnessScreen';
import { FinanceScreen } from '../screens/FinanceScreen';
import { ScreenTimeScreen } from '../screens/ScreenTimeScreen';
import { VoiceReflectionScreen } from '../screens/VoiceReflectionScreen';
import { ReflectionReviewScreen } from '../screens/ReflectionReviewScreen';
import { WeeklyReviewScreen } from '../screens/WeeklyReviewScreen';
import { InsightsScreen } from '../screens/InsightsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

export type RootStackParamList = {
  Launch: undefined;
  Welcome: undefined;
  OnboardingLifeAreas: undefined;
  OnboardingSupportStyle: undefined;
  Permissions: undefined;
  Home: undefined;
  AddHabit: undefined;
  HabitSuccess: undefined;
  Fitness: undefined;
  Finance: undefined;
  ScreenTime: undefined;
  VoiceReflection: undefined;
  ReflectionReview: undefined;
  WeeklyReview: undefined;
  Insights: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const LaunchScreenWrapper: React.FC = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    // Auto-transition from launch screen after 2 seconds
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return <LaunchScreen />;
};

export const AppNavigator: React.FC = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
        }}
        initialRouteName="Launch"
      >
        <Stack.Screen name="Launch" component={LaunchScreenWrapper} />
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen
          name="OnboardingLifeAreas"
          component={OnboardingLifeAreasScreen}
        />
        <Stack.Screen
          name="OnboardingSupportStyle"
          component={OnboardingSupportStyleScreen}
        />
        <Stack.Screen name="Permissions" component={PermissionsScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="AddHabit" component={AddHabitScreen} />
        <Stack.Screen name="HabitSuccess" component={HabitSuccessScreen} />
        <Stack.Screen name="Fitness" component={FitnessScreen} />
        <Stack.Screen name="Finance" component={FinanceScreen} />
        <Stack.Screen name="ScreenTime" component={ScreenTimeScreen} />
        <Stack.Screen
          name="VoiceReflection"
          component={VoiceReflectionScreen}
        />
        <Stack.Screen
          name="ReflectionReview"
          component={ReflectionReviewScreen}
        />
        <Stack.Screen name="WeeklyReview" component={WeeklyReviewScreen} />
        <Stack.Screen name="Insights" component={InsightsScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
