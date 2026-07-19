import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className = '', type = 'text', ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1 w-full">
        {label && (
          <label className="text-xs font-semibold text-slate-700 select-none">
            {label}
          </label>
        )}
        <input
          ref={ref}
          type={type}
          className={`px-3 py-2 text-sm bg-white border rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 ${
            error ? 'border-danger focus:ring-danger/20 focus:border-danger' : 'border-slate-200'
          } ${className}`}
          {...props}
        />
        {error && (
          <span className="text-[11px] font-medium text-danger flex items-center gap-1 mt-0.5">
            <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
            </svg>
            {error}
          </span>
        )}
        {!error && helperText && (
          <span className="text-[10px] text-slate-400 leading-normal">{helperText}</span>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
