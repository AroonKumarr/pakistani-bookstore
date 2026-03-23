"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getCart, addToCart as apiAddToCart, updateCartItem, removeFromCart as apiRemoveFromCart, clearCart as apiClearCart } from "@/lib/api";
import { setCartCount } from "@/lib/utils";
import type { CartItem } from "@/types";

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  addToCart: (bookId: number, quantity?: number) => Promise<void>;
  updateQuantity: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    setIsLoading(true);
    try {
      const cartItems = await getCart();
      setItems(cartItems);
      setCartCount(cartItems.length);
    } catch (error) {
      console.error("Failed to refresh cart:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (bookId: number, quantity = 1) => {
    setIsLoading(true);
    try {
      await apiAddToCart(bookId, quantity);
      await refreshCart();
    } finally {
      setIsLoading(false);
    }
  }, [refreshCart]);

  const updateQuantity = useCallback(async (itemId: number, quantity: number) => {
    if (quantity <= 0) {
      await apiRemoveFromCart(itemId);
    } else {
      await updateCartItem(itemId, quantity);
    }
    await refreshCart();
  }, [refreshCart]);

  const removeItem = useCallback(async (itemId: number) => {
    await apiRemoveFromCart(itemId);
    await refreshCart();
  }, [refreshCart]);

  const clearCart = useCallback(async () => {
    await apiClearCart();
    setItems([]);
    setCartCount(0);
  }, []);

  const total = items.reduce((sum, item) => sum + item.book.price_pkr * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isLoading,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
