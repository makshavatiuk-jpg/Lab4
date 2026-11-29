import { Link } from 'react-router-dom';

import { useAdmin } from '../context/AdminContext';

export default function Footer() {
  const { isAdmin, logout } = useAdmin();

  return (
    <footer className="bg-dark text-white py-4 mt-4">
      <div className="container">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <h2 className="h5">
              <i className="bi bi-book-fill text-warning me-2" aria-hidden="true"></i>
              Бібліотека «Слово»
            </h2>
            <p className="small text-white-50 mb-0">Книги, знання й тиша міста — щодня з 9:00 до 20:00.</p>
          </div>
          <div className="col-12 col-md-4">
            <h2 className="h6 text-uppercase text-white-50">Контакти</h2>
            <ul className="list-unstyled small mb-0">
              <li>
                <i className="bi bi-geo-alt me-2" aria-hidden="true"></i>вул. Книжкова, 12
              </li>
              <li>
                <i className="bi bi-envelope me-2" aria-hidden="true"></i>
                <a href="mailto:slovo@example.ua" className="text-white">
                  slovo@example.ua
                </a>
              </li>
            </ul>
          </div>
          <div className="col-12 col-md-4">
            <h2 className="h6 text-uppercase text-white-50">Розділи</h2>
            <ul className="list-unstyled small mb-0">
              <li>
                <Link to="/books" className="text-white">
                  Каталог книг
                </Link>
              </li>
              <li>
                <Link to="/favorites" className="text-white">
                  Обрані книги
                </Link>
              </li>
              <li>
                <Link to="/order" className="text-white">
                  Замовлення
                </Link>
              </li>
              <li>
                <Link to={isAdmin ? '/admin' : '/admin/login'} className="text-white">
                  Адмін
                </Link>
                {isAdmin && (
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-white-50 p-0 ms-2 align-baseline"
                    onClick={logout}
                  >
                    Вийти
                  </button>
                )}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
