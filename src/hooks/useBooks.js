import { useCallback, useEffect, useState } from 'react';

import { createBook, deleteBook, listBooks, updateBook } from '../services/booksApi';

/**
 * Кастомний Hook: інкапсулює роботу з каталогом книг (стан + асинхронні запити).
 */
export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const data = await listBooks();
      setBooks(data);
    } catch {
      setError('Не вдалося завантажити каталог. Спробуйте ще раз.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const fetchBooks = async () => {
      setLoading(true);
      setError('');

      try {
        const data = await listBooks();
        if (active) {
          setBooks(data);
        }
      } catch {
        if (active) {
          setError('Не вдалося завантажити каталог. Спробуйте ще раз.');
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBooks();
    return () => {
      active = false;
    };
  }, []);

  const addBook = async (book) => {
    const saved = await createBook(book);
    setBooks((prev) => [...prev, saved]);
    return saved;
  };

  const editBook = async (id, book) => {
    const saved = await updateBook(id, book);
    setBooks((prev) => prev.map((item) => (item.id === saved.id ? saved : item)));
    return saved;
  };

  const removeBook = async (id) => {
    await deleteBook(id);
    setBooks((prev) => prev.filter((item) => item.id !== Number(id)));
  };

  return { books, loading, error, load, addBook, editBook, removeBook, setBooks };
}
