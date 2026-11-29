import { useEffect, useState } from 'react';

import { loadBookOfDay } from '../services/bookOfDayApi';

export default function BookOfDay() {
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    setError('');
    setBook(null);

    const value = await loadBookOfDay();
    setBook(value);
    if (value.isFallback) {
      setError('Не вдалося отримати книгу дня. Показано резервну рекомендацію бібліотеки.');
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-body p-3 p-md-4 rounded-3 border">
      <h2 className="h5 mb-3">
        <i className="bi bi-stars me-2 text-warning" aria-hidden="true"></i>Книга дня
      </h2>

      <div
        id="book-of-the-day"
        className={`alert mb-0 ${book ? 'alert-success' : 'alert-light'}`}
        role="status"
        aria-live="polite"
      >
        {loading ? (
          <div className="d-flex align-items-center gap-2">
            <div className="spinner-border spinner-border-sm text-primary" role="status" aria-hidden="true"></div>
            <span>Завантажуємо книгу дня…</span>
          </div>
        ) : (
          <>
            <div className="d-flex flex-wrap align-items-center gap-2">
              <i className="bi bi-stars text-warning fs-4" aria-hidden="true"></i>
              <div>
                <strong>{book?.title}</strong>
                <span className="text-body-secondary small ms-2">
                  {book?.author} {book?.year ? `(${book.year})` : ''}
                </span>
              </div>
            </div>
            <div className="small text-body-secondary mt-1">
              {error || 'Книга дня з відкритого каталогу Open Library'}
            </div>
            {error && (
              <button type="button" className="btn btn-sm btn-outline-primary mt-2" onClick={load}>
                Спробувати ще раз
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
