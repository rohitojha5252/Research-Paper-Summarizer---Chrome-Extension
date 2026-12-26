/**
 * Helper library for Chrome Local Storage API with safe fallback to localStorage
 * in non-extension environments (e.g. standard browser preview).
 */

export const chromeStorage = {
  async get<T>(key: string, defaultValue: T): Promise<T> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        const result = await chrome.storage.local.get(key);
        return result[key] !== undefined ? (result[key] as T) : defaultValue;
      }
    } catch (e) {
      console.warn('[Chrome Storage] get error, using localStorage fallback:', e);
    }

    // Fallback to localStorage
    const local = localStorage.getItem(key);
    if (local !== null) {
      try {
        return JSON.parse(local) as T;
      } catch {
        return local as unknown as T;
      }
    }
    return defaultValue;
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        await chrome.storage.local.set({ [key]: value });
        return;
      }
    } catch (e) {
      console.warn('[Chrome Storage] set error, using localStorage fallback:', e);
    }

    // Fallback to localStorage
    localStorage.setItem(key, JSON.stringify(value));
  },

  async remove(key: string): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        await chrome.storage.local.remove(key);
        return;
      }
    } catch (e) {
      console.warn('[Chrome Storage] remove error, using localStorage fallback:', e);
    }

    // Fallback to localStorage
    localStorage.removeItem(key);
  },

  async clear(): Promise<void> {
    try {
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        await chrome.storage.local.clear();
        return;
      }
    } catch (e) {
      console.warn('[Chrome Storage] clear error, using localStorage fallback:', e);
    }

    // Fallback to localStorage
    localStorage.clear();
  },
};