import { useState, useCallback } from 'react';
import type { AsyncState, LoadingState } from '@/types';

/**
 * Generic hook for making async API calls with loading/error states.
 */
export function useApi<T>() {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: 'idle',
    error: null,
  });

  const execute = useCallback(async (apiCall: () => Promise<T>): Promise<T | null> => {
    setState({ data: null, loading: 'loading', error: null });

    try {
      const data = await apiCall();
      setState({ data, loading: 'success', error: null });
      return data;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'An unexpected error occurred';
      setState({ data: null, loading: 'error', error: message });
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ data: null, loading: 'idle', error: null });
  }, []);

  const setLoading = useCallback((loading: LoadingState) => {
    setState((prev) => ({ ...prev, loading }));
  }, []);

  return {
    ...state,
    execute,
    reset,
    setLoading,
    isIdle: state.loading === 'idle',
    isLoading: state.loading === 'loading',
    isSuccess: state.loading === 'success',
    isError: state.loading === 'error',
  };
}
