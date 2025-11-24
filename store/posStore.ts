import { create } from 'zustand';
import { POSCartItem } from '@/types';

interface POSState {
  cart: POSCartItem[];
  paymentMethod: 'cash' | 'qris' | null;
  addItem: (item: POSCartItem) => void;
  removeItem: (productId: string) => void;
  updateItem: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setPaymentMethod: (method: 'cash' | 'qris') => void;
  getTotal: () => number;
}

export const usePOSStore = create<POSState>((set, get) => ({
  cart: [],
  paymentMethod: null,

  addItem: (item) =>
    set((state) => {
      const existing = state.cart.find((p) => p.product_id === item.product_id);
      if (existing) {
        return {
          cart: state.cart.map((p) =>
            p.product_id === item.product_id
              ? {
                  ...p,
                  quantity: p.quantity + item.quantity,
                  subtotal: (p.quantity + item.quantity) * p.unit_price,
                }
              : p
          ),
        };
      }
      return { cart: [...state.cart, item] };
    }),

  removeItem: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product_id !== productId),
    })),

  updateItem: (productId, quantity) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.product_id === productId
            ? {
                ...item,
                quantity,
                subtotal: quantity * item.unit_price,
              }
            : item
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () => set({ cart: [], paymentMethod: null }),

  setPaymentMethod: (method) => set({ paymentMethod: method }),

  getTotal: () => {
    const { cart } = get();
    return cart.reduce((sum, item) => sum + item.subtotal, 0);
  },
}));
