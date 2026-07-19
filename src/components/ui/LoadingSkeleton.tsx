import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rect' | 'circle';
}

export const LoadingSkeleton: React.FC<SkeletonProps> = ({ className = '', variant = 'rect' }) => {
  const shapes = {
    text: 'h-4 w-full rounded',
    rect: 'h-24 w-full rounded-xl',
    circle: 'h-12 w-12 rounded-full'
  };

  return (
    <div className={`animate-pulse bg-slate-200 ${shapes[variant]} ${className}`} />
  );
};
