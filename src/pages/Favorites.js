import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { useFavorites } from '../context/FavoritesContext';
import { useBooks } from '../hooks/useBooks';

export default function Favorites() {
  const { books, loading } = useBooks();
  const favorites = useFavorites();

  const selected = useMemo(() => {
    const ids = new Set(favorites.ids);
    return books.filter((book) => book.id !== undefined && ids.has(book.id));
  }, [books, favorites.ids]);

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <h1 className="h2 mb-1">Обрані книги</h1>
          <p className="text-body-secondary mb-0">Позначте книгу в каталозі — вона з’явиться тут автоматично.</p>
        </div>
        <Link to="/books" className="btn btn-outline-primary">
          <i className="bi bi-grid me-1" aria-hidden="true"></i>До каталогу
        </Link>
      </div>

      <div className="bg-body p-3 p-md-4 rounded-3 border">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            Обрано книг: <strong className="text-primary">{favorites.count}</strong>
          </div>
          {favorites.count > 0 && (
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={favorites.clear}>
              Очистити вибір
            </button>
          )}
        </div>

        {loading ? (
          <div className="alert alert-light border" role="status">Завантажуємо обрані книги…</div>
        ) : selected.length === 0 ? (
          <p className="text-body-secondary small mb-3">Книг ще не обрано. Позначте потрібну книгу в каталозі.</p>
        ) : (
          <>
            {selected.map((book) => (
              <div className="favorite-row" key={book.id}>
                <i className="bi bi-bookmark-check-fill text-primary" aria-hidden="true"></i>
                <div className="flex-grow-1">
                  <strong>{book.title}</strong>
                  <small className="text-body-secondary d-block">{book.author}</small>
                </div>
                <Link className="btn btn-sm btn-outline-primary" to={`/books/${book.id}`}>
                  Деталі
                </Link>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => favorites.remove(book.id)}
                >
                  Видалити
                </button>
              </div>
            ))}

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3">
              <span className="fw-semibold">Обрано книг: {selected.length}</span>
              <Link to="/order" className="btn btn-success">
                <i className="bi bi-send me-1" aria-hidden="true"></i>Перейти до замовлення
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
