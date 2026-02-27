export const gradients = {
  primary: ['#2563EB', '#1E40AF'],
  secondary: ['#60A5FA', '#3B82F6'],
  success: ['#34D399', '#10B981'],
  accent: ['#C4B5FD', '#A78BFA'],
  warm: ['#F59E0B', '#EF4444'],
} as const;

export type Gradients = typeof gradients;
