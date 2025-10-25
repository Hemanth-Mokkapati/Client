import { CartStoreType } from '@/types';
import { create } from 'zustand';

import { createJSONStorage, persist } from 'zustand/middleware';

const useCartStore = create<CartStoreType>()(
  persist(
    (set) => ({
      cart: [],
      hasHydrated: false,

      addToCart: (product) =>
        set((state) => {
          const index = state.cart.findIndex((p) => p.id === product.id);

          if (index !== -1) {
            const updatedCart = [...state.cart];
            updatedCart[index].quantity += product.quantity;
            return {
              cart: updatedCart,
            };
          } else {
            return {
              cart: [...state.cart, { ...product }],
            };
          }
        }),

      removeFromCart: (product) =>
        set((state) => ({
          cart: state.cart.filter((p) => p.id !== product.id),
        })),
      clearCart: () => set({ cart: [] }),
    }),

    {
      name: 'cart',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.hasHydrated = true;
        }
      },
    }
  )
);

export default useCartStore;
