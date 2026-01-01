import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '../constants/DesignTokens';

interface LifeRingProps {
  habits: number;
  fitness: number;
  finance: number;
  focus: number;
  size?: number;
}

const { width } = Dimensions.get('window');
const RING_SIZE = width * 0.6;
const STROKE_WIDTH = 16;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const LifeRing: React.FC<LifeRingProps> = ({
  habits,
  fitness,
  finance,
  focus,
  size = RING_SIZE,
}) => {
  const segments = [
    { value: habits, color: Colors.primary, offset: 0 },
    { value: fitness, color: Colors.secondary, offset: habits },
    { value: finance, color: Colors.warning, offset: habits + fitness },
    { value: focus, color: Colors.success, offset: habits + fitness + finance },
  ];

  let currentOffset = 0;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={RADIUS}
          stroke={Colors.divider}
          strokeWidth={STROKE_WIDTH}
          fill="none"
        />
        {segments.map((segment, index) => {
          const strokeDashoffset =
            CIRCUMFERENCE - (segment.value / 100) * CIRCUMFERENCE;
          const rotation = (currentOffset / 100) * 360;
          currentOffset += segment.value;

          return (
            <Circle
              key={index}
              cx={size / 2}
              cy={size / 2}
              r={RADIUS}
              stroke={segment.color}
              strokeWidth={STROKE_WIDTH}
              fill="none"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(${-90 + rotation} ${size / 2} ${size / 2})`}
            />
          );
        })}
      </Svg>
      <View style={styles.centerContent}>
        <View style={styles.centerTextContainer}>
          <Text style={styles.percentage}>
            {Math.round(segments.reduce((sum, s) => sum + s.value, 0) / 4)}%
          </Text>
          <Text style={styles.label}>Today</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  centerContent: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    width: RING_SIZE,
    height: RING_SIZE,
  },
  centerTextContainer: {
    alignItems: 'center',
  },
  percentage: {
    fontSize: 32,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  label: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
