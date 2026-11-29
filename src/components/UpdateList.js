import BookForm from './BookForm';

/**
 * Аналог компоненти UpdateList з лабораторної роботи №4:
 * дочірня компонента отримує функцію onAddTask через props.
 * Тут вона називається onAddBook і додає книгу до стану батьківського App.
 */
export default function UpdateList({ onAddBook, busy = false, error = '' }) {
  return (
    <BookForm
      onSubmit={onAddBook}
      submitLabel="Додати книгу"
      busy={busy}
      error={error}
    />
  );
}
