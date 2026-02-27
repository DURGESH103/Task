import React from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { NeumorphicCard } from '../components/NeumorphicCard';
import { FAB } from '../components/FAB';
import { colors, gradients } from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useStore } from '../store';

export const HomeScreen: React.FC = () => {
  const { isDarkMode, user, tasks } = useStore();
  const theme = isDarkMode ? colors.dark : colors.light;

  const completedToday = tasks.filter((t) => t.completed).length;
  const totalToday = tasks.length;
  const progressPercent = totalToday > 0 ? (completedToday / totalToday) * 100 : 0;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: theme.textSecondary }]}>
              {getGreeting()}
            </Text>
            <Text style={[styles.name, { color: theme.text }]}>{user.name}</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{user.avatar}</Text>
          </View>
        </View>

        <NeumorphicCard style={styles.summaryCard}>
          <LinearGradient
            colors={gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.summaryGradient}>
            <Text style={styles.summaryTitle}>Today's Progress</Text>
            <View style={styles.summaryStats}>
              <View>
                <Text style={styles.summaryNumber}>{completedToday}</Text>
                <Text style={styles.summaryLabel}>Completed</Text>
              </View>
              <View style={styles.divider} />
              <View>
                <Text style={styles.summaryNumber}>{totalToday - completedToday}</Text>
                <Text style={styles.summaryLabel}>Remaining</Text>
              </View>
              <View style={styles.divider} />
              <View>
                <Text style={styles.summaryNumber}>{Math.round(progressPercent)}%</Text>
                <Text style={styles.summaryLabel}>Progress</Text>
              </View>
            </View>
          </LinearGradient>
        </NeumorphicCard>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Actions</Text>

        <View style={styles.grid}>
          <NeumorphicCard style={styles.gridCard}>
            <View style={[styles.iconContainer, { backgroundColor: colors.light.primary + '20' }]}>
              <Text style={styles.cardIcon}>📋</Text>
            </View>
            <Text style={[styles.cardTitle, { color: theme.text }]}>My Tasks</Text>
            <Text style={[styles.cardValue, { color: theme.textSecondary }]}>
              {totalToday} active
            </Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.gridCard}>
            <View style={[styles.iconContainer, { backgroundColor: colors.light.success + '20' }]}>
              <Text style={styles.cardIcon}>🎯</Text>
            </View>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Goals</Text>
            <Text style={[styles.cardValue, { color: theme.textSecondary }]}>
              {user.streak} day streak
            </Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.gridCard}>
            <View style={[styles.iconContainer, { backgroundColor: colors.light.accent + '20' }]}>
              <Text style={styles.cardIcon}>📊</Text>
            </View>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Analytics</Text>
            <Text style={[styles.cardValue, { color: theme.textSecondary }]}>
              87% productivity
            </Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.gridCard}>
            <View style={[styles.iconContainer, { backgroundColor: colors.light.warning + '20' }]}>
              <Text style={styles.cardIcon}>⚡</Text>
            </View>
            <Text style={[styles.cardTitle, { color: theme.text }]}>Focus Mode</Text>
            <Text style={[styles.cardValue, { color: theme.textSecondary }]}>Start session</Text>
          </NeumorphicCard>
        </View>

        <NeumorphicCard style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Text style={styles.insightBadge}>✨ AI Insight</Text>
          </View>
          <Text style={[styles.insightTitle, { color: theme.text }]}>
            You're most productive in the morning
          </Text>
          <Text style={[styles.insightText, { color: theme.textSecondary }]}>
            Schedule your high-priority tasks between 9-11 AM for optimal results.
          </Text>
        </NeumorphicCard>

        <View style={{ height: 120 }} />
      </ScrollView>

      <FAB onPress={() => console.log('Add task')} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  greeting: {
    ...typography.caption,
    marginBottom: 4,
  },
  name: {
    ...typography.h2,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.light.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 24,
  },
  summaryCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    padding: 0,
    overflow: 'hidden',
  },
  summaryGradient: {
    padding: spacing.lg,
  },
  summaryTitle: {
    ...typography.h3,
    color: '#FFFFFF',
    marginBottom: spacing.md,
  },
  summaryStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  summaryNumber: {
    ...typography.h1,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  summaryLabel: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: 4,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  sectionTitle: {
    ...typography.h3,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  gridCard: {
    width: '47%',
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  cardIcon: {
    fontSize: 28,
  },
  cardTitle: {
    ...typography.bodyMedium,
    marginBottom: 4,
  },
  cardValue: {
    ...typography.caption,
  },
  insightCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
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
