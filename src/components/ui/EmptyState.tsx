import React from 'react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  description,
  action
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white border border-dashed border-slate-200 rounded-xl max-w-md mx-auto my-6">
      {icon ? (
        <div className="p-3 bg-slate-50 text-slate-400 rounded-xl mb-4 shrink-0">
          {icon}
        </div>
      ) : (
        <div className="p-3 bg-slate-50 text-slate-400 rounded-xl mb-4 shrink-0">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      )}
      <h4 className="text-base font-bold text-slate-800 tracking-tight leading-none mb-2 select-none">{title}</h4>
      <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-[280px] mb-4 select-none">{description}</p>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
};
