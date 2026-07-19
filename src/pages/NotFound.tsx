import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 p-6 text-center select-none">
      <div className="w-20 h-20 rounded-2xl bg-danger/10 text-danger flex items-center justify-center mb-6 border border-danger/20 font-black text-2xl animate-pulse">
        404
      </div>
      
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white mb-2">Page Not Found</h1>
      <p className="text-sm text-slate-500 max-w-sm mb-6 leading-relaxed">
        The link you followed might be broken, or the page may have been removed. Let's get you back on track!
      </p>

      <div className="flex gap-3">
        <Link to="/dashboard">
          <Button variant="primary" className="font-semibold text-sm">
            Go to Dashboard
          </Button>
        </Link>
        <Link to="/">
          <Button variant="outline" className="font-semibold text-sm">
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};
