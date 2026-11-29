import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'slovo-favorites';
const FavoritesContext = createContext(null);

function restore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useState(restore);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch {
      // Ігноруємо помилки приватного режиму браузера.
    }
  }, [ids]);

  const value = useMemo(
    () => ({
      ids,
      count: ids.length,
      isSelected: (id) => id !== undefined && id !== null && ids.includes(id),
      toggle: (id) =>
        setIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id])),
      remove: (id) => setIds((prev) => prev.filter((item) => item !== id)),
      clear: () => setIds([]),
    }),
    [ids],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites має використовуватися всередині FavoritesProvider');
  }

  return context;
}
