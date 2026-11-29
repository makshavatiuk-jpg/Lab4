import { Link } from 'react-router-dom';

import { DEFAULT_COVER } from '../constants';
import { useAdmin } from '../context/AdminContext';

export default function BookCard({ book, isFavorite, onToggleFavorite, onDelete }) {
  const { isAdmin } = useAdmin();

  return (
    <article className="card book-card h-100 shadow-sm border-0">
      <div className="ratio ratio-4x3 bg-body-tertiary">
        <img
          src={book.cover || DEFAULT_COVER}
          className="card-img-top cover-img"
          alt={`Обкладинка книги ${book.title}`}
        />
      </div>
      <div className="card-body p-4">
        <span className="badge bg-secondary-subtle text-secondary-emphasis mb-2">{book.category}</span>
        <h2 className="h5 card-title mb-1">
          <Link to={`/books/${book.id}`} className="text-decoration-none">
            {book.title}
          </Link>
        </h2>
        <p className="card-text text-body-secondary small mb-2">
          {book.author} · {book.year}
        </p>
        <p className="card-text small">{book.description}</p>
      </div>
      <div className="card-footer bg-transparent border-0 px-4 pb-4 pt-0 d-flex flex-wrap align-items-center gap-2">
        <div className="form-check flex-grow-1">
          <input
            id={`pick-${book.id}`}
            className="form-check-input track-checkbox"
            type="checkbox"
            checked={isFavorite}
            onChange={() => onToggleFavorite(book.id)}
          />
          <label className="form-check-label small" htmlFor={`pick-${book.id}`}>
            Обрати книгу
          </label>
        </div>
        {isAdmin && (
          <>
            <Link className="btn btn-sm btn-outline-primary" to={`/books/${book.id}/edit`}>
              Редагувати
            </Link>
            <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => onDelete(book)}>
              Видалити
            </button>
          </>
        )}
      </div>
    </article>
  );
}
