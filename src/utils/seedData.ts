import type { Task, User, Priority, Status } from '../types';

const USERS: User[] = [
  { id: '1', name: 'Alex Rivera', initials: 'AR', color: 'bg-blue-500' },
  { id: '2', name: 'Sarah Chen', initials: 'SC', color: 'bg-purple-500' },
  { id: '3', name: 'James Wilson', initials: 'JW', color: 'bg-emerald-500' },
  { id: '4', name: 'Maria Garcia', initials: 'MG', color: 'bg-orange-500' },
  { id: '5', name: 'David Kim', initials: 'DK', color: 'bg-rose-500' },
  { id: '6', name: 'Emma Thompson', initials: 'ET', color: 'bg-indigo-500' },
];

const PRIORITIES: Priority[] = ['Low', 'Medium', 'High', 'Critical'];
const STATUSES: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];

const randomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const randomTaskAction = () => randomItem(['Implement', 'Refactor', 'Debug', 'Build', 'Design', 'Test', 'Optimize', 'Document']);
const randomProjectComponent = () => randomItem(['Auth System', 'API Layer', 'Mobile App', 'Dashboard UI', 'Data Pipeline', 'Unit Tests', 'CSS Modules', 'State Store']);

export const generateSeedData = (count: number = 500): Task[] => {
  const tasks: Task[] = [];
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const status = randomItem(STATUSES);
    const priority = randomItem(PRIORITIES);
    const assignee = randomItem(USERS);
    
    // Mix of overdue, today, and future dates
    // -10 to +30 days range
    const dateOffset = Math.floor(Math.random() * 40) - 10; 
    const dueDate = new Date();
    dueDate.setDate(now.getDate() + dateOffset);
    
    // Random start dates (optional)
    let startDate: string | undefined;
    if (Math.random() > 0.2) {
      const start = new Date(dueDate);
      start.setDate(dueDate.getDate() - Math.floor(Math.random() * 10) - 2);
      startDate = start.toISOString().split('T')[0];
    }

    tasks.push({
      id: `task-${i}`,
      title: `${randomTaskAction()} ${randomProjectComponent()}`,
      description: `Task description for highly efficient workflow management...`,
      status,
      priority,
      assignee,
      startDate,
      dueDate: dueDate.toISOString().split('T')[0],
    });
  }
  
  return tasks;
};
