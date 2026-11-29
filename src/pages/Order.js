import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import { useFavorites } from '../context/FavoritesContext';
import { useBooks } from '../hooks/useBooks';
import { createOrder } from '../services/ordersApi';

export default function Order() {
  const { books, loading } = useBooks();
  const favorites = useFavorites();

  const [form, setForm] = useState({ name: '', email: '', agree: false });
  const [touched, setTouched] = useState({});
  const [checkedIds, setCheckedIds] = useState([]);
  const [result, setResult] = useState(null);

  const availableBooks = useMemo(() => {
    const ids = new Set(favorites.ids);
    return books.filter((book) => book.id !== undefined && ids.has(book.id));
  }, [books, favorites.ids]);

  useEffect(() => {
    setCheckedIds(availableBooks.map((book) => book.id));
  }, [availableBooks]);

  const errors = {
    name: form.name.trim().length < 2 ? 'Введіть ім’я (щонайменше 2 символи).' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? 'Введіть коректну email-адресу.' : '',
    agree: form.agree ? '' : 'Потрібно погодитися з правилами.',
  };
  const invalid = (field) => Boolean(touched[field] && errors[field]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleBlur = (event) => {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
  };

  const toggleBook = (id) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true, agree: true });

    if (errors.name || errors.email || errors.agree) {
      return;
    }

    const chosen = availableBooks.filter((book) => checkedIds.includes(book.id));

    if (chosen.length === 0) {
      setResult({ type: 'warning', text: 'Оберіть хоча б одну книгу для замовлення.' });
      return;
    }

    try {
      // Зберігаємо заявку — адміністратор побачить її у своїй панелі.
      const saved = await createOrder({
        name: form.name.trim(),
        email: form.email.trim(),
        books: chosen.map(({ id, title, author }) => ({ id, title, author })),
      });

      const names = chosen.map((book) => book.title).join(', ');
      setResult({
        type: 'success',
        text: `Заявку №${saved.id} прийнято! Книги: ${names}. Ми зв’яжемося з вами найближчим часом.`,
      });
      setForm({ name: '', email: '', agree: false });
      setTouched({});
    } catch {
      setResult({ type: 'warning', text: 'Не вдалося зберегти заявку. Спробуйте ще раз.' });
    }
  };

  return (
    <>
      <h1 className="h2 mb-4">Замовлення книги</h1>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg-8">
          <form className="bg-body p-3 p-md-4 rounded-3 border" onSubmit={handleSubmit} noValidate>
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold" htmlFor="name">
                  Ім’я *
                </label>
                <input
                  id="name"
                  name="name"
                  className={`form-control${invalid('name') ? ' is-invalid' : ''}`}
                  value={form.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Введіть ім’я"
                  autoComplete="name"
                />
                {invalid('name') && <div className="invalid-feedback">{errors.name}</div>}
              </div>
              <div className="col-12 col-md-6">
                <label className="form-label fw-semibold" htmlFor="email">
                  Email *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-control${invalid('email') ? ' is-invalid' : ''}`}
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Введіть email"
                  autoComplete="email"
                />
                {invalid('email') && <div className="invalid-feedback">{errors.email}</div>}
              </div>
            </div>

            <div className="mt-4">
              <label className="form-label fw-semibold">Книги з вашого вибору</label>
              <div className="bg-body-tertiary p-3 rounded-3 border">
                {loading ? (
                  <p className="small text-body-secondary mb-0">Завантажуємо обрані книги…</p>
                ) : availableBooks.length === 0 ? (
                  <p className="small text-body-secondary mb-0">
                    Спочатку оберіть книги в каталозі — вони з’являться тут автоматично.{' '}
                    <Link to="/books">Перейти до каталогу</Link>
                  </p>
                ) : (
                  availableBooks.map((book, index) => (
                    <div className="form-check mb-2" key={book.id}>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        id={`order-book-${index}`}
                        checked={checkedIds.includes(book.id)}
                        onChange={() => toggleBook(book.id)}
                      />
                      <label className="form-check-label small" htmlFor={`order-book-${index}`}>
                        {book.title} — {book.author}
                      </label>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="form-check mt-4 mb-4">
              <input
                id="agree"
                name="agree"
                className={`form-check-input${invalid('agree') ? ' is-invalid' : ''}`}
                type="checkbox"
                checked={form.agree}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <label className="form-check-label" htmlFor="agree">
                Погоджуюся з правилами бібліотеки
              </label>
              {invalid('agree') && <div className="invalid-feedback">{errors.agree}</div>}
            </div>

            <button type="submit" className="btn btn-success btn-lg px-4">
              <i className="bi bi-send me-1" aria-hidden="true"></i>Надіслати заявку
            </button>

            {result && (
              <div
                className={`alert mt-3 mb-0 alert-${result.type}`}
                role="status"
                aria-live="polite"
              >
                {result.text}
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
