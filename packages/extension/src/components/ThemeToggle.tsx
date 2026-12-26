import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { theme, setTheme } = useTheme();

  const options = [
    { value: 'light' as const, icon: <Sun className="w-3.5 h-3.5" />, label: 'Light' },
    { value: 'dark' as const, icon: <Moon className="w-3.5 h-3.5" />, label: 'Dark' },
    { value: 'system' as const, icon: <Monitor className="w-3.5 h-3.5" />, label: 'System' },
  ];

  return (
    <div
      className={`flex gap-0.5 p-0.5 rounded-lg bg-zinc-100 dark:bg-surface-800 ${className}`}
    >
      {options.map((option) => (
        <button
          key={option.value}
          onClick={() => setTheme(option.value)}
          title={option.label}
          className={`
            p-1.5 rounded-md transition-all duration-200
            ${
              theme === option.value
                ? 'bg-white dark:bg-surface-700 text-brand-500 shadow-sm'
                : 'text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300'
            }
          `}
        >
          {option.icon}
        </button>
      ))}
    </div>
  );
};
