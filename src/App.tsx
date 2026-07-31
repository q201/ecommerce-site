import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppRoutes } from './routes/index';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <Router>
      <CartProvider>
        <Header />
        <main className="min-h-[calc(100vh-8rem)]">
          <AppRoutes />
        </main>
        <Footer />
      </CartProvider>
    </Router>
  );
};

export default App;
