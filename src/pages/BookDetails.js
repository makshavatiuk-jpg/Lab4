import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import { DEFAULT_COVER } from '../constants';
import { useFavorites } from '../context/FavoritesContext';
import { deleteBook, getBook } from '../services/booksApi';

export default function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const favorites = useFavorites();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    const load = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await getBook(id);
        if (active) {
          setBook(data);
        }
      } catch {
        if (active) {
          setError('Книгу не знайдено.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [id]);

  const handleDelete = async () => {
    if (!book?.id || !window.confirm(`Видалити книгу «${book.title}»?`)) {
      return;
    }

    try {
      await deleteBook(book.id);
      favorites.remove(book.id);
      navigate('/books');
    } catch {
      setError('Не вдалося видалити книгу.');
    }
  };

  if (loading) {
    return <div className="alert alert-light border" role="status">Завантажуємо книгу…</div>;
  }

  if (error) {
    return (
      <div className="alert alert-warning" role="alert">
        {error}
        <Link to="/books" className="btn btn-sm btn-outline-primary ms-2">
          До каталогу
        </Link>
      </div>
    );
  }

  return (
    <>
      <nav className="mb-3" aria-label="Навігаційний шлях">
        <Link to="/books" className="text-decoration-none">
          <i className="bi bi-arrow-left me-1" aria-hidden="true"></i>Каталог
        </Link>
        <span className="text-body-secondary mx-2">/</span>
        <span>{book.title}</span>
      </nav>

      <div className="row g-4">
        <div className="col-12 col-md-4">
          <img
            src={book.cover || DEFAULT_COVER}
            className="img-fluid rounded-4 shadow"
            alt={`Обкладинка книги ${book.title}`}
          />
        </div>
        <div className="col-12 col-md-8">
          <span className="badge bg-secondary-subtle text-secondary-emphasis mb-2">{book.category}</span>
          <h1 className="h2">{book.title}</h1>
          <p className="lead">{book.author}</p>
          <p className="text-body-secondary">{book.description}</p>

          <dl className="row small">
            <dt className="col-sm-3">Рік видання</dt>
            <dd className="col-sm-9">{book.year}</dd>
            <dt className="col-sm-3">Наявність</dt>
            <dd className="col-sm-9">{book.stock} прим.</dd>
          </dl>

          <div className="d-flex flex-wrap gap-2 mt-4">
            <button
              type="button"
              className={`btn ${favorites.isSelected(book.id) ? 'btn-outline-primary' : 'btn-primary'}`}
              onClick={() => favorites.toggle(book.id)}
            >
              <i
                className={`bi bi-heart${favorites.isSelected(book.id) ? '-fill' : ''} me-1`}
                aria-hidden="true"
              ></i>
              {favorites.isSelected(book.id) ? 'Прибрати з обраних' : 'Обрати книгу'}
            </button>
            <Link className="btn btn-outline-secondary" to={`/books/${book.id}/edit`}>
              <i className="bi bi-pencil me-1" aria-hidden="true"></i>Редагувати
            </Link>
            <Link className="btn btn-success" to="/order">
              <i className="bi bi-send me-1" aria-hidden="true"></i>Замовити
            </Link>
            <button type="button" className="btn btn-outline-danger" onClick={handleDelete}>
              <i className="bi bi-trash me-1" aria-hidden="true"></i>Видалити
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
