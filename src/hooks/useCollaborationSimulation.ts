import { useEffect } from 'react';
import { useTaskStore } from '../store/useTaskStore';

const MOCK_USERS = [
  { id: 'u1', name: 'James', color: 'bg-emerald-500', initials: 'JW' },
  { id: 'u2', name: 'Emma', color: 'bg-indigo-500', initials: 'ET' },
  { id: 'u3', name: 'David', color: 'bg-rose-500', initials: 'DK' },
];

export const useCollaborationSimulation = () => {
  const { tasks, updateCollaborators } = useTaskStore();

  useEffect(() => {
    if (tasks.length === 0) return;

    const interval = setInterval(() => {
      const newCollabs: { [taskId: string]: string[] } = {};
      
      MOCK_USERS.forEach(user => {
        // 80% chance of being on a task
        if (Math.random() > 0.2) {
          const randomTask = tasks[Math.floor(Math.random() * Math.min(tasks.length, 50))];
          if (!newCollabs[randomTask.id]) newCollabs[randomTask.id] = [];
          newCollabs[randomTask.id].push(user.id);
        }
      });

      updateCollaborators(newCollabs);
    }, 4000);

    return () => clearInterval(interval);
  }, [tasks, updateCollaborators]);
};
