import React from 'react';
import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <main className="landing-page">
      <div className="landing-overlay" aria-hidden="true" />
      <div className="landing-content">
        <div className="landing-hero">
          <span className="landing-badge">Indoor Plant Sanctuary</span>
          <h1 className="landing-title">Paradise Nursery</h1>
          <p className="landing-tagline">Where Green Meets Serenity</p>
          <div className="landing-divider" aria-hidden="true" />
          <p className="landing-summary">
            Discover hand-nurtured houseplants that purify your air, elevate your
            mood, and bring effortless botanical beauty to every corner of your home.
          </p>
          <button
            type="button"
            className="get-started-btn"
            onClick={handleGetStarted}
          >
            Get Started
          </button>
        </div>

        <AboutUs />
      </div>
    </main>
  );
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
