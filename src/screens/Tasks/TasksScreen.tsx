import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenWrapper, Header, Section, TaskCard, FAB } from '../../components';
import { colorTokens, spacing, typography, radius } from '../../theme';
import { useThemeStore, useTaskStore } from '../../store';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DATES = [12, 13, 14, 15, 16, 17, 18];

export const TasksScreen: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(14);
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const { tasks, toggleTask, deleteTask } = useTaskStore();
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  const activeTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <ScreenWrapper>
      <Header title="My Tasks" subtitle={`${activeTasks.length} active tasks`} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.calendar}>
        {DAYS.map((day, index) => {
          const date = DATES[index];
          const isSelected = date === selectedDate;
          return (
            <Pressable
              key={date}
              onPress={() => setSelectedDate(date)}
              style={[
                styles.dateCard,
                {
                  backgroundColor: isSelected ? theme.primary : theme.surface,
                },
              ]}>
              <Text
                style={[
                  styles.dayText,
                  { color: isSelected ? '#FFFFFF' : theme.textSecondary },
                ]}>
                {day}
              </Text>
              <Text
                style={[
                  styles.dateText,
                  { color: isSelected ? '#FFFFFF' : theme.text },
                ]}>
                {date}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView
        style={styles.taskList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.taskListContent}>
        {activeTasks.length > 0 && (
          <Section title="Active">
            {activeTasks.map((task, index) => (
              <Animated.View
                key={task.id}
                entering={FadeInDown.delay(index * 100).springify()}>
                <TaskCard
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              </Animated.View>
            ))}
          </Section>
        )}

        {completedTasks.length > 0 && (
          <Section title="Completed">
            {completedTasks.map((task, index) => (
              <Animated.View
                key={task.id}
                entering={FadeInDown.delay(index * 100).springify()}>
                <TaskCard
                  task={task}
                  onToggle={() => toggleTask(task.id)}
                  onDelete={() => deleteTask(task.id)}
                />
              </Animated.View>
            ))}
          </Section>
        )}

        {tasks.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🎉</Text>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>All caught up!</Text>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No tasks for today. Tap + to add a new task.
            </Text>
          </View>
        )}

        <View style={{ height: 120 }} />
      </ScrollView>

      <FAB onPress={() => console.log('Add task')} />
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  calendar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  dateCard: {
    width: 64,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayText: {
    ...typography.small,
    marginBottom: 4,
  },
  dateText: {
    ...typography.bodyMedium,
    fontWeight: '700',
  },
  taskList: {
    flex: 1,
  },
  taskListContent: {
    paddingBottom: spacing.lg,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: spacing.md,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  emptyText: {
    ...typography.body,
    textAlign: 'center',
  },
});
