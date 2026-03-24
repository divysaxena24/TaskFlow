import { useState, useRef, useEffect, useMemo } from 'react';
import type { Task, Status, Priority } from '../../../types';
import { Badge } from '../../ui/Badge';
import { Avatar } from '../../ui/Avatar';
import { useTaskStore } from '../../../store/useTaskStore';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { cn } from '../../../utils/cn';

interface VirtualTableProps {
  tasks: Task[];
}

type SortField = 'title' | 'priority' | 'dueDate';
type SortDir = 'asc' | 'desc';

const ROW_HEIGHT = 64;
const BUFFER = 5;

export const VirtualTable = ({ tasks }: VirtualTableProps) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  
  const updateTaskStatus = useTaskStore((state) => state.updateTaskStatus);

  // Sorting Logic
  const sortedTasks = useMemo(() => {
    const priorityOrder: Record<Priority, number> = { 'Critical': 0, 'High': 1, 'Medium': 2, 'Low': 3 };
    
    return [...tasks].sort((a, b) => {
      let comparison = 0;
      if (sortField === 'title') comparison = a.title.localeCompare(b.title);
      if (sortField === 'priority') comparison = priorityOrder[a.priority] - priorityOrder[b.priority];
      if (sortField === 'dueDate') comparison = new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      
      return sortDir === 'asc' ? comparison : -comparison;
    });
  }, [tasks, sortField, sortDir]);

  // Virtualization Logic
  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.clientHeight);
      setScrollTop(containerRef.current.scrollTop);
    }
    
    const obs = new ResizeObserver((entries) => {
      if (entries[0]) setContainerHeight(entries[0].contentRect.height);
    });
    if (containerRef.current) obs.observe(containerRef.current);
    return () => obs.disconnect();
  }, []);

  const totalHeight = sortedTasks.length * ROW_HEIGHT;
  const startIndex = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
  const endIndex = Math.min(sortedTasks.length - 1, Math.floor((scrollTop + containerHeight) / ROW_HEIGHT) + BUFFER);
  
  const visibleTasks = sortedTasks.slice(startIndex, endIndex + 1);
  const offsetY = startIndex * ROW_HEIGHT;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const statusOptions: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];

  return (
    <div className="h-full bg-white/[0.01] flex flex-col">
      <div 
        ref={containerRef}
        onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
        className="flex-1 overflow-auto relative"
      >
        <div className="min-w-[800px] flex flex-col relative">
          {/* Table Header */}
          <div className="flex items-center px-6 py-3 border-b border-white/5 bg-background sticky top-0 z-20">
            <button 
              onClick={() => handleSort('title')} 
              className="flex-1 min-w-[200px] flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              Title
              {sortField === 'title' && (sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
            </button>
            <div className="w-32 text-xs font-bold uppercase tracking-widest text-white/40">Status</div>
            <button 
              onClick={() => handleSort('priority')}
              className="w-32 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              Priority
              {sortField === 'priority' && (sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
            </button>
            <div className="w-40 text-xs font-bold uppercase tracking-widest text-white/40">Assignee</div>
            <button 
              onClick={() => handleSort('dueDate')}
              className="w-40 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors"
            >
              Due Date
              {sortField === 'dueDate' && (sortDir === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)}
            </button>
          </div>

          {/* List Content */}
          <div 
            className="relative" 
            style={{ height: totalHeight }}
          >
            <div 
              className="absolute top-0 left-0 w-full"
              style={{ transform: `translateY(${offsetY}px)` }}
            >
              {visibleTasks.map((task) => (
                <div 
                  key={task.id} 
                  className="flex items-center h-[64px] px-6 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
                >
                  <div className="flex-1 min-w-[200px] pr-4">
                    <p className="text-sm font-semibold text-white truncate">{task.title}</p>
                  </div>
                  
                  <div className="w-32">
                    <select 
                      value={task.status}
                      onChange={(e) => updateTaskStatus(task.id, e.target.value as Status)}
                      className="bg-white/5 border border-white/5 rounded-md px-2 py-1 text-xs font-semibold text-white/60 focus:outline-none focus:ring-1 focus:ring-white/20 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      {statusOptions.map(s => <option key={s} value={s} className="bg-zinc-900">{s}</option>)}
                    </select>
                  </div>

                  <div className="w-32">
                    <Badge variant={task.priority === 'Critical' ? 'error' : task.priority === 'High' ? 'warning' : 'info'}>
                      {task.priority}
                    </Badge>
                  </div>

                  <div className="w-40 flex items-center gap-2">
                    <Avatar initials={task.assignee.initials} color={task.assignee.color} size="sm" />
                    <span className="text-xs font-medium text-white/60 truncate">{task.assignee.name}</span>
                  </div>

                  <div className="w-40">
                    <span className={cn(
                      "text-xs font-bold transition-colors",
                      new Date(task.dueDate).getTime() < new Date().setHours(0,0,0,0) && task.status !== 'Done' ? "text-rose-400" : "text-white/40"
                    )}>
                      {(() => {
                        const today = new Date().toISOString().split('T')[0];
                        if (task.dueDate === today) return 'Due Today';
                        const diff = Math.floor((new Date().getTime() - new Date(task.dueDate).getTime()) / (1000 * 3600 * 24));
                        const isOverdue = new Date(task.dueDate).getTime() < new Date().setHours(0,0,0,0) && task.status !== 'Done';
                        if (isOverdue && diff > 7) return `${diff} days overdue`;
                        return task.dueDate;
                      })()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
