import React from 'react';

interface ProgressProps {
  value: number; // 0 to 100
  className?: string;
  color?: string;
}

export const Progress: React.FC<ProgressProps> = ({ value, className = '', color = 'bg-primary' }) => {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full h-2 bg-slate-100 rounded-full overflow-hidden ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-500 ease-out ${color}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
};

interface CircularProgressProps {
  value: number; // 0 to 100
  size?: number; // size in pixels
  strokeWidth?: number;
  showText?: boolean;
  colorClass?: string;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  size = 120,
  strokeWidth = 10,
  showText = true,
  colorClass = 'text-primary'
}) => {
  const pct = Math.min(100, Math.max(0, value));
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (pct / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background track circle */}
        <circle
          className="text-slate-100"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Active progress circle */}
        <circle
          className={`${colorClass} transition-all duration-500 ease-out`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      {showText && (
        <div className="absolute flex flex-col items-center justify-center">
          <span className="text-xl font-bold text-slate-800 leading-none">{Math.round(pct)}%</span>
          <span className="text-[10px] font-semibold text-slate-400 mt-0.5 uppercase tracking-wider">Adherence</span>
        </div>
      )}
    </div>
  );
};
