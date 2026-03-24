import { useEffect, useState } from 'react';
import { Avatar } from '../ui/Avatar';

const COLLABORATORS = [
  { id: 'c1', name: 'James', initials: 'JW', color: 'bg-emerald-500' },
  { id: 'c2', name: 'Emma', initials: 'ET', color: 'bg-indigo-500' },
  { id: 'c3', name: 'David', initials: 'DK', color: 'bg-rose-500' },
];

export const CollaborationBar = () => {
  const [activeCount, setActiveCount] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveCount(prev => Math.max(1, Math.min(6, prev + (Math.random() > 0.5 ? 1 : -1))));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-4 px-6 py-3 border-b border-white/5">
      <div className="flex -space-x-2">
        {COLLABORATORS.slice(0, activeCount).map(c => (
          <Avatar key={c.id} initials={c.initials} color={c.color} size="sm" />
        ))}
        {activeCount > 3 && (
          <div className="w-6 h-6 rounded-full bg-white/10 border-2 border-background flex items-center justify-center text-[10px] text-white/50 font-bold">
            +{activeCount - 3}
          </div>
        )}
      </div>
      <span className="text-xs text-white/40 font-medium">
        {activeCount} people are viewing this board
      </span>
    </div>
  );
};
