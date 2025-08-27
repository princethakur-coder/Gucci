import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Category from './pages/Category';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Account from './pages/Account';
import Services from './pages/Services';
import Personalization from './pages/Personalization';
import Appointments from './pages/Appointments';
import StoreLocator from './pages/StoreLocator';
import { CartProvider } from './contexts/CartContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      cacheTime: 10 * 60 * 1000, // 10 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-ivory flex flex-col">
            <Header />
            <AnimatePresence mode="wait">
              <motion.main 
                className="flex-1"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/women" element={<Category category="women" />} />
                  <Route path="/men" element={<Category category="men" />} />
                  <Route path="/bags" element={<Category category="bags" />} />
                  <Route path="/shoes" element={<Category category="shoes" />} />
                  <Route path="/accessories" element={<Category category="accessories" />} />
                  <Route path="/gifts" element={<Category category="gifts" />} />
                  <Route path="/product/:slug" element={<Product />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/account/*" element={<Account />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/personalization" element={<Personalization />} />
                  <Route path="/appointments" element={<Appointments />} />
                  <Route path="/stores" element={<StoreLocator />} />
                </Routes>
              </motion.main>
            </AnimatePresence>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;