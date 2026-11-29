import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import AdminRoute from './components/AdminRoute';
import Footer from './components/Footer';
import Header from './components/Header';
import { AdminProvider } from './context/AdminContext';
import { FavoritesProvider } from './context/FavoritesContext';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import BookDetails from './pages/BookDetails';
import BookFormPage from './pages/BookFormPage';
import Books from './pages/Books';
import Day from './pages/Day';
import Faq from './pages/Faq';
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import Order from './pages/Order';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <FavoritesProvider>
        <AdminProvider>
          <a
            href="#main"
            className="visually-hidden-focusable position-absolute top-0 start-0 m-2 btn btn-light z-3"
          >
            Перейти до вмісту
          </a>

          <Header />

          <main id="main" className="container py-4">
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/day" element={<Day />} />
              <Route path="/books" element={<Books />} />
              <Route
                path="/books/new"
                element={
                  <AdminRoute>
                    <BookFormPage />
                  </AdminRoute>
                }
              />
              <Route
                path="/books/:id/edit"
                element={
                  <AdminRoute>
                    <BookFormPage />
                  </AdminRoute>
                }
              />
              <Route path="/books/:id" element={<BookDetails />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/order" element={<Order />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <Admin />
                  </AdminRoute>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </AdminProvider>
      </FavoritesProvider>
    </BrowserRouter>
  );
}

export default App;
