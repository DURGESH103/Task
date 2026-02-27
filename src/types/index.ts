export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  category: string;
  createdAt: string;
}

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

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Tasks: undefined;
  Analytics: undefined;
  Profile: undefined;
};
