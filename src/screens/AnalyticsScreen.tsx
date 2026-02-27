import React from 'react';
import { StyleSheet, View, Text, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Line, Circle } from 'react-native-svg';
import { NeumorphicCard } from '../components/NeumorphicCard';
import { CircularProgress } from '../components/CircularProgress';
import { colors } from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useStore } from '../store';

const { width } = Dimensions.get('window');
const CHART_WIDTH = width - spacing.lg * 4;
const CHART_HEIGHT = 200;

export const AnalyticsScreen: React.FC = () => {
  const { isDarkMode, analytics } = useStore();
  const theme = isDarkMode ? colors.dark : colors.light;

  const maxValue = Math.max(...analytics.weeklyData.map((d) => d.total));
  const points = analytics.weeklyData.map((data, index) => {
    const x = (index / (analytics.weeklyData.length - 1)) * CHART_WIDTH;
    const y = CHART_HEIGHT - (data.completed / maxValue) * CHART_HEIGHT;
    return { x, y, completed: data.completed, total: data.total };
  });

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Analytics</Text>
          <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
            Your productivity insights
          </Text>
        </View>

        <NeumorphicCard style={styles.progressCard}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Overall Productivity</Text>
          <View style={styles.progressContainer}>
            <CircularProgress progress={analytics.productivity} size={140} />
            <View style={styles.progressStats}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.text }]}>
                  {analytics.completedTasks}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                  Completed
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: theme.text }]}>
                  {analytics.totalTasks}
                </Text>
                <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
                  Total Tasks
                </Text>
              </View>
            </View>
          </View>
        </NeumorphicCard>

        <NeumorphicCard style={styles.chartCard}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>Weekly Progress</Text>
          <View style={styles.chart}>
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
            <View style={styles.chartLabels}>
              {analytics.weeklyData.map((data, index) => (
                <Text
                  key={index}
                  style={[styles.chartLabel, { color: theme.textSecondary }]}>
                  {data.day}
                </Text>
              ))}
            </View>
          </View>
        </NeumorphicCard>

        <View style={styles.statsGrid}>
          <NeumorphicCard style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.light.success + '20' }]}>
              <Text style={styles.statEmoji}>🎯</Text>
            </View>
            <Text style={[styles.statCardValue, { color: theme.text }]}>12</Text>
            <Text style={[styles.statCardLabel, { color: theme.textSecondary }]}>
              Day Streak
            </Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: colors.light.primary + '20' }]}>
              <Text style={styles.statEmoji}>⚡</Text>
            </View>
            <Text style={[styles.statCardValue, { color: theme.text }]}>4.2h</Text>
            <Text style={[styles.statCardLabel, { color: theme.textSecondary }]}>
              Avg Focus
            </Text>
          </NeumorphicCard>
        </View>

        <NeumorphicCard style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Text style={styles.insightBadge}>💡 Insight</Text>
          </View>
          <Text style={[styles.insightTitle, { color: theme.text }]}>
            Peak Performance Hours
          </Text>
          <Text style={[styles.insightText, { color: theme.textSecondary }]}>
            You complete 40% more tasks between 9 AM - 12 PM. Consider scheduling important work
            during these hours.
          </Text>
        </NeumorphicCard>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  title: {
    ...typography.h2,
    marginBottom: 4,
  },
  subtitle: {
    ...typography.caption,
  },
  progressCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  cardTitle: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  progressStats: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  statItem: {
    marginBottom: spacing.md,
  },
  statValue: {
    ...typography.h2,
    fontWeight: '700',
  },
  statLabel: {
    ...typography.caption,
  },
  chartCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  chart: {
    paddingVertical: spacing.md,
  },
  chartLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  chartLabel: {
    ...typography.small,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statEmoji: {
    fontSize: 24,
  },
  statCardValue: {
    ...typography.h2,
    fontWeight: '700',
    marginBottom: 4,
  },
  statCardLabel: {
    ...typography.caption,
  },
  insightCard: {
    marginHorizontal: spacing.lg,
  },
  insightHeader: {
    marginBottom: spacing.sm,
  },
  insightBadge: {
    ...typography.small,
    color: colors.light.accent,
    fontWeight: '600',
  },
  insightTitle: {
    ...typography.bodyMedium,
    marginBottom: spacing.sm,
  },
  insightText: {
    ...typography.caption,
    lineHeight: 20,
  },
});
