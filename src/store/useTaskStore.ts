import { create } from 'zustand';
import type { Task, Status, FilterState, ViewType } from '../types';
import { generateSeedData } from '../utils/seedData';

interface TaskStore {
  tasks: Task[];
  filters: FilterState;
  activeView: ViewType;
  collaborators: { [taskId: string]: string[] }; // Map of taskId to user names/IDs

  // Actions
  setTasks: (tasks: Task[]) => void;
  updateTaskStatus: (taskId: string, status: Status) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  clearFilters: () => void;
  setView: (view: ViewType) => void;
  updateCollaborators: (collabs: { [taskId: string]: string[] }) => void;
}

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: generateSeedData(100),
  filters: {
    status: undefined,
    priority: undefined,
    assignee: undefined,
    dueDateRange: {},
  },
  activeView: 'kanban',
  collaborators: {},

  setTasks: (tasks) => set({ tasks }),
  
  updateTaskStatus: (taskId, status) => set((state) => ({
    tasks: state.tasks.map((t) => t.id === taskId ? { ...t, status } : t)
  })),

  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),

  clearFilters: () => set({
    filters: {
      status: undefined,
      priority: undefined,
      assignee: undefined,
      dueDateRange: {},
    }
  }),

  setView: (activeView) => set({ activeView }),

  updateCollaborators: (collaborators) => set({ collaborators }),
}));

// Memoized Selector to satisfy React 19's getSnapshot caching requirements
let lastTasks: Task[] = [];
let lastFilters: FilterState | null = null;
let lastResult: Task[] = [];

export const selectFilteredTasks = (state: TaskStore) => {
  const { tasks, filters } = state;
  
  // Return cached result if inputs haven't changed (deep check for range)
  const filtersChanged = JSON.stringify(filters) !== JSON.stringify(lastFilters);
  if (tasks === lastTasks && !filtersChanged) {
    return lastResult;
  }
  
  const result = tasks.filter((task) => {
    if (filters.status && task.status !== filters.status) return false;
    if (filters.priority && task.priority !== filters.priority) return false;
    if (filters.assignee && task.assignee.id !== filters.assignee) return false;
    
    if (filters.dueDateRange.from && task.dueDate < filters.dueDateRange.from) return false;
    if (filters.dueDateRange.to && task.dueDate > filters.dueDateRange.to) return false;
    
    return true;
  });
  
  lastTasks = tasks;
  lastFilters = JSON.parse(JSON.stringify(filters));
  lastResult = result;
  
  return result;
};
