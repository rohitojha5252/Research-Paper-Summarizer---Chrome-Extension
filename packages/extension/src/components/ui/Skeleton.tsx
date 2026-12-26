import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'text',
  lines = 1,
}) => {
  if (variant === 'circular') {
    return (
      <div className={`rounded-full shimmer ${className}`} />
    );
  }

  if (variant === 'rectangular') {
    return (
      <div className={`rounded-xl shimmer ${className}`} />
    );
  }

  // Text variant — renders multiple lines
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 rounded-full shimmer ${
            i === lines - 1 ? 'w-3/4' : 'w-full'
          }`}
        />
      ))}
    </div>
  );
};

/** Pre-built skeleton for a summary card */
export const SummarySkeleton: React.FC = () => (
  <div className="space-y-4 p-4 animate-pulse">
    <div className="space-y-2">
      <Skeleton variant="rectangular" className="h-5 w-24" />
      <Skeleton lines={3} />
    </div>
    <div className="space-y-2">
      <Skeleton variant="rectangular" className="h-5 w-32" />
      <Skeleton lines={2} />
    </div>
    <div className="space-y-2">
      <Skeleton variant="rectangular" className="h-5 w-28" />
      <Skeleton lines={4} />
    </div>
  </div>
);

/** Pre-built skeleton for a chat message */
export const ChatSkeleton: React.FC = () => (
  <div className="flex gap-3 p-3 animate-pulse">
    <Skeleton variant="circular" className="h-8 w-8 flex-shrink-0" />
    <div className="flex-1 space-y-2">
      <Skeleton variant="rectangular" className="h-4 w-20" />
      <Skeleton lines={2} />
    </div>
  </div>
);
