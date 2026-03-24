import { useTaskStore } from './store/useTaskStore';
import { FilterBar } from './components/ui/FilterBar';
import { CollaborationBar } from './components/shared/CollaborationBar';
import { LayoutGrid, List, Calendar } from 'lucide-react';
import { cn } from './utils/cn';
import { KanbanBoard } from './components/views/Kanban/KanbanBoard';
import { ListView } from './components/views/List/ListView';
import { TimelineView } from './components/views/Timeline/TimelineView';
import { useCollaborationSimulation } from './hooks/useCollaborationSimulation';

function App() {
  const { activeView, setView } = useTaskStore();
  useCollaborationSimulation();

  const views = [
    { id: 'kanban', label: 'Kanban', icon: LayoutGrid },
    { id: 'list', label: 'List', icon: List },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
  ] as const;

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between px-4 sm:px-6 py-4 border-b border-white/5 gap-4">
        <div>
          <h1 className="text-xl font-black tracking-tighter text-white bg-gradient-to-br from-white to-white/40 bg-clip-text text-transparent">TaskFlow</h1>
        </div>

        <div className="flex items-center bg-white/5 rounded-xl p-1 w-full sm:w-auto overflow-x-auto">
          {views.map((v) => (
            <button
              key={v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all whitespace-nowrap",
                activeView === v.id 
                  ? "bg-white text-black shadow-lg" 
                  : "text-white/40 hover:text-white"
              )}
            >
              <v.icon size={14} />
              <span className={activeView === v.id ? "block" : "hidden sm:block"}>{v.label}</span>
            </button>
          ))}
        </div>
      </header>

      <CollaborationBar />
      <FilterBar />

      <main className="flex-1 overflow-hidden relative">
        {activeView === 'kanban' && <KanbanBoard />}
        {activeView === 'list' && <ListView />}
        {activeView === 'timeline' && <TimelineView />}
      </main>
    </div>
  );
}

export default App;
