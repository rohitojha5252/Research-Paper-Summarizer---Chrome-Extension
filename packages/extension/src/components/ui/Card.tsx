import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const paddingClasses: Record<string, string> = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glass = true,
  hover = false,
  padding = 'md',
  onClick,
}) => {
  return (
    <div
      className={`
        ${glass ? 'glass-card' : 'bg-white dark:bg-surface-800 rounded-2xl border border-zinc-200 dark:border-zinc-700/50'}
        ${paddingClasses[padding]}
        ${hover ? 'hover-lift cursor-pointer' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        animate-fade-in
        ${className}
      `}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
};

/** Card header sub-component */
export const CardHeader: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`flex items-center justify-between mb-3 ${className}`}>
    {children}
  </div>
);

/** Card title sub-component */
export const CardTitle: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <h3
    className={`text-sm font-semibold text-zinc-800 dark:text-zinc-100 ${className}`}
  >
    {children}
  </h3>
);

/** Card content sub-component */
export const CardContent: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => (
  <div className={`text-sm text-zinc-600 dark:text-zinc-400 ${className}`}>
    {children}
  </div>
);
