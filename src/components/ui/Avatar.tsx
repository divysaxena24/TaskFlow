import { cn } from '../../utils/cn';

interface AvatarProps {
  initials: string;
  color?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Avatar = ({ initials, color = 'bg-blue-500', className, size = 'md' }: AvatarProps) => {
  const sizeClasses = {
    sm: 'w-6 h-6 text-[10px]',
    md: 'w-8 h-8 text-xs',
    lg: 'w-10 h-10 text-sm',
  };

  return (
    <div className={cn(
      'flex items-center justify-center rounded-full font-semibold text-white ring-2 ring-background',
      sizeClasses[size],
      color,
      className
    )}>
      {initials}
    </div>
  );
};
