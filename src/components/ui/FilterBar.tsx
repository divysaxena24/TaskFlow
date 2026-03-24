import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTaskStore } from '../../store/useTaskStore';
import type { Status, Priority } from '../../types';
import { Button } from './Button';
import { X, Filter, User as UserIcon, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export const FilterBar = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { filters, setFilters, clearFilters, tasks } = useTaskStore();

  const statuses: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];
  const priorities: Priority[] = ['Low', 'Medium', 'High', 'Critical'];
  const assignees = Array.from(new Set(tasks.map(t => t.assignee.id))).map(id => 
    tasks.find(t => t.assignee.id === id)?.assignee
  ).filter(Boolean);

  // Sync state from URL on mount
  useEffect(() => {
    const status = searchParams.get('status') as Status || undefined;
    const priority = searchParams.get('priority') as Priority || undefined;
    const assignee = searchParams.get('assignee') || undefined;
    const from = searchParams.get('from') || undefined;
    const to = searchParams.get('to') || undefined;

    setFilters({ 
      status, 
      priority, 
      assignee, 
      dueDateRange: { from, to }
    });
  }, []);

  // Sync URL from state when it changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.status) params.set('status', filters.status);
    if (filters.priority) params.set('priority', filters.priority);
    if (filters.assignee) params.set('assignee', filters.assignee);
    if (filters.dueDateRange.from) params.set('from', filters.dueDateRange.from);
    if (filters.dueDateRange.to) params.set('to', filters.dueDateRange.to);
    
    setSearchParams(params);
  }, [filters, setSearchParams]);

  const isActive = filters.status || filters.priority || filters.assignee || filters.dueDateRange.from || filters.dueDateRange.to;

  const selectClasses = "bg-white/5 border border-white/10 rounded-lg sm:rounded-xl px-2 py-1 sm:px-3 sm:py-1.5 text-[10px] sm:text-xs font-semibold text-white/70 focus:outline-none focus:ring-1 focus:ring-white/20 hover:bg-white/10 transition-all cursor-pointer appearance-none text-left shrink-0";

  return (
    <div className="flex items-center gap-3 sm:gap-6 p-2 sm:p-4 glass border-x-0 relative z-30 overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-1.5 sm:gap-2 text-white/40 shrink-0">
        <Filter size={14} className="sm:w-4 sm:h-4" />
        <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest hidden sm:inline">Filters</span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Status Dropdown */}
        <div className="relative group shrink-0">
          <CheckCircle2 size={10} className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-white/40 transition-colors pointer-events-none hidden sm:block" />
          <select 
            value={filters.status || ''} 
            onChange={(e) => setFilters({ status: (e.target.value as Status) || undefined })}
            className={cn(selectClasses, "sm:pl-8 min-w-[80px] sm:min-w-[120px]")}
          >
            <option value="" className="bg-zinc-900">Status</option>
            {statuses.map(s => <option key={s} value={s} className="bg-zinc-900">{s}</option>)}
          </select>
        </div>

        {/* Priority Dropdown */}
        <div className="relative group shrink-0">
          <AlertCircle size={10} className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-white/40 transition-colors pointer-events-none hidden sm:block" />
          <select 
            value={filters.priority || ''} 
            onChange={(e) => setFilters({ priority: (e.target.value as Priority) || undefined })}
            className={cn(selectClasses, "sm:pl-8 min-w-[80px] sm:min-w-[120px]")}
          >
            <option value="" className="bg-zinc-900">Priority</option>
            {priorities.map(p => <option key={p} value={p} className="bg-zinc-900">{p}</option>)}
          </select>
        </div>

        {/* Assignee Dropdown */}
        <div className="relative group shrink-0">
          <UserIcon size={10} className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-white/40 transition-colors pointer-events-none hidden sm:block" />
          <select 
            value={filters.assignee || ''} 
            onChange={(e) => setFilters({ assignee: e.target.value || undefined })}
            className={cn(selectClasses, "sm:pl-8 min-w-[80px] sm:min-w-[120px]")}
          >
            <option value="" className="bg-zinc-900">Assignee</option>
            {assignees.map(a => <option key={a?.id} value={a?.id} className="bg-zinc-900">{a?.name}</option>)}
          </select>
        </div>

        <div className="w-px h-4 sm:h-6 bg-white/10 shrink-0" />

        {/* Date Filter Range */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/5 border border-white/10 rounded-lg sm:rounded-xl px-2 py-1 sm:px-3 sm:py-1.5 focus-within:ring-1 focus-within:ring-white/20 transition-all">
            <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-white/30">From</span>
            <input 
              type="date"
              value={filters.dueDateRange.from || ''}
              onChange={(e) => setFilters({ dueDateRange: { ...filters.dueDateRange, from: e.target.value || undefined } })}
              className="bg-transparent border-none text-[8px] sm:text-[10px] font-bold text-white/70 focus:outline-none cursor-pointer p-0 w-[70px] sm:w-[90px]"
            />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white/5 border border-white/10 rounded-lg sm:rounded-xl px-2 py-1 sm:px-3 sm:py-1.5 focus-within:ring-1 focus-within:ring-white/20 transition-all">
            <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-widest text-white/30">To</span>
            <input 
              type="date"
              value={filters.dueDateRange.to || ''}
              onChange={(e) => setFilters({ dueDateRange: { ...filters.dueDateRange, to: e.target.value || undefined } })}
              className="bg-transparent border-none text-[8px] sm:text-[10px] font-bold text-white/70 focus:outline-none cursor-pointer p-0 w-[70px] sm:w-[90px]"
            />
          </div>
        </div>

        {isActive && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearFilters}
            className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 h-7 sm:h-8 px-2 sm:px-3 rounded-lg sm:rounded-xl shrink-0"
          >
            <X size={12} className="sm:w-3.5 sm:h-3.5 mr-1" />
            <span className="text-[10px] sm:text-xs">Clear</span>
          </Button>
        )}
      </div>
    </div>
  );
};
