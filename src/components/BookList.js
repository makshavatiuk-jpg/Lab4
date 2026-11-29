import { Link } from 'react-router-dom';

import BookCard from './BookCard';

/**
 * Аналог компоненти TodoList з лабораторної роботи №4,
 * адаптований під сутність «книга».
 */
export default function BookList({ books = [], favorites, onDelete }) {
  return (
    <div className="row g-4">
      {books.map((book) => (
        <div className="col-12 col-md-6 col-xl-4" key={book.id ?? book.title}>
          <BookCard
            book={book}
            isFavorite={favorites.isSelected(book.id)}
            onToggleFavorite={favorites.toggle}
            onDelete={onDelete}
          />
        </div>
      ))}
      {books.length === 0 && (
        <div className="col-12">
          <div className="alert alert-light border mb-0">За цим фільтром книг не знайдено.</div>
        </div>
      )}
    </div>
  );
}

export function BooksEmptyState() {
  return (
    <div className="alert alert-light border mb-0">
      Книг поки немає. <Link to="/books/new">Додайте першу книгу</Link>.
    </div>
  );
}
