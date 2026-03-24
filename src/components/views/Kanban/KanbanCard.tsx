import { Badge } from '../../ui/Badge';
import { Avatar } from '../../ui/Avatar';
import type { Task } from '../../../types';
import { useTaskStore } from '../../../store/useTaskStore';
import { cn } from '../../../utils/cn';
import { Calendar, MessageSquare } from 'lucide-react';

interface KanbanCardProps {
  task: Task;
  isDragging?: boolean;
  onPointerDown?: (e: React.PointerEvent) => void;
}

const MOCK_USERS_MAP: any = {
  u1: { id: 'u1', initials: 'JW', color: 'bg-emerald-500' },
  u2: { id: 'u2', initials: 'ET', color: 'bg-indigo-500' },
  u3: { id: 'u3', initials: 'DK', color: 'bg-rose-500' },
};

const EMPTY_ARRAY: string[] = [];

export const KanbanCard = ({ task, isDragging, onPointerDown }: KanbanCardProps) => {
  const collaborators = useTaskStore(state => state.collaborators[task.id] || EMPTY_ARRAY);
  
  const getPriorityVariant = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'error';
      case 'High': return 'warning';
      case 'Medium': return 'info';
      default: return 'default';
    }
  };

  const isOverdue = new Date(task.dueDate).getTime() < new Date().setHours(0,0,0,0) && task.status !== 'Done';
  
  const dueDateDisplay = () => {
    const today = new Date().toISOString().split('T')[0];
    if (task.dueDate === today) return 'Due Today';
    
    const diff = Math.floor((new Date().getTime() - new Date(task.dueDate).getTime()) / (1000 * 3600 * 24));
    if (isOverdue && diff > 7) return `${diff} days overdue`;
    return task.dueDate;
  };

  return (
    <div
      onPointerDown={onPointerDown}
      className={cn(
        "group relative glass-card p-4 rounded-xl cursor-grab active:cursor-grabbing transform transition-all duration-200 touch-none",
        isDragging && "opacity-0 z-50",
        !isDragging && "hover:-translate-y-1 hover:shadow-2xl",
        "flex flex-col gap-3"
      )}
    >
      {/* Collaboration Indicators */}
      {collaborators.length > 0 && (
        <div className="absolute -top-2 -right-2 flex -space-x-1 animate-in fade-in zoom-in duration-300">
          {collaborators.slice(0, 2).map(userId => (
            <Avatar 
              key={userId} 
              initials={MOCK_USERS_MAP[userId].initials} 
              color={MOCK_USERS_MAP[userId].color} 
              size="sm" 
              className="w-5 h-5 ring-2 ring-background shadow-lg"
            />
          ))}
          {collaborators.length > 2 && (
            <div className="w-5 h-5 rounded-full bg-white/10 border-2 border-background flex items-center justify-center text-[8px] text-white/50 font-bold shadow-lg">
              +{collaborators.length - 2}
            </div>
          )}
        </div>
      )}

      <div className="flex items-start justify-between gap-2">
        <Badge variant={getPriorityVariant(task.priority)}>{task.priority}</Badge>
        <Avatar initials={task.assignee.initials} color={task.assignee.color} size="sm" />
      </div>

      <h3 className="text-sm font-semibold text-white leading-relaxed line-clamp-2">
        {task.title}
      </h3>

      <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
        <div className={cn(
          "flex items-center gap-1.5 text-[10px] font-medium transition-colors",
          isOverdue ? "text-rose-400" : "text-white/30 group-hover:text-white/50"
        )}>
          <Calendar size={12} />
          {dueDateDisplay()}
        </div>
        
        <div className="flex items-center gap-2 text-white/20">
          <MessageSquare size={12} />
          <span className="text-[10px] font-bold">4</span>
        </div>
      </div>
    </div>
  );
};
