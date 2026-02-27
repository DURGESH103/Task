import { create } from 'zustand';

export interface User {
  name: string;
  avatar: string;
  email: string;
  tasksCompleted: number;
  streak: number;
}

export interface Analytics {
  weeklyData: { day: string; completed: number; total: number }[];
  productivity: number;
  totalTasks: number;
  completedTasks: number;
}

interface UIState {
  user: User;
  analytics: Analytics;
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  user: {
    name: 'Alex Morgan',
    avatar: '👤',
    email: 'alex@lumitask.app',
    tasksCompleted: 127,
    streak: 12,
  },
  analytics: {
    weeklyData: [
      { day: 'Mon', completed: 8, total: 10 },
      { day: 'Tue', completed: 12, total: 15 },
      { day: 'Wed', completed: 10, total: 12 },
      { day: 'Thu', completed: 15, total: 18 },
      { day: 'Fri', completed: 9, total: 11 },
      { day: 'Sat', completed: 5, total: 6 },
      { day: 'Sun', completed: 7, total: 8 },
    ],
    productivity: 87,
    totalTasks: 80,
    completedTasks: 70,
  },
  isLoading: false,
  setLoading: (loading) => set({ isLoading: loading }),
}));
