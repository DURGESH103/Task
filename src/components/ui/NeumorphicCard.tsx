import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colorTokens, radius, shadows } from '../../../theme';
import { useThemeStore } from '../../../store';

interface NeumorphicCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  elevated?: boolean;
}

export const NeumorphicCard: React.FC<NeumorphicCardProps> = ({
  children,
  style,
  elevated = false,
}) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: elevated ? theme.surfaceElevated : theme.surface,
        },
        elevated ? shadows.medium : shadows.soft,
        style,
      ]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: 20,
  },
});
