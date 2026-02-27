import React from 'react';
import { StyleSheet, View, Text, ScrollView, Switch } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ScreenWrapper, Header, Section, NeumorphicCard, Button } from '../../components';
import { colorTokens, gradients, spacing, typography } from '../../theme';
import { useThemeStore, useUIStore } from '../../store';

export const ProfileScreen: React.FC = () => {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const user = useUIStore((state) => state.user);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  return (
    <ScreenWrapper>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header title="Profile" />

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

        <Section>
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
        </Section>

        <Section title="Achievements">
          <View style={styles.achievementsContainer}>
            {['🏆', '⭐', '🎯', '🔥', '💎', '🚀'].map((emoji, index) => (
              <NeumorphicCard key={index} style={styles.achievementBadge}>
                <Text style={styles.achievementEmoji}>{emoji}</Text>
              </NeumorphicCard>
            ))}
          </View>
        </Section>

        <Section title="Settings">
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
        </Section>

        <Section>
          <Button title="Edit Profile" onPress={() => {}} variant="primary" />
          <Button
            title="Sign Out"
            onPress={() => {}}
            variant="ghost"
            style={{ marginTop: spacing.md }}
          />
        </Section>

        <View style={{ height: 100 }} />
      </ScrollView>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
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
    gap: spacing.md,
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
  achievementsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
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
});
