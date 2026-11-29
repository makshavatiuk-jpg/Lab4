# Лабораторна робота №4 — React

**Тема:** односторінковий застосунок (SPA) «Бібліотека «Слово»» на React.
Створено на основі лабораторної роботи №3 (Angular): збережено ті самі сутності,
навігацію, стилізацію Bootstrap та локальне зберігання даних.

## Запуск

```bash
npm install
npm start
```

Застосунок відкриється на <http://localhost:3000>.

Збірка для продакшену:

```bash
npm run build
```

Тести:

```bash
npm test
```

## Що реалізовано

- Функціональні компоненти (`src/components`, `src/pages`).
- State та props (`useState`, props у `BookCard`, `BookList`, `BookForm`).
- Взаємодія користувача: додавання, редагування, видалення книг, пошук,
  фільтрація, пагінація, обрані книги, форма замовлення.
- Асинхронні запити через **axios**:
  - `GET /books.json` — каталог книг (аналог `api/бекенд`);
  - Open Library API — «Книга дня».
- Кастомні Hooks (`useBooks`) та Context API (`FavoritesContext`, `AdminContext`).
- Контрольовані форми з валідацією.
- Режим адміністратора: захищені маршрути, керування каталогом і перегляд заявок.
- Деплой через `Dockerfile` на Render.com (за інструкцією з PDF).

## Режим адміністратора

1. Відкрийте <http://localhost:3000/admin/login> (або натисніть «Адмін» у блоці «Розділи» внизу сторінки).
2. Введіть демо-доступ: логін `admin`, пароль `admin123` (задається в `src/constants.js`).
3. У панелі `/admin` доступні дві вкладки:
   - **Каталог** — додавання, редагування та видалення книг;
   - **Замовлення** — перегляд заявок зі сторінки `/order`, зміна статусу та видалення.

Без входу маршрути `/admin`, `/books/new` і `/books/:id/edit` перенаправляють на сторінку
логіну, а кнопки редагування/видалення приховані від звичайних відвідувачів.
Сесія адміністратора зберігається в `sessionStorage`, заявки — у `localStorage` (`slovo-orders`).

## Структура

```
src/
├── App.js                  # кореневий компонент, маршрутизація
├── components/             # Header, Footer, BookList, BookCard, BookForm,
│                           # UpdateList, BookStats, BookOfDay, AdminRoute
├── context/                # FavoritesContext, AdminContext
├── hooks/                  # useBooks (стан + CRUD)
├── pages/                  # Home, Day, Books, BookDetails, BookFormPage,
│                           # Favorites, Order, Faq, Admin, AdminLogin
└── services/               # booksApi.js, bookOfDayApi.js (axios), ordersApi.js
public/books.json           # дані каталогу (джерело для GET-запиту)
```

## Відповідність критеріям оцінювання (10 балів)

| Критерій | Де реалізовано |
| --- | --- |
| Функціональні компоненти — 2 бали | `src/components`, `src/pages` |
| State та props — 2 бали | `useBooks`, `FavoritesContext`, `BookCard`, `BookForm` |
| Взаємодія користувача — 2 бали | форми, кнопки, фільтри, обрані книги, адмінка |
| API / асинхронні запити — 2 бали | `services/booksApi.js`, `services/bookOfDayApi.js`, `ordersApi.js` |
| Захист і пояснення структури — 2 бали | цей файл і коментарі в коді |
