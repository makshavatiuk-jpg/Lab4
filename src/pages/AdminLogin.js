import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { ADMIN_CREDENTIALS } from '../constants';
import { useAdmin } from '../context/AdminContext';

export default function AdminLogin() {
  const { login } = useAdmin();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const from = location.state?.from || '/admin';

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!login(form.username, form.password)) {
      setError('Невірний логін або пароль.');
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="row justify-content-center">
      <div className="col-12 col-md-8 col-lg-5">
        <div className="bg-body p-3 p-md-4 rounded-3 border shadow-sm">
          <h1 className="h3 mb-1">
            <i className="bi bi-shield-lock me-2 text-primary" aria-hidden="true"></i>
            Вхід для адміністратора
          </h1>
          <p className="small text-body-secondary mb-4">Доступ до каталогу та заявок.</p>

          <div className="alert alert-info small" role="note">
            Демо-доступ: логін <strong>{ADMIN_CREDENTIALS.username}</strong>, пароль{' '}
            <strong>{ADMIN_CREDENTIALS.password}</strong>.
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label fw-semibold" htmlFor="admin-username">
                Ім’я користувача
              </label>
              <input
                id="admin-username"
                name="username"
                className="form-control"
                value={form.username}
                onChange={handleChange}
                placeholder="admin"
                autoComplete="username"
              />
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold" htmlFor="admin-password">
                Пароль
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                className="form-control"
                value={form.password}
                onChange={handleChange}
                placeholder="Пароль"
                autoComplete="current-password"
              />
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3">
              <button type="submit" className="btn btn-primary px-4">
                <i className="bi bi-box-arrow-in-right me-1" aria-hidden="true"></i>Увійти
              </button>
              <Link to="/books" className="text-decoration-none small">
                Повернутися до каталогу
              </Link>
            </div>

            {error && (
              <div className="alert alert-warning mt-3 mb-0" role="alert">
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
