import axios from 'axios';

const URL =
  'https://openlibrary.org/search.json?q=Ukrainian%20literature&limit=1&fields=title,author_name,first_publish_year';

const FALLBACK = { title: 'Кобзар', author: 'Тарас Шевченко', year: 1840 };

export async function loadBookOfDay() {
  try {
    const { data } = await axios.get(URL, { timeout: 10000 });
    const doc = data?.docs?.[0];

    if (!doc) {
      return FALLBACK;
    }

    return {
      title: doc.title || FALLBACK.title,
      author: doc.author_name?.[0] || FALLBACK.author,
      year: doc.first_publish_year,
    };
  } catch (error) {
    return { ...FALLBACK, isFallback: true };
  }
}
