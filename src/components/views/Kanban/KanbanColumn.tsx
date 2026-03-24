import type { Status, Task } from '../../../types';
import { cn } from '../../../utils/cn';

interface KanbanColumnProps {
  status: Status;
  tasks: Task[];
  isDropTarget?: boolean;
  children?: React.ReactNode;
}

export const KanbanColumn = ({ status, tasks, isDropTarget, children }: KanbanColumnProps) => {
  return (
    <div 
      data-status={status}
      className={cn(
        "flex flex-col w-[320px] min-w-[320px] h-full rounded-2xl transition-colors duration-300",
        isDropTarget ? "bg-white/[0.04] ring-2 ring-white/10" : "bg-transparent"
      )}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between px-4 py-3 sticky top-0 bg-background/80 backdrop-blur-sm z-10 rounded-t-2xl">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold uppercase tracking-widest text-white/50">{status}</h2>
          <span className="px-1.5 py-0.5 rounded-full bg-white/5 text-[10px] font-bold text-white/30 border border-white/5">
            {tasks.length}
          </span>
        </div>
        <button className="text-white/20 hover:text-white transition-colors">
          <span className="text-lg font-bold">+</span>
        </button>
      </div>

      {/* Cards Container */}
      <div className={cn(
        "flex-1 overflow-y-auto px-2 space-y-3 pb-4 transition-all duration-300",
        tasks.length === 0 && "flex items-center justify-center italic text-white/10 text-xs"
      )}>
        {children}
        {tasks.length === 0 && (
          <div className="w-full h-32 border-2 border-dashed border-white/5 rounded-xl flex items-center justify-center text-center px-6">
            <span className="text-[11px] font-medium leading-relaxed">No tasks in {status}</span>
          </div>
        )}
      </div>
    </div>
  );
};
