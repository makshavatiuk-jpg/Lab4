import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';

import Footer from './components/Footer';
import Header from './components/Header';
import { AdminProvider } from './context/AdminContext';
import { FavoritesProvider } from './context/FavoritesContext';
import AdminLogin from './pages/AdminLogin';

const routerFuture = { v7_startTransition: true, v7_relativeSplatPath: true };

function renderWithProviders(children, options = {}) {
  return render(
    <MemoryRouter future={routerFuture} {...options}>
      <FavoritesProvider>
        <AdminProvider>{children}</AdminProvider>
      </FavoritesProvider>
    </MemoryRouter>,
  );
}

beforeEach(() => {
  sessionStorage.clear();
  localStorage.clear();
});

test('renders the library brand and navigation links without admin in the header', () => {
  renderWithProviders(<Header />);

  expect(screen.getByText('Бібліотека «Слово»')).toBeInTheDocument();
  expect(screen.getAllByRole('link')).toHaveLength(7);
  expect(screen.queryByRole('link', { name: 'Адмін' })).not.toBeInTheDocument();
});

test('rejects invalid admin credentials', () => {
  renderWithProviders(<AdminLogin />, { initialEntries: ['/admin/login'] });

  fireEvent.change(screen.getByLabelText(/Ім’я користувача/i), {
    target: { value: 'admin' },
  });
  fireEvent.change(screen.getByLabelText(/Пароль/i), { target: { value: 'wrong' } });
  fireEvent.click(screen.getByRole('button', { name: /Увійти/i }));

  expect(screen.getByRole('alert')).toHaveTextContent('Невірний логін або пароль.');
});

test('admin can log in and reach the dashboard', () => {
  renderWithProviders(
    <>
      <Header />
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<div>Панель адміністратора</div>} />
      </Routes>
      <Footer />
    </>,
    { initialEntries: ['/admin/login'] },
  );

  fireEvent.change(screen.getByLabelText(/Ім’я користувача/i), {
    target: { value: 'admin' },
  });
  fireEvent.change(screen.getByLabelText(/Пароль/i), { target: { value: 'admin123' } });
  fireEvent.click(screen.getByRole('button', { name: /Увійти/i }));

  expect(screen.getByText('Панель адміністратора')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Адмін/i })).toHaveAttribute('href', '/admin');
  expect(screen.getByRole('button', { name: 'Вийти' })).toBeInTheDocument();
});
