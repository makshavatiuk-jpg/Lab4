import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { useFavorites } from '../context/FavoritesContext';

const links = [
  { to: '/', label: 'Головна', end: true },
  { to: '/day', label: 'Книга дня' },
  { to: '/books', label: 'Каталог' },
  { to: '/favorites', label: 'Обрані книги' },
  { to: '/faq', label: 'Питання' },
  { to: '/order', label: 'Замовити' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const favorites = useFavorites();
  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <nav
        className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top"
        aria-label="Головна навігація"
      >
        <div className="container">
          <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={closeMenu}>
            <i className="bi bi-book-fill fs-3 text-warning" aria-hidden="true"></i>
            <span>Бібліотека «Слово»</span>
          </NavLink>

          <button
            className="navbar-toggler"
            type="button"
            aria-label="Відкрити меню"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`navbar-collapse ${menuOpen ? 'show' : 'collapse'}`}>
            <ul className="navbar-nav ms-auto flex-wrap gap-lg-3">
              {links.map(({ to, label, end }) => (
                <li className="nav-item" key={to}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={closeMenu}
                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                  >
                    {label}
                    {to === '/favorites' && favorites.count > 0 && (
                      <span className="badge bg-warning text-dark badge-count ms-1">
                        {favorites.count}
                      </span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
