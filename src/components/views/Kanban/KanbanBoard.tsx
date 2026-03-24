import { useTaskStore, selectFilteredTasks } from '../../../store/useTaskStore';
import { useShallow } from 'zustand/shallow';
import type { Status } from '../../../types';
import { KanbanColumn } from './KanbanColumn';
import { KanbanCard } from './KanbanCard';
import { usePointerDnD } from '../../../hooks/usePointerDnD';

export const KanbanBoard = () => {
  const filteredTasks = useTaskStore(useShallow(selectFilteredTasks));
  const { draggedId, dropTarget, onPointerDown, onPointerMove, onPointerUp } = usePointerDnD();
  const statuses: Status[] = ['To Do', 'In Progress', 'In Review', 'Done'];

  return (
    <div 
      className="h-full w-full overflow-x-auto overflow-y-hidden bg-white/[0.02] touch-pan-x"
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerLeave={onPointerUp}
    >
      <div className="flex gap-4 sm:gap-6 h-full p-4 sm:p-6 min-w-max">
        {statuses.map((status) => (
          <KanbanColumn 
            key={status} 
            status={status} 
            isDropTarget={dropTarget === status}
            tasks={filteredTasks.filter((t) => t.status === status)} 
          >
            {filteredTasks
              .filter((t) => t.status === status)
              .map((task) => (
                <KanbanCard 
                  key={task.id} 
                  task={task} 
                  isDragging={draggedId === task.id}
                  onPointerDown={(e) => onPointerDown(e, task.id)}
                />
              ))}
          </KanbanColumn>
        ))}
      </div>
    </div>
  );
};
