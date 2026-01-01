import { Platform } from 'react-native';

export const getHealthServiceName = (): string => {
  return Platform.OS === 'ios' ? 'Apple Health' : 'Google Fit';
};

export const getScreenTimeServiceName = (): string => {
  return Platform.OS === 'ios' ? 'Screen Time' : 'Digital Wellbeing';
};

export const getFitnessDataSource = (): string => {
  return Platform.OS === 'ios'
    ? 'Apple Health'
    : 'Google Fit';
};
