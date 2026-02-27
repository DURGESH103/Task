import React from 'react';
import { StyleSheet, Text, View, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { NeumorphicCard } from '../ui';
import { colorTokens, spacing, typography, animation } from '../../../theme';
import { useThemeStore } from '../../../store';
import { Task } from '../../../store/slices/taskStore';

interface TaskCardProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onToggle, onDelete }) => {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);
  const scale = useSharedValue(1);
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  const priorityColors = {
    low: theme.textTertiary,
    medium: colorTokens.light.warning,
    high: colorTokens.light.error,
  };

  const panGesture = Gesture.Pan()
    .onUpdate((e) => {
      translateX.value = e.translationX;
    })
    .onEnd((e) => {
      if (e.translationX < -100) {
        translateX.value = withTiming(-300, { duration: animation.duration.fast });
        opacity.value = withTiming(0, { duration: animation.duration.fast });
        runOnJS(setTimeout)(() => onDelete(), 250);
      } else if (e.translationX > 100) {
        runOnJS(onToggle)();
        translateX.value = withSpring(0, animation.spring.default);
      } else {
        translateX.value = withSpring(0, animation.spring.default);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }, { scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98, animation.spring.default);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, animation.spring.default);
  };

  return (
    <GestureDetector gesture={panGesture}>
      <Animated.View style={[animatedStyle, { marginBottom: spacing.md }]}>
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
          <NeumorphicCard>
            <View style={styles.container}>
              <Pressable onPress={onToggle} style={styles.checkbox}>
                <View
                  style={[
                    styles.checkboxInner,
                    {
                      backgroundColor: task.completed ? theme.primary : 'transparent',
                      borderColor: task.completed ? theme.primary : theme.border,
                    },
                  ]}>
                  {task.completed && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </Pressable>
              <View style={styles.content}>
                <Text
                  style={[
                    styles.title,
                    { color: theme.text },
                    task.completed && styles.completedText,
                  ]}>
                  {task.title}
                </Text>
                {task.description && (
                  <Text style={[styles.description, { color: theme.textSecondary }]}>
                    {task.description}
                  </Text>
                )}
                <View style={styles.meta}>
                  <View
                    style={[
                      styles.priorityBadge,
                      { backgroundColor: priorityColors[task.priority] + '20' },
                    ]}>
                    <Text
                      style={[
                        styles.priorityText,
                        { color: priorityColors[task.priority] },
                      ]}>
                      {task.priority}
                    </Text>
                  </View>
                  <Text style={[styles.category, { color: theme.textTertiary }]}>
                    {task.category}
                  </Text>
                </View>
              </View>
            </View>
          </NeumorphicCard>
        </Pressable>
      </Animated.View>
    </GestureDetector>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  checkbox: {
    marginRight: spacing.md,
    paddingTop: 2,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  title: {
    ...typography.bodyMedium,
    marginBottom: 4,
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
  description: {
    ...typography.caption,
    marginBottom: spacing.sm,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  priorityText: {
    ...typography.small,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  category: {
    ...typography.small,
  },
});
