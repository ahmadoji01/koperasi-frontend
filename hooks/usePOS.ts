import { useState, useCallback } from 'react';
import { POSCartItem } from '@/types';

export const usePOS = () => {
  const [cart, setCart] = useState<POSCartItem[]>([]);

  const addToCart = useCallback((item: POSCartItem) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.product_id === item.product_id);
      if (existing) {
        return prev.map((p) =>
          p.product_id === item.product_id
            ? {
                ...p,
                quantity: p.quantity + item.quantity,
                subtotal: (p.quantity + item.quantity) * p.unit_price,
              }
            : p
        );
      }
      return [...prev, item];
    });
  }, []);

  const updateCart = useCallback((productId: string, quantity: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product_id === productId
            ? {
                ...item,
                quantity,
                subtotal: quantity * item.unit_price,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product_id !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const getTotalAmount = useCallback(() => {
    return cart.reduce((sum, item) => sum + item.subtotal, 0);
  }, [cart]);

  return {
    cart,
    addToCart,
    updateCart,
    removeFromCart,
    clearCart,
    getTotalAmount,
  };
};
