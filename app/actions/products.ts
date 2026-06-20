"use server";

import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { productInsertSchema, productUpdateSchema } from "@/lib/schemas/product";
import { revalidatePath } from "next/cache";

export async function createProduct(data: z.infer<typeof productInsertSchema>) {
  const validated = productInsertSchema.safeParse(data);
  if (!validated.success) {
    return { error: validated.error.issues };
  }

  const { data: product, error } = await supabase
    .from(TABLES.products)
    .insert([validated.data])
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/produits");
  return { product };
}

export async function updateProduct(data: z.infer<typeof productUpdateSchema>) {
  const validated = productUpdateSchema.safeParse(data);
  if (!validated.success) {
    return { error: validated.error.issues };
  }

  const { data: product, error } = await supabase
    .from(TABLES.products)
    .update(validated.data)
    .eq("id", validated.data.id)
    .select()
    .single();

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/produits");
  return { product };
}

export async function deleteProduct(id: string) {
  const { error } = await supabase
    .from(TABLES.products)
    .delete()
    .eq("id", id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/produits");
  return { success: true };
}