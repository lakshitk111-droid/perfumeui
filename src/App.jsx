import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import CollectionsPage from './pages/CollectionsPage';
import AboutPage from './pages/AboutPage';
import ExperiencePage from './pages/ExperiencePage';
import TestimonialsPage from './pages/TestimonialsPage';
import ContactPage from './pages/ContactPage';

// Scroll to top on every route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-dark text-white font-sans scroll-smooth">
        <Navbar />
        <main>
          <Routes>
            <Route path="/"             element={<HomePage />} />
            <Route path="/shop"         element={<ShopPage />} />
            <Route path="/collections"  element={<CollectionsPage />} />
            <Route path="/about"        element={<AboutPage />} />
            <Route path="/experience"   element={<ExperiencePage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/contact"      element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
