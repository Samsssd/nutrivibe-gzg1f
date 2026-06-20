"use server";

import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { recipeInsertSchema, recipeUpdateSchema } from "@/lib/schemas/recipe";
import { revalidatePath } from "next/cache";

export async function createRecipe(data: z.infer<typeof recipeInsertSchema>) {
  const validated = recipeInsertSchema.safeParse(data);
  if (!validated.success) {
    return { error: validated.error.issues };
  }

  const { data: recipe, error } = await supabase
    .from(TABLES.recipes)
    .insert([validated.data])
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/recettes");
  return { recipe };
}

export async function updateRecipe(data: z.infer<typeof recipeUpdateSchema>) {
  const validated = recipeUpdateSchema.safeParse(data);
  if (!validated.success) {
    return { error: validated.error.issues };
  }

  const { data: recipe, error } = await supabase
    .from(TABLES.recipes)
    .update(validated.data)
    .eq("id", validated.data.id)
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/recettes");
  return { recipe };
}

export async function deleteRecipe(id: string) {
  const { error } = await supabase
    .from(TABLES.recipes)
    .delete()
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/recettes");
  return { success: true };
}