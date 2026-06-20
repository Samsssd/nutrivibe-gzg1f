import { z } from "zod";

export const productInsertSchema = z.object({
  name: z.string().min(1, "Le nom est obligatoire"),
  price: z.number().positive("Le prix doit être positif"),
  stock: z.number().nonnegative("Le stock ne peut pas être négatif"),
  description: z.string().optional(),
  image_url: z.string().url("L'URL de l'image doit être valide").optional(),
});

export const productUpdateSchema = z.object({
  id: z.string().uuid("L'ID doit être un UUID valide"),
  name: z.string().min(1, "Le nom est obligatoire").optional(),
  price: z.number().positive("Le prix doit être positif").optional(),
  stock: z.number().nonnegative("Le stock ne peut pas être négatif").optional(),
  description: z.string().optional(),
  image_url: z.string().url("L'URL de l'image doit être valide").optional(),
});

export type ProductInsert = z.infer<typeof productInsertSchema>;
export type ProductUpdate = z.infer<typeof productUpdateSchema>;
export type Product = ProductInsert & { id: string; created_at: string; };