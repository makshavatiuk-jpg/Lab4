import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import BookForm from '../components/BookForm';
import UpdateList from '../components/UpdateList';
import { useBooks } from '../hooks/useBooks';
import { getBook } from '../services/booksApi';

export default function BookFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addBook, editBook } = useBooks();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!id) {
      return undefined;
    }

    let active = true;
    setLoading(true);

    getBook(id)
      .then((data) => {
        if (active) {
          setBook(data);
        }
      })
      .catch(() => {
        if (active) {
          setError('Не вдалося завантажити книгу для редагування.');
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  const handleSubmit = async (payload) => {
    setBusy(true);
    setError('');

    try {
      const saved = id ? await editBook(id, payload) : await addBook(payload);
      navigate(`/books/${saved.id}`);
    } catch {
      setError('Не вдалося зберегти книгу. Спробуйте ще раз.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <nav className="mb-3" aria-label="Навігаційний шлях">
        <Link to="/books" className="text-decoration-none">
          <i className="bi bi-arrow-left me-1" aria-hidden="true"></i>Каталог
        </Link>
      </nav>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="bg-body p-3 p-md-4 rounded-3 border">
            <h1 className="h3 mb-1">{id ? 'Редагувати книгу' : 'Додати книгу'}</h1>
            <p className="small text-body-secondary mb-4">Поля, позначені *, обов’язкові для заповнення.</p>

            {loading ? (
              <div className="alert alert-light border" role="status">Завантажуємо дані книги…</div>
            ) : error && id && !book ? (
              <div className="alert alert-warning" role="alert">{error}</div>
            ) : id ? (
              <BookForm
                initialBook={book}
                onSubmit={handleSubmit}
                submitLabel="Зберегти зміни"
                busy={busy}
                error={error}
              />
            ) : (
              <UpdateList onAddBook={handleSubmit} busy={busy} error={error} />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
