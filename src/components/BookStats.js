import { useMemo } from 'react';

import { useBooks } from '../hooks/useBooks';

export default function BookStats() {
  const { books, loading, error } = useBooks();

  const totalCopies = useMemo(() => books.reduce((sum, book) => sum + book.stock, 0), [books]);

  const byCategory = useMemo(() => {
    const counts = new Map();

    books.forEach((book) => {
      counts.set(book.category, (counts.get(book.category) ?? 0) + 1);
    });

    return Array.from(counts, ([category, count]) => ({ category, count }));
  }, [books]);

  if (loading) {
    return <div className="alert alert-light border" role="status">Рахуємо книги…</div>;
  }

  if (error) {
    return <div className="alert alert-warning" role="alert">{error}</div>;
  }

  return (
    <div className="row g-3">
      <div className="col-12 col-md-4">
        <div className="card h-100 border-0 shadow-sm text-center p-3">
          <span className="display-6 fw-bold text-primary">{books.length}</span>
          <span className="small text-body-secondary">книг у каталозі</span>
        </div>
      </div>
      <div className="col-12 col-md-4">
        <div className="card h-100 border-0 shadow-sm text-center p-3">
          <span className="display-6 fw-bold text-success">{totalCopies}</span>
          <span className="small text-body-secondary">примірників усього</span>
        </div>
      </div>
      <div className="col-12 col-md-4">
        <div className="card h-100 border-0 shadow-sm p-3">
          {byCategory.map((item) => (
            <div className="d-flex justify-content-between small" key={item.category}>
              <span>{item.category}</span>
              <span className="fw-semibold">{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
