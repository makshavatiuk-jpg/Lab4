import { createContext, useContext, useMemo, useState } from 'react';

import { ADMIN_CREDENTIALS } from '../constants';

const STORAGE_KEY = 'slovo-admin';
const AdminContext = createContext(null);

function restore() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Context API для режиму адміністратора.
 * Демо-вхід зберігається тільки в sessionStorage (до закриття вкладки).
 */
export function AdminProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(restore);

  const value = useMemo(
    () => ({
      isAdmin,
      login: (username, password) => {
        const valid =
          username.trim() === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password;

        if (valid) {
          setIsAdmin(true);
          try {
            sessionStorage.setItem(STORAGE_KEY, 'true');
          } catch {
            // Сесія залишається в пам'яті, якщо сховище недоступне.
          }
        }

        return valid;
      },
      logout: () => {
        setIsAdmin(false);
        try {
          sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // Ігноруємо помилки сховища.
        }
      },
    }),
    [isAdmin],
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const context = useContext(AdminContext);

  if (!context) {
    throw new Error('useAdmin має використовуватися всередині AdminProvider');
  }

  return context;
}
