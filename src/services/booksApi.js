import axios from 'axios';

const STORAGE_KEY = 'slovo-books-state';
const SOURCE_URL = `${process.env.PUBLIC_URL}/books.json`;

const client = axios.create({ timeout: 10000 });

function readState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { books: [], deletedIds: [] };
    }

    const parsed = JSON.parse(raw);
    return {
      books: Array.isArray(parsed.books) ? parsed.books : [],
      deletedIds: Array.isArray(parsed.deletedIds) ? parsed.deletedIds : [],
    };
  } catch {
    return { books: [], deletedIds: [] };
  }
}

function writeState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Не вдалося зберегти — продовжуємо працювати в пам'яті.
  }
}

function merge(seed) {
  const state = readState();
  const deleted = new Set(state.deletedIds);
  const overridden = new Set(state.books.map((book) => book.id));

  const initial = seed.filter(
    (book) => book.id !== undefined && !deleted.has(book.id) && !overridden.has(book.id),
  );

  return [...initial, ...state.books];
}

/**
 * Асинхронне джерело даних: GET-запит через axios до books.json
 * (аналог api/бекенду з лабораторної роботи №4).
 * Зміни (POST/PUT/DELETE) зберігаються локально, як і в лабораторній №3.
 */
export async function listBooks() {
  const response = await client.get(SOURCE_URL);
  const data = response.data;
  const seed = Array.isArray(data) ? data : (data.books ?? []);
  return merge(seed);
}

export async function getBook(id) {
  const books = await listBooks();
  const book = books.find((item) => item.id === Number(id));

  if (!book) {
    throw new Error(`Книгу з id ${id} не знайдено`);
  }

  return book;
}

export async function createBook(book) {
  const state = readState();
  const saved = { ...book, id: Date.now() };
  state.books.push(saved);
  writeState(state);
  return saved;
}

export async function updateBook(id, book) {
  const state = readState();
  const saved = { ...book, id: Number(id) };
  const index = state.books.findIndex((item) => item.id === saved.id);

  if (index >= 0) {
    state.books[index] = saved;
  } else {
    state.books.push(saved);
  }

  state.deletedIds = state.deletedIds.filter((item) => item !== saved.id);
  writeState(state);
  return saved;
}

export async function deleteBook(id) {
  const numericId = Number(id);
  const state = readState();
  state.books = state.books.filter((item) => item.id !== numericId);

  if (!state.deletedIds.includes(numericId)) {
    state.deletedIds.push(numericId);
  }

  writeState(state);
}
