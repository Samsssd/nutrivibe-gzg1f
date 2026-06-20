import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { type Product } from "@/lib/schemas/product";

type ProductsStore = {
  items: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
};

export const useProductsStore = create<ProductsStore>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.products)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      set({ items: data || [], loading: false });
    } catch (err) {
      set({ error: "Failed to fetch products", loading: false });
    }
  },
}));