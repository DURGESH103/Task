import React from 'react';
import { StyleSheet, View, Pressable, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colorTokens, spacing, radius, shadows } from '../../theme';
import { useThemeStore } from '../../store';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface TabBarIconProps {
  icon: string;
  label: string;
  isFocused: boolean;
  onPress: () => void;
}

const TabBarIcon: React.FC<TabBarIconProps> = ({ icon, label, isFocused, onPress }) => {
  const scale = useSharedValue(1);
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.9);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.tabItem, animatedStyle]}>
      <View
        style={[
          styles.tabIconContainer,
          isFocused && {
            backgroundColor: theme.primary + '20',
          },
        ]}>
        <Text style={styles.tabIcon}>{icon}</Text>
      </View>
      <Text
        style={[
          styles.tabLabel,
          { color: isFocused ? theme.primary : theme.textSecondary },
        ]}>
        {label}
      </Text>
    </AnimatedPressable>
  );
};

export const CustomTabBar = ({ state, descriptors, navigation }: any) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  const icons = ['🏠', '✓', '📊', '👤'];
  const labels = ['Home', 'Tasks', 'Analytics', 'Profile'];

  return (
    <View
      style={[
        styles.tabBar,
        { backgroundColor: theme.surface },
        shadows.soft,
      ]}>
      {state.routes.map((route: any, index: number) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TabBarIcon
            key={route.key}
            icon={icons[index]}
            label={labels[index]}
            isFocused={isFocused}
            onPress={onPress}
          />
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.xl,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  tabIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  tabIcon: {
    fontSize: 20,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
});
