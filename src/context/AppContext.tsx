'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'info';
}

interface AppContextType {
  cart: CartItem[];
  wishlist: string[]; // array of product IDs
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  quickViewProductId: string | null;
  openQuickView: (id: string) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, quantity?: number, color?: string) => void;
  removeFromCart: (productId: string, color?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, color?: string) => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toasts: Toast[];
  addToast: (message: string, type?: 'success' | 'info') => void;
  removeToast: (id: number) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProductId, setQuickViewProductId] = useState<string | null>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Load cart and wishlist from localStorage on client mount
  useEffect(() => {
    const savedCart = localStorage.getItem('resinmuse_cart');
    const savedWishlist = localStorage.getItem('resinmuse_wishlist');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
    if (savedWishlist) {
      try {
        setWishlist(JSON.parse(savedWishlist));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Save cart and wishlist to localStorage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem('resinmuse_cart', JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: string[]) => {
    setWishlist(newWishlist);
    localStorage.setItem('resinmuse_wishlist', JSON.stringify(newWishlist));
  };

  const addToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (product: Product, quantity = 1, color?: string) => {
    const activeColor = color || (product.colors && product.colors[0]) || '';
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.selectedColor === activeColor
    );

    let newCart = [...cart];
    if (existingIndex > -1) {
      newCart[existingIndex].quantity += quantity;
    } else {
      newCart.push({ product, quantity, selectedColor: activeColor });
    }

    saveCart(newCart);
    addToast(`Added ${product.title} to your bag`, 'success');
  };

  const removeFromCart = (productId: string, color?: string) => {
    const newCart = cart.filter(
      (item) => !(item.product.id === productId && item.selectedColor === color)
    );
    saveCart(newCart);
    addToast('Item removed from bag', 'info');
  };

  const updateCartQuantity = (productId: string, quantity: number, color?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    const newCart = cart.map((item) => {
      if (item.product.id === productId && item.selectedColor === color) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const toggleWishlist = (productId: string) => {
    let newWishlist = [...wishlist];
    const index = newWishlist.indexOf(productId);
    if (index > -1) {
      newWishlist.splice(index, 1);
      addToast('Removed from wishlist', 'info');
    } else {
      newWishlist.push(productId);
      addToast('Added to wishlist', 'success');
    }
    saveWishlist(newWishlist);
  };

  const isInWishlist = (productId: string) => {
    return wishlist.includes(productId);
  };

  const openQuickView = (id: string) => {
    setQuickViewProductId(id);
  };

  const closeQuickView = () => {
    setQuickViewProductId(null);
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        setIsCartOpen,
        quickViewProductId,
        openQuickView,
        closeQuickView,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        toggleWishlist,
        isInWishlist,
        toasts,
        addToast,
        removeToast,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
