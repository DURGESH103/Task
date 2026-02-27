import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { ScreenWrapper, Header, Section, NeumorphicCard, CircularProgress, WeeklyChart } from '../../components';
import { colorTokens, spacing, typography } from '../../theme';
import { useThemeStore, useUIStore } from '../../store';

export const AnalyticsScreen: React.FC = () => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const analytics = useUIStore((state) => state.analytics);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header title="Analytics" subtitle="Your productivity insights" />

        <Section>
          <NeumorphicCard>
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
        </Section>

        <Section>
          <NeumorphicCard>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Weekly Progress</Text>
            <WeeklyChart data={analytics.weeklyData} />
          </NeumorphicCard>
        </Section>

        <Section>
          <View style={styles.statsGrid}>
            <NeumorphicCard style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: colorTokens.light.success + '20' }]}>
                <Text style={styles.statEmoji}>🎯</Text>
              </View>
              <Text style={[styles.statCardValue, { color: theme.text }]}>12</Text>
              <Text style={[styles.statCardLabel, { color: theme.textSecondary }]}>
                Day Streak
              </Text>
            </NeumorphicCard>

            <NeumorphicCard style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: colorTokens.light.primary + '20' }]}>
                <Text style={styles.statEmoji}>⚡</Text>
              </View>
              <Text style={[styles.statCardValue, { color: theme.text }]}>4.2h</Text>
              <Text style={[styles.statCardLabel, { color: theme.textSecondary }]}>
                Avg Focus
              </Text>
            </NeumorphicCard>
          </View>
        </Section>

        <Section>
          <NeumorphicCard>
            <Text style={styles.insightBadge}>💡 Insight</Text>
            <Text style={[styles.insightTitle, { color: theme.text }]}>
              Peak Performance Hours
            </Text>
            <Text style={[styles.insightText, { color: theme.textSecondary }]}>
              You complete 40% more tasks between 9 AM - 12 PM. Consider scheduling important work
              during these hours.
            </Text>
          </NeumorphicCard>
        </Section>

        <View style={{ height: 100 }} />
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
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
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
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
  insightBadge: {
    ...typography.small,
    color: colorTokens.light.accent,
    fontWeight: '600',
    marginBottom: spacing.sm,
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
