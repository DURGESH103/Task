import { create } from 'zustand';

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

interface TaskState {
  tasks: Task[];
  addTask: (task: Task) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design new landing page',
    description: 'Create wireframes and mockups',
    completed: false,
    priority: 'high',
    dueDate: new Date().toISOString(),
    category: 'Design',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Review pull requests',
    completed: true,
    priority: 'medium',
    dueDate: new Date().toISOString(),
    category: 'Development',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Team standup meeting',
    completed: false,
    priority: 'low',
    dueDate: new Date().toISOString(),
    category: 'Meeting',
    createdAt: new Date().toISOString(),
  },
];

export const useTaskStore = create<TaskState>((set) => ({
  tasks: mockTasks,
  addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ),
    })),
  deleteTask: (id) =>
    set((state) => ({ tasks: state.tasks.filter((task) => task.id !== id) })),
  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    })),
}));
