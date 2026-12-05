import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import GlobalStyles from './styles/GlobalStyles';
import ScrollToTop from './components/ScrollToTop';
import SEO from './components/SEO';

function LocationSEO() {
  const location = useLocation();
  return <SEO pathname={location.pathname} />;
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <LocationSEO />
        <ScrollToTop />
        <GlobalStyles />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}

export default App;
