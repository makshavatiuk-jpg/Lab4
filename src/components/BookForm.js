import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { BOOK_CATEGORIES, DEFAULT_COVER } from '../constants';

const CURRENT_YEAR = new Date().getFullYear();

const emptyBook = {
  title: '',
  author: '',
  category: BOOK_CATEGORIES[0],
  year: CURRENT_YEAR,
  stock: 1,
  cover: '',
  description: '',
};

function validate(values) {
  const errors = {};

  if (values.title.trim().length < 2) {
    errors.title = 'Введіть назву (щонайменше 2 символи).';
  }
  if (values.author.trim().length < 2) {
    errors.author = 'Введіть ім’я автора (щонайменше 2 символи).';
  }
  if (!values.category) {
    errors.category = 'Оберіть категорію.';
  }
  if (!Number.isInteger(Number(values.year)) || Number(values.year) < 1500 || Number(values.year) > CURRENT_YEAR) {
    errors.year = 'Вкажіть коректний рік.';
  }
  if (!Number.isInteger(Number(values.stock)) || Number(values.stock) < 0) {
    errors.stock = 'Значення не може бути від’ємним.';
  }
  if (!values.cover.trim()) {
    errors.cover = 'Введіть URL обкладинки.';
  }
  if (values.description.length > 400) {
    errors.description = 'Опис має бути не довшим за 400 символів.';
  }

  return errors;
}

export default function BookForm({
  initialBook,
  categories = BOOK_CATEGORIES,
  onSubmit,
  submitLabel = 'Зберегти',
  busy = false,
  error = '',
}) {
  const [values, setValues] = useState(() => ({ ...emptyBook, ...initialBook }));
  const [touched, setTouched] = useState({});
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (initialBook) {
      setValues({ ...emptyBook, ...initialBook });
    }
  }, [initialBook]);

  const errors = validate(values);

  const invalid = (field) => Boolean(touched[field] && errors[field]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (event) => {
    setTouched((prev) => ({ ...prev, [event.target.name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ title: true, author: true, category: true, year: true, stock: true, cover: true });
    setFormError('');

    if (Object.keys(errors).length > 0) {
      return;
    }

    const payload = {
      title: values.title.trim(),
      author: values.author.trim(),
      category: values.category,
      year: Number(values.year),
      stock: Number(values.stock),
      cover: values.cover.trim() || DEFAULT_COVER,
      description: values.description.trim(),
    };

    try {
      await onSubmit(payload);
    } catch {
      setFormError('Не вдалося зберегти книгу. Спробуйте ще раз.');
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold" htmlFor="title">
            Назва *
          </label>
          <input
            id="title"
            name="title"
            className={`form-control${invalid('title') ? ' is-invalid' : ''}`}
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Кобзар"
          />
          {invalid('title') && <div className="invalid-feedback">{errors.title}</div>}
        </div>

        <div className="col-12 col-md-6">
          <label className="form-label fw-semibold" htmlFor="author">
            Автор *
          </label>
          <input
            id="author"
            name="author"
            className={`form-control${invalid('author') ? ' is-invalid' : ''}`}
            value={values.author}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Тарас Шевченко"
          />
          {invalid('author') && <div className="invalid-feedback">{errors.author}</div>}
        </div>

        <div className="col-12 col-md-4">
          <label className="form-label fw-semibold" htmlFor="category">
            Категорія *
          </label>
          <select
            id="category"
            name="category"
            className="form-select"
            value={values.category}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            {categories.map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-4">
          <label className="form-label fw-semibold" htmlFor="year">
            Рік видання *
          </label>
          <input
            id="year"
            name="year"
            type="number"
            className={`form-control${invalid('year') ? ' is-invalid' : ''}`}
            value={values.year}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {invalid('year') && <div className="invalid-feedback">{errors.year}</div>}
        </div>

        <div className="col-12 col-md-3">
          <label className="form-label fw-semibold" htmlFor="stock">
            Кількість *
          </label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            className={`form-control${invalid('stock') ? ' is-invalid' : ''}`}
            value={values.stock}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {invalid('stock') && <div className="invalid-feedback">{errors.stock}</div>}
        </div>

        <div className="col-12 col-md-9">
          <label className="form-label fw-semibold" htmlFor="cover">
            URL обкладинки *
          </label>
          <input
            id="cover"
            name="cover"
            type="url"
            className={`form-control${invalid('cover') ? ' is-invalid' : ''}`}
            value={values.cover}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="https://..."
          />
          {invalid('cover') && <div className="invalid-feedback">{errors.cover}</div>}
        </div>

        <div className="col-12">
          <label className="form-label fw-semibold" htmlFor="description">
            Опис
          </label>
          <textarea
            id="description"
            name="description"
            rows="3"
            className={`form-control${invalid('description') ? ' is-invalid' : ''}`}
            value={values.description}
            onChange={handleChange}
            onBlur={handleBlur}
          ></textarea>
          {invalid('description') && <div className="invalid-feedback">{errors.description}</div>}
        </div>
      </div>

      <div className="d-flex flex-wrap gap-2 mt-4">
        <button type="submit" className="btn btn-success px-4" disabled={busy}>
          <i className="bi bi-check2 me-1" aria-hidden="true"></i>
          {busy ? 'Зберігаємо…' : submitLabel}
        </button>
        <Link to="/books" className="btn btn-outline-secondary">
          Скасувати
        </Link>
      </div>

      {(formError || error) && (
        <div className="alert alert-warning mt-3 mb-0" role="alert">
          {formError || error}
        </div>
      )}
    </form>
  );
}
