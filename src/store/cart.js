import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set) => ({
      items: [],

      add: (product) =>
        set((s) => {
          const found = s.items.find((i) => i.id === product.id);
          if (found) {
            return {
              items: s.items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i)),
            };
          }
          return {
            items: [
              ...s.items,
              { id: product.id, title: product.title, price: product.price, thumbnail: product.thumbnail, qty: 1 },
            ],
          };
        }),

      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),

      setQty: (id, qty) =>
        set((s) => ({
          items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(99, qty)) } : i)),
        })),

      clear: () => set({ items: [] }),
    }),
    { name: 'mini-shop-cart' }
  )
);

export function cartTotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.qty, 0);
}

export function cartCount(items) {
  return items.reduce((sum, i) => sum + i.qty, 0);
}
