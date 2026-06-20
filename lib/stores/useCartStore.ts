import { create } from "zustand";
import { type Product } from "@/lib/schemas/product";

type CartItem = {
  product: Product;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  total: number;
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  total: 0,
  addToCart: (product, quantity) => {
    set((state) => {
      const existingItemIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );

      let updatedItems;
      if (existingItemIndex >= 0) {
        updatedItems = [...state.items];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + quantity,
        };
      } else {
        updatedItems = [...state.items, { product, quantity }];
      }

      const total = updatedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      return { items: updatedItems, total };
    });
  },
  removeFromCart: (productId) => {
    set((state) => {
      const updatedItems = state.items.filter(
        (item) => item.product.id !== productId
      );
      const total = updatedItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );
      return { items: updatedItems, total };
    });
  },
  clearCart: () => {
    set({ items: [], total: 0 });
  },
}));