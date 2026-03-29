import React, { createContext, useContext, useState } from 'react';

// This is the "shared box" that holds cart data for ALL pages
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // Add item to cart (or increase qty if already there)
  function addToCart(name, price) {
    setCartItems(prev => {
      const existing = prev.find(i => i.name === name);
      if (existing) {
        return prev.map(i => i.name === name ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { name, price: parseInt(price), qty: 1 }];
    });
  }

  // Remove item completely
  function removeFromCart(name) {
    setCartItems(prev => prev.filter(i => i.name !== name));
  }

  // Change quantity
  function updateQty(name, delta) {
    setCartItems(prev =>
      prev.map(i => i.name === name ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    );
  }

  // Clear all items
  function clearCart() {
    setCartItems([]);
  }

  // Total item count for the badge
  const totalCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, totalCount }}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook so any page can just write: const { cartItems } = useCart()
export function useCart() {
  return useContext(CartContext);
}