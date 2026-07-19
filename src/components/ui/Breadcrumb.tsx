import React from 'react';
import { Link } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 select-none overflow-x-auto whitespace-nowrap pb-1">
      <Link to="/dashboard" className="hover:text-primary transition-colors flex items-center gap-1 leading-none shrink-0">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>MediMinder</span>
      </Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <span className="text-slate-300">/</span>
          {item.path ? (
            <Link to={item.path} className="hover:text-primary transition-colors shrink-0">
              {item.label}
            </Link>
          ) : (
            <span className="text-slate-800 font-bold shrink-0">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
