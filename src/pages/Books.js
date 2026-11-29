import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import BookList from '../components/BookList';
import { useAdmin } from '../context/AdminContext';
import { useFavorites } from '../context/FavoritesContext';
import { useBooks } from '../hooks/useBooks';

const PAGE_SIZE = 6;

export default function Books() {
  const { books, loading, error, load, removeBook, setBooks } = useBooks();
  const favorites = useFavorites();
  const { isAdmin } = useAdmin();

  const [category, setCategory] = useState('');
  const [query, setQuery] = useState('');
  const [pageNumber, setPageNumber] = useState(1);

  const categories = useMemo(
    () => [...new Set(books.map((book) => book.category))].sort((a, b) => a.localeCompare(b, 'uk')),
    [books],
  );

  const filteredBooks = useMemo(() => {
    const selected = category.trim().toLowerCase();
    const search = query.trim().toLowerCase();

    return books.filter((book) => {
      const matchesCategory = !selected || book.category.toLowerCase() === selected;
      const haystack = `${book.title} ${book.author}`.toLowerCase();
      return matchesCategory && (!search || haystack.includes(search));
    });
  }, [books, category, query]);

  const totalPages = Math.max(1, Math.ceil(filteredBooks.length / PAGE_SIZE));
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const pagedBooks = filteredBooks.slice((pageNumber - 1) * PAGE_SIZE, pageNumber * PAGE_SIZE);

  const handleCategoryChange = (value) => {
    setCategory(value);
    setPageNumber(1);
  };

  const handleQueryChange = (value) => {
    setQuery(value);
    setPageNumber(1);
  };

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setPageNumber(page);
    }
  };

  const handleDelete = async (book) => {
    if (book.id === undefined || !window.confirm(`Видалити книгу «${book.title}» з каталогу?`)) {
      return;
    }

    try {
      await removeBook(book.id);
      favorites.remove(book.id);
      setBooks((prev) => prev.filter((item) => item.id !== book.id));
    } catch {
      window.alert('Не вдалося видалити книгу.');
    }
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-4">
        <div>
          <h1 className="h2 mb-1">Каталог книг</h1>
          <p className="text-body-secondary mb-0">Оберіть книгу або відкрийте деталі.</p>
        </div>
        {isAdmin ? (
          <Link to="/books/new" className="btn btn-primary">
            <i className="bi bi-plus-lg me-1" aria-hidden="true"></i>Додати книгу
          </Link>
        ) : (
          <Link to="/admin/login" className="btn btn-outline-secondary">
            <i className="bi bi-shield-lock me-1" aria-hidden="true"></i>Вхід для адміністратора
          </Link>
        )}
      </div>

      {loading ? (
        <div className="alert alert-light border" role="status">Завантажуємо каталог…</div>
      ) : error ? (
        <div className="alert alert-warning" role="alert">
          {error}
          <button type="button" className="btn btn-sm btn-outline-primary ms-2" onClick={load}>
            Повторити
          </button>
        </div>
      ) : (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-4">
              <label className="form-label small fw-semibold" htmlFor="category-filter">
                Категорія
              </label>
              <select
                id="category-filter"
                className="form-select"
                value={category}
                onChange={(event) => handleCategoryChange(event.target.value)}
              >
                <option value="">Усі категорії</option>
                {categories.map((item) => (
                  <option value={item} key={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-12 col-md-5">
              <label className="form-label small fw-semibold" htmlFor="search">
                Пошук
              </label>
              <input
                id="search"
                type="search"
                className="form-control"
                placeholder="Назва або автор"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
              />
            </div>
            <div className="col-12 col-md-3 d-flex align-items-end">
              <p className="small text-body-secondary mb-2">
                Знайдено: <strong className="text-primary">{filteredBooks.length}</strong>
              </p>
            </div>
          </div>

          <BookList books={pagedBooks} favorites={favorites} onDelete={handleDelete} />

          {totalPages > 1 && (
            <nav className="mt-4" aria-label="Сторінки каталогу">
              <ul className="pagination justify-content-center">
                {pages.map((page) => (
                  <li className={`page-item${page === pageNumber ? ' active' : ''}`} key={page}>
                    <button type="button" className="page-link" onClick={() => goToPage(page)}>
                      {page}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </>
      )}
    </>
  );
}
