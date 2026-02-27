import React from 'react';
import { StyleSheet, View, Text, ViewStyle } from 'react-native';
import { colorTokens, spacing, typography } from '../../../theme';
import { useThemeStore } from '../../../store';

interface SectionProps {
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
}

export const Section: React.FC<SectionProps> = ({ title, children, style }) => {
  const isDarkMode = useThemeStore((state) => state.isDarkMode);
  const theme = isDarkMode ? colorTokens.dark : colorTokens.light;

  return (
    <View style={[styles.container, style]}>
      {title && <Text style={[styles.title, { color: theme.text }]}>{title}</Text>}
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h3,
    marginBottom: spacing.md,
  },
});
