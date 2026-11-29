import { Link } from 'react-router-dom';

import BookOfDay from '../components/BookOfDay';
import BookStats from '../components/BookStats';

export default function Home() {
  return (
    <>
      <section className="hero-bg p-4 p-lg-5 mb-4">
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-7">
            <span className="badge text-bg-warning text-dark mb-3">
              <i className="bi bi-clock-history me-1" aria-hidden="true"></i>Відкрита щодня 9:00–20:00
            </span>
            <h1 className="display-4 fw-bold">Бібліотека «Слово»</h1>
            <p className="lead mt-3">Місце, де можна знайти книги.</p>
            <div className="d-flex flex-wrap gap-2 mt-4">
              <Link to="/books" className="btn btn-primary btn-lg">
                <i className="bi bi-grid me-1" aria-hidden="true"></i>Переглянути каталог
              </Link>
              <Link to="/order" className="btn btn-outline-dark btn-lg">
                <i className="bi bi-journal-plus me-1" aria-hidden="true"></i>Замовити книгу
              </Link>
            </div>
            <p className="mt-4 mb-0 small text-body-secondary">
              <span className="badge bg-success">Безкоштовний доступ</span>{' '}
              <span className="badge bg-info text-dark">Книги щодня</span>
            </p>
          </div>
          <div className="col-12 col-lg-5 text-center">
            <div className="bg-body rounded-4 shadow p-5 d-inline-block">
              <i className="bi bi-book-half display-1 text-primary" aria-hidden="true"></i>
              <p className="small text-body-secondary mb-0">Читальний зал «Слово»</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-4">
        <BookOfDay />
      </section>

      <section className="mb-4">
        <h2 className="h4 mb-3">
          <i className="bi bi-bar-chart me-2 text-primary" aria-hidden="true"></i>Каталог у цифрах
        </h2>
        <BookStats />
      </section>
    </>
  );
}
