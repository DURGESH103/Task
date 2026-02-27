import React from 'react';
import { StyleSheet, View, Text, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { NeumorphicCard } from '../components/NeumorphicCard';
import { Button } from '../components/Button';
import { colors, gradients } from '../theme/colors';
import { spacing, typography, borderRadius } from '../theme';
import { useStore } from '../store';

export const ProfileScreen: React.FC = () => {
  const { isDarkMode, user, toggleTheme } = useStore();
  const theme = isDarkMode ? colors.dark : colors.light;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: theme.text }]}>Profile</Text>
        </View>

        <View style={styles.avatarSection}>
          <LinearGradient
            colors={gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatarGradient}>
            <Text style={styles.avatarLarge}>{user.avatar}</Text>
          </LinearGradient>
          <Text style={[styles.userName, { color: theme.text }]}>{user.name}</Text>
          <Text style={[styles.userEmail, { color: theme.textSecondary }]}>{user.email}</Text>
        </View>

        <View style={styles.statsContainer}>
          <NeumorphicCard style={styles.statCard}>
            <Text style={[styles.statNumber, { color: theme.text }]}>
              {user.tasksCompleted}
            </Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>
              Tasks Completed
            </Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.statCard}>
            <Text style={[styles.statNumber, { color: theme.text }]}>{user.streak}</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Day Streak</Text>
          </NeumorphicCard>

          <NeumorphicCard style={styles.statCard}>
            <Text style={[styles.statNumber, { color: theme.text }]}>87%</Text>
            <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Productivity</Text>
          </NeumorphicCard>
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Achievements</Text>
        <View style={styles.achievementsContainer}>
          {['🏆', '⭐', '🎯', '🔥', '💎', '🚀'].map((emoji, index) => (
            <NeumorphicCard key={index} style={styles.achievementBadge}>
              <Text style={styles.achievementEmoji}>{emoji}</Text>
            </NeumorphicCard>
          ))}
        </View>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>Settings</Text>

        <NeumorphicCard style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>Dark Mode</Text>
              <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                Toggle dark theme
              </Text>
            </View>
            <Switch
              value={isDarkMode}
              onValueChange={toggleTheme}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </NeumorphicCard>

        <NeumorphicCard style={styles.settingCard}>
          <View style={styles.settingRow}>
            <View style={styles.settingInfo}>
              <Text style={[styles.settingTitle, { color: theme.text }]}>Notifications</Text>
              <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                Task reminders and updates
              </Text>
            </View>
            <Switch
              value={true}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </NeumorphicCard>

        <View style={styles.buttonContainer}>
          <Button title="Edit Profile" onPress={() => {}} variant="primary" />
          <Button
            title="Sign Out"
            onPress={() => {}}
            variant="ghost"
            style={{ marginTop: spacing.md }}
          />
        </View>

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
  },
  avatarSection: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  avatarGradient: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  avatarLarge: {
    fontSize: 48,
  },
  userName: {
    ...typography.h2,
    marginBottom: 4,
  },
  userEmail: {
    ...typography.body,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginVertical: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  statNumber: {
    ...typography.h2,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: {
    ...typography.small,
    textAlign: 'center',
  },
  sectionTitle: {
    ...typography.h3,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  achievementBadge: {
    width: 64,
    height: 64,
    justifyContent: 'center',
    alignItems: 'center',
  },
  achievementEmoji: {
    fontSize: 32,
  },
  settingCard: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  settingInfo: {
    flex: 1,
  },
  settingTitle: {
    ...typography.bodyMedium,
    marginBottom: 4,
  },
  settingDescription: {
    ...typography.caption,
  },
  buttonContainer: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.lg,
  },
});
