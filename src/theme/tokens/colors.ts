export const colorTokens = {
  light: {
    primary: '#2563EB',
    primaryDark: '#1E40AF',
    secondary: '#60A5FA',
    accent: '#C4B5FD',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#EF4444',
    
    background: '#F8FAFC',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    
    text: '#0F172A',
    textSecondary: '#64748B',
    textTertiary: '#94A3B8',
    
    border: '#E2E8F0',
    divider: '#E2E8F0',
    
    shadow: 'rgba(15, 23, 42, 0.1)',
    shadowDark: 'rgba(15, 23, 42, 0.15)',
    overlay: 'rgba(0, 0, 0, 0.3)',
  },
  dark: {
    primary: '#3B82F6',
    primaryDark: '#2563EB',
    secondary: '#60A5FA',
    accent: '#C4B5FD',
    success: '#34D399',
    warning: '#FBBF24',
    error: '#EF4444',
    
    background: '#0F172A',
    surface: '#1E293B',
    surfaceElevated: '#334155',
    
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textTertiary: '#94A3B8',
    
    border: '#334155',
    divider: '#334155',
    
    shadow: 'rgba(0, 0, 0, 0.3)',
    shadowDark: 'rgba(0, 0, 0, 0.5)',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
};

export type ColorTokens = typeof colorTokens.light;
