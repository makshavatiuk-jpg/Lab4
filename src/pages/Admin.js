import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { DEFAULT_COVER, ORDER_STATUSES } from '../constants';
import { useAdmin } from '../context/AdminContext';
import { useFavorites } from '../context/FavoritesContext';
import { useBooks } from '../hooks/useBooks';
import { deleteOrder, listOrders, updateOrderStatus } from '../services/ordersApi';

function statusClass(status) {
  if (status === 'Виконане') {
    return 'success';
  }
  if (status === 'В обробці') {
    return 'warning';
  }
  return 'primary';
}

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleString('uk-UA');
}

export default function Admin() {
  const { logout } = useAdmin();
  const favorites = useFavorites();
  const { books, loading, error, load, removeBook } = useBooks();

  const [tab, setTab] = useState('catalog');
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [notice, setNotice] = useState('');

  const refreshOrders = useCallback(async () => {
    setOrdersLoading(true);
    try {
      setOrders(await listOrders());
    } catch {
      setNotice('Не вдалося завантажити замовлення.');
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshOrders();
  }, [refreshOrders]);

  const handleDeleteBook = async (book) => {
    if (!window.confirm(`Видалити книгу «${book.title}» з каталогу?`)) {
      return;
    }

    try {
      await removeBook(book.id);
      favorites.remove(book.id);
    } catch {
      setNotice('Не вдалося видалити книгу.');
    }
  };

  const handleStatusChange = async (order, status) => {
    try {
      await updateOrderStatus(order.id, status);
      setOrders((prev) =>
        prev.map((item) => (item.id === order.id ? { ...item, status } : item)),
      );
    } catch {
      setNotice('Не вдалося змінити статус заявки.');
    }
  };

  const handleDeleteOrder = async (order) => {
    if (!window.confirm(`Видалити замовлення №${order.id}?`)) {
      return;
    }

    try {
      await deleteOrder(order.id);
      setOrders((prev) => prev.filter((item) => item.id !== order.id));
    } catch {
      setNotice('Не вдалося видалити замовлення.');
    }
  };

  return (
    <>
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <div>
          <h1 className="h2 mb-1">Панель адміністратора</h1>
          <p className="small text-body-secondary mb-0">Каталог і надіслані замовлення бібліотеки.</p>
        </div>
        <button type="button" className="btn btn-outline-secondary" onClick={logout}>
          <i className="bi bi-box-arrow-right me-1" aria-hidden="true"></i>Вийти
        </button>
      </div>

      {notice && (
        <div className="alert alert-warning" role="alert">
          {notice}
          <button
            type="button"
            className="btn-close float-end"
            aria-label="Закрити"
            onClick={() => setNotice('')}
          ></button>
        </div>
      )}

      <ul className="nav nav-tabs mb-4" role="tablist">
        <li className="nav-item" role="presentation">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'catalog'}
            className={`nav-link${tab === 'catalog' ? ' active' : ''}`}
            onClick={() => setTab('catalog')}
          >
            Каталог ({books.length})
          </button>
        </li>
        <li className="nav-item" role="presentation">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'orders'}
            className={`nav-link${tab === 'orders' ? ' active' : ''}`}
            onClick={() => setTab('orders')}
          >
            Замовлення ({orders.length})
          </button>
        </li>
      </ul>

      {tab === 'catalog' ? (
        <>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <p className="small text-body-secondary mb-0">
              Тільки адміністратор може додавати, редагувати та видаляти книги.
            </p>
            <Link to="/books/new" className="btn btn-primary btn-sm">
              <i className="bi bi-plus-lg me-1" aria-hidden="true"></i>Додати книгу
            </Link>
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
            <div className="table-responsive bg-body rounded-3 border">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Книга</th>
                    <th>Категорія</th>
                    <th>Рік</th>
                    <th>Кількість</th>
                    <th className="text-end">Дії</th>
                  </tr>
                </thead>
                <tbody>
                  {books.map((book) => (
                    <tr key={book.id}>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={book.cover || DEFAULT_COVER}
                            alt=""
                            className="rounded admin-cover"
                          />
                          <div>
                            <Link to={`/books/${book.id}`} className="text-decoration-none fw-semibold">
                              {book.title}
                            </Link>
                            <div className="small text-body-secondary">{book.author}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-secondary-subtle text-secondary-emphasis">
                          {book.category}
                        </span>
                      </td>
                      <td>{book.year}</td>
                      <td>{book.stock}</td>
                      <td className="text-end text-nowrap">
                        <Link className="btn btn-sm btn-outline-primary me-2" to={`/books/${book.id}/edit`}>
                          Редагувати
                        </Link>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleDeleteBook(book)}
                        >
                          Видалити
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <>
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <p className="small text-body-secondary mb-0">Заявки, надіслані зі сторінки замовлення.</p>
            <button
              type="button"
              className="btn btn-outline-primary btn-sm"
              onClick={refreshOrders}
              disabled={ordersLoading}
            >
              <i className="bi bi-arrow-clockwise me-1" aria-hidden="true"></i>Оновити
            </button>
          </div>

          {ordersLoading ? (
            <div className="alert alert-light border" role="status">Завантажуємо замовлення…</div>
          ) : orders.length === 0 ? (
            <div className="alert alert-light border mb-0">
              Замовлень поки немає. Вони з’являться тут після надсилання форми на сторінці{' '}
              <Link to="/order">«Замовити»</Link>.
            </div>
          ) : (
            <div className="vstack gap-3">
              {orders.map((order) => (
                <article className="bg-body border rounded-3 p-3 p-md-4" key={order.id}>
                  <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                    <div>
                      <h2 className="h5 mb-1">Замовлення №{order.id}</h2>
                      <div className="small text-body-secondary">{formatDate(order.createdAt)}</div>
                    </div>
                    <span className={`badge bg-${statusClass(order.status)}`}>{order.status}</span>
                  </div>

                  <div className="row g-2 small mb-3">
                    <div className="col-sm-6">
                      <strong>Ім’я:</strong> {order.name}
                    </div>
                    <div className="col-sm-6">
                      <strong>Email:</strong> <a href={`mailto:${order.email}`}>{order.email}</a>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="small fw-semibold mb-1">Книги:</div>
                    <ul className="small mb-0">
                      {(order.books || []).map((book, index) => (
                        <li key={book.id ?? index}>
                          {book.title} — {book.author}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="d-flex flex-wrap align-items-center gap-2 border-top pt-3">
                    <label className="small fw-semibold" htmlFor={`status-${order.id}`}>
                      Статус:
                    </label>
                    <select
                      id={`status-${order.id}`}
                      className="form-select form-select-sm admin-status"
                      value={order.status}
                      onChange={(event) => handleStatusChange(order, event.target.value)}
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option value={status} key={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger ms-auto"
                      onClick={() => handleDeleteOrder(order)}
                    >
                      Видалити заявку
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
