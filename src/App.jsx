import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquireModal from './components/EnquireModal';

import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import HowItWorksPage from './pages/HowItWorksPage';
import WhyReliefPage from './pages/WhyReliefPage';
import WhoItsForPage from './pages/WhoItsForPage';
import EngineeringPage from './pages/EngineeringPage';
import ImpactPage from './pages/ImpactPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <main
      id="main-content"
      aria-label="Page not found"
      style={{
        paddingTop: '3.75rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center',
        padding: '8rem 2rem',
      }}
    >
      <p style={{ fontSize: '0.6875rem', fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6F746E', marginBottom: '1.5rem' }}>
        404
      </p>
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: '#171817',
          marginBottom: '1.5rem',
          letterSpacing: '-0.01em',
        }}
      >
        Page not found.
      </h1>
      <a
        href="/"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.8125rem',
          fontWeight: 500,
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: '#171817',
          textDecoration: 'none',
          borderBottom: '1px solid #171817',
          paddingBottom: '2px',
        }}
      >
        Return Home
      </a>
    </main>
  );
}

export default function App() {
  const [enquireOpen, setEnquireOpen] = useState(false);
  const [enquireType, setEnquireType] = useState('general');

  const handleOpenEnquire = (type = 'general') => {
    setEnquireType(type);
    setEnquireOpen(true);
  };

  return (
    <div className="site-shell" style={{ minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif", display: 'flex', flexDirection: 'column' }}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] btn-primary">Skip to content</a>
      <ScrollToTop />

      <Navbar onOpenEnquire={handleOpenEnquire} />

      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/product" element={<ProductPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/how-it-works" element={<HowItWorksPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/why-relief" element={<WhyReliefPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/who-its-for" element={<WhoItsForPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/engineering" element={<EngineeringPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/impact" element={<ImpactPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/about" element={<AboutPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="/contact" element={<ContactPage onOpenEnquire={handleOpenEnquire} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer onOpenEnquire={handleOpenEnquire} />

      <EnquireModal
        isOpen={enquireOpen}
        onClose={() => setEnquireOpen(false)}
        enquiryType={enquireType}
      />
    </div>
  );
}
