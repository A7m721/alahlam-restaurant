import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { CartItem, Meal } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (meal: Meal, quantity?: number) => void;
  removeFromCart: (mealId: string) => void;
  clearCart: () => void;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (meal: Meal, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.meal.id === meal.id);
      if (existingIndex !== -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].qty += quantity;
        return newCart;
      }
      return [...prevCart, { meal, qty: quantity }];
    });
  };

  const removeFromCart = (mealId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.meal.id !== mealId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.meal.price * item.qty, 0);
  }, [cart]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};