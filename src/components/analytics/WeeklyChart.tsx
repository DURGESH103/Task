import React from 'react';
import { StyleSheet, View, Text, Dimensions } from 'react-native';
import Svg, { Line, Circle } from 'react-native-svg';
import { colorTokens, spacing, typography } from '../../../theme';
import { useThemeStore } from '../../../store';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - spacing.lg * 4;
const CHART_HEIGHT = 200;

interface WeeklyChartProps {
  data: { day: string; completed: number; total: number }[];
}

export const WeeklyChart: React.FC<WeeklyChartProps> = ({ data }) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  const maxValue = Math.max(...data.map((d) => d.total));
  const points = data.map((item, index) => {
    const x = (index / (data.length - 1)) * CHART_WIDTH;
    const y = CHART_HEIGHT - (item.completed / maxValue) * CHART_HEIGHT;
    return { x, y, completed: item.completed, total: item.total };
  });

  return (
    <View style={styles.container}>
      <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
        {points.map((point, index) => {
          if (index === 0) return null;
          const prevPoint = points[index - 1];
          return (
            <Line
              key={index}
              x1={prevPoint.x}
              y1={prevPoint.y}
              x2={point.x}
              y2={point.y}
              stroke={theme.primary}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
        {points.map((point, index) => (
          <Circle
            key={`circle-${index}`}
            cx={point.x}
            cy={point.y}
            r={6}
            fill={theme.primary}
          />
        ))}
      </Svg>
      <View style={styles.labels}>
        {data.map((item, index) => (
          <Text key={index} style={[styles.label, { color: theme.textSecondary }]}>
            {item.day}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.md,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  label: {
    ...typography.small,
  },
});
