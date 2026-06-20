import { create } from "zustand";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { type Recipe } from "@/lib/schemas/recipe";

type RecipesStore = {
  items: Recipe[];
  loading: boolean;
  error: string | null;
  fetchRecipes: () => Promise<void>;
};

export const useRecipesStore = create<RecipesStore>((set) => ({
  items: [],
  loading: false,
  error: null,
  fetchRecipes: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.recipes)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      set({ items: data || [], loading: false });
    } catch (err) {
      set({ error: "Failed to fetch recipes", loading: false });
    }
  },
}));