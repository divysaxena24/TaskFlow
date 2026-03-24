import { useMemo } from 'react';
import { useTaskStore, selectFilteredTasks } from '../../../store/useTaskStore';
import { useShallow } from 'zustand/shallow';
import type { Task } from '../../../types';
import { cn } from '../../../utils/cn';
import { Avatar } from '../../ui/Avatar';

const DAY_WIDTH = 100;

export const TimelineView = () => {
  const filteredTasks = useTaskStore(useShallow(selectFilteredTasks));
  
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  
  const daysInMonth = useMemo(() => {
    const lastDay = new Date(year, month + 1, 0).getDate();
    return Array.from({ length: lastDay }, (_, i) => i + 1);
  }, [year, month]);

  const today = now.getDate();

  const getTaskStyle = (task: Task) => {
    const taskDueDate = new Date(task.dueDate);
    const taskStartDate = task.startDate ? new Date(task.startDate) : taskDueDate;
    
    // Only show tasks that overlap with current month (simplified for this task)
    if (taskDueDate.getMonth() !== month && taskStartDate.getMonth() !== month) return null;
    
    const start = taskStartDate.getMonth() === month ? taskStartDate.getDate() : 1;
    const end = taskDueDate.getMonth() === month ? taskDueDate.getDate() : daysInMonth.length;
    
    const left = (start - 1) * DAY_WIDTH;
    const width = Math.max(8, (end - start + 1) * DAY_WIDTH - 8); // Padding between bars
    
    return { left, width };
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-rose-500/80 border-rose-500';
      case 'High': return 'bg-amber-500/80 border-amber-500';
      case 'Medium': return 'bg-blue-500/80 border-blue-500';
      default: return 'bg-white/20 border-white/30';
    }
  };

  return (
    <div className="h-full bg-white/[0.01] overflow-auto select-none">
      <div className="min-w-max relative flex flex-col min-h-full">
        {/* Time Axis Header - Sticky */}
        <div className="sticky top-0 z-30 flex border-b border-white/5 bg-background/95 backdrop-blur-sm shadow-xl shadow-black/20">
          {daysInMonth.map((day) => (
            <div 
              key={day} 
              className={cn(
                "w-[100px] flex-shrink-0 flex flex-col items-center py-3 border-r border-white/5",
                day === today && "bg-white/5"
              )}
            >
              <span className="text-[10px] uppercase tracking-tighter text-white/30 font-bold mb-1">
                {new Date(year, month, day).toLocaleDateString('en-US', { weekday: 'short' })}
              </span>
              <span className={cn(
                "text-sm font-bold",
                day === today ? "text-white" : "text-white/40"
              )}>
                {day}
              </span>
            </div>
          ))}
        </div>

        {/* Timeline Grid & Tasks */}
        <div className="flex-1 relative min-h-full py-4">
          {/* Vertical Grid Lines */}
          <div className="absolute inset-0 flex pointer-events-none">
            {daysInMonth.map((day) => (
              <div 
                key={day} 
                className={cn(
                  "w-[100px] h-full border-r border-white/5",
                  day === today && "bg-white/[0.02]"
                )}
              />
            ))}
          </div>

          {/* Today Indicator Line */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.5)] z-10 pointer-events-none"
            style={{ left: (today - 1) * DAY_WIDTH + (DAY_WIDTH / 2) }}
          />

          {/* Task Rows */}
          <div className="flex flex-col relative w-full">
            {filteredTasks.slice(0, 100).map((task) => {
              const style = getTaskStyle(task);
              if (!style) return null;

              return (
                <div key={task.id} className="h-[48px] relative group pr-4 contents-none">
                  <div 
                    className={cn(
                      "absolute top-2 h-8 rounded-lg border flex items-center px-3 cursor-pointer transition-all hover:scale-[1.02] hover:shadow-xl z-0 hover:z-10",
                      getPriorityColor(task.priority)
                    )}
                    style={{ left: style.left + 8, width: style.width }}
                  >
                    <span className="text-[10px] font-bold text-white truncate shadow-sm">
                      {task.title}
                    </span>
                    <div className="ml-auto flex shrink-0 -space-x-1 pl-2">
                       <Avatar initials={task.assignee.initials} color={task.assignee.color} size="sm" className="w-5 h-5 ring-1 ring-black/20" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
