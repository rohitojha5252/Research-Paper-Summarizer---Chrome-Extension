import { useState, useEffect, useCallback } from 'react';

/**
 * Hook for reading/writing Chrome Storage with React state sync.
 * Falls back to localStorage in non-extension contexts.
 */
export function useChromeStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [loading, setLoading] = useState(true);

  // Load initial value
  useEffect(() => {
    const load = async () => {
      try {
        const result = await chrome.storage.local.get(key);
        if (result[key] !== undefined) {
          setValue(result[key] as T);
        }
      } catch {
        // Fallback to localStorage
        const stored = localStorage.getItem(key);
        if (stored) {
          try {
            setValue(JSON.parse(stored) as T);
          } catch {
            // Invalid JSON, use default
          }
        }
      }
      setLoading(false);
    };
    load();
  }, [key]);

  // Listen for storage changes
  useEffect(() => {
    const listener = (
      changes: { [key: string]: chrome.storage.StorageChange },
      areaName: string
    ) => {
      if (areaName === 'local' && changes[key]) {
        setValue(changes[key].newValue as T);
      }
    };

    try {
      chrome.storage.onChanged.addListener(listener);
      return () => chrome.storage.onChanged.removeListener(listener);
    } catch {
      // Not in extension context
      return undefined;
    }
  }, [key]);

  const setStoredValue = useCallback(
    async (newValue: T | ((prev: T) => T)) => {
      const resolvedValue =
        typeof newValue === 'function'
          ? (newValue as (prev: T) => T)(value)
          : newValue;

      setValue(resolvedValue);

      try {
        await chrome.storage.local.set({ [key]: resolvedValue });
      } catch {
        localStorage.setItem(key, JSON.stringify(resolvedValue));
      }
    },
    [key, value]
  );

  return [value, setStoredValue, loading] as const;
}
