import BookOfDay from '../components/BookOfDay';

export default function Day() {
  return (
    <>
      <h1 className="h2 mb-4">Книга дня</h1>
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <BookOfDay />
          <p className="small text-body-secondary mt-3 mb-0">
            Рекомендація обновлюється під час відкриття сторінки. Даними користуємося з відкритого
            каталогу Open Library.
          </p>
        </div>
      </div>
    </>
  );
}
