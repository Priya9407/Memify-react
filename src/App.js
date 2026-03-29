import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Product from './pages/Product';

// Simple router: 'home', 'cart', 'login', 'product'
export default function App() {
  const [page, setPage] = useState('home');
  const [theme, setTheme] = useState('default');

  // selectedProduct holds the product object clicked from Home
  const [selectedProduct, setSelectedProduct] = useState(null);

  const nav = { page, setPage, selectedProduct, setSelectedProduct };
  const themeProps = { theme, setTheme };

  return (
    <CartProvider>
      <div data-theme={theme}>
        {page === 'home'    && <Home    nav={nav} themeProps={themeProps} />}
        {page === 'cart'    && <Cart    nav={nav} themeProps={themeProps} />}
        {page === 'login'   && <Login   nav={nav} themeProps={themeProps} />}
        {page === 'product' && <Product nav={nav} themeProps={themeProps} />}
      </div>
    </CartProvider>
  );
}