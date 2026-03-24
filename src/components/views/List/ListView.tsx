import { useTaskStore, selectFilteredTasks } from '../../../store/useTaskStore';
import { useShallow } from 'zustand/shallow';
import { VirtualTable } from './VirtualTable';
import { SearchX } from 'lucide-react';
import { Button } from '../../ui/Button';

export const ListView = () => {
  const filteredTasks = useTaskStore(useShallow(selectFilteredTasks));
  const clearFilters = useTaskStore(state => state.clearFilters);

  if (filteredTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white/[0.01]">
        <div className="p-4 rounded-full bg-white/5 mb-4">
          <SearchX size={32} className="text-white/20" />
        </div>
        <h3 className="text-lg font-bold text-white mb-1">No tasks found</h3>
        <p className="text-sm text-white/40 mb-6">Try adjusting your filters to find what you're looking for.</p>
        <Button variant="secondary" onClick={clearFilters}>Clear Filters</Button>
      </div>
    );
  }

  return (
    <div className="h-full w-full">
      <VirtualTable tasks={filteredTasks} />
    </div>
  );
};
