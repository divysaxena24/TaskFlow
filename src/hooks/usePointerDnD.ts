import { useState, useRef } from 'react';
import { useTaskStore } from '../store/useTaskStore';
import type { Status } from '../types';

export const usePointerDnD = () => {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<Status | null>(null);
  const updateTaskStatus = useTaskStore(state => state.updateTaskStatus);
  const dragRef = useRef<{ id: string, startX: number, startY: number, element: HTMLElement } | null>(null);

  const onPointerDown = (e: React.PointerEvent, id: string) => {
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      element: el,
    };
    
    setDraggedId(id);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    
    const { element } = dragRef.current;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    
    element.style.transform = `translate(${dx}px, ${dy}px) rotate(2deg) scale(1.05)`;
    element.style.zIndex = '1000';
    element.style.opacity = '0.8';
    element.style.boxShadow = '0 20px 50px rgba(0,0,0,0.5)';
    
    // Find drop target under pointer
    const target = document.elementFromPoint(e.clientX, e.clientY);
    const column = target?.closest('[data-status]');
    if (column) {
      setDropTarget(column.getAttribute('data-status') as Status);
    } else {
      setDropTarget(null);
    }
  };

  const onPointerUp = () => {
    if (!dragRef.current) return;
    
    const { id, element } = dragRef.current;
    
    if (dropTarget) {
      updateTaskStatus(id, dropTarget);
    }
    
    // Reset element
    element.style.transform = '';
    element.style.zIndex = '';
    element.style.opacity = '';
    element.style.boxShadow = '';
    
    dragRef.current = null;
    setDraggedId(null);
    setDropTarget(null);
  };

  return {
    draggedId,
    dropTarget,
    onPointerDown,
    onPointerMove,
    onPointerUp
  };
};
