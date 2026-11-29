import { Navigate, useLocation } from 'react-router-dom';

import { useAdmin } from '../context/AdminContext';

/**
 * Захищений маршрут: без входу в адмінку перенаправляє на /admin/login.
 */
export default function AdminRoute({ children }) {
  const { isAdmin } = useAdmin();
  const location = useLocation();

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
