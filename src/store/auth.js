import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuth = create(
  persist(
    (set) => ({
      user: null,

      login: ({ name, email }) =>
        set({ user: { name: name.trim(), email: email.trim() } }),

      logout: () => set({ user: null }),
    }),
    { name: 'mini-shop-auth' }
  )
);
