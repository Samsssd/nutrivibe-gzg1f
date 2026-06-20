import { z } from "zod";

export const recipeInsertSchema = z.object({
  title: z.string().min(1, "Le titre est obligatoire"),
  ingredients: z.array(
    z.object({
      name: z.string().min(1, "Le nom de l'ingrédient est obligatoire"),
      quantity: z.string().min(1, "La quantité est obligatoire"),
    })
  ).min(1, "Au moins un ingrédient est requis"),
  instructions: z.string().min(1, "Les instructions sont obligatoires"),
  description: z.string().optional(),
  prep_time: z.number().positive("Le temps de préparation doit être positif").optional(),
  servings: z.number().positive("Le nombre de portions doit être positif").optional(),
  image_url: z.string().url("L'URL de l'image doit être valide").optional(),
});

export const recipeUpdateSchema = z.object({
  id: z.string().uuid("L'ID doit être un UUID valide"),
  title: z.string().min(1, "Le titre est obligatoire").optional(),
  ingredients: z.array(
    z.object({
      name: z.string().min(1, "Le nom de l'ingrédient est obligatoire"),
      quantity: z.string().min(1, "La quantité est obligatoire"),
    })
  ).min(1, "Au moins un ingrédient est requis").optional(),
  instructions: z.string().min(1, "Les instructions sont obligatoires").optional(),
  description: z.string().optional(),
  prep_time: z.number().positive("Le temps de préparation doit être positif").optional(),
  servings: z.number().positive("Le nombre de portions doit être positif").optional(),
  image_url: z.string().url("L'URL de l'image doit être valide").optional(),
});

export type RecipeInsert = z.infer<typeof recipeInsertSchema>;
export type RecipeUpdate = z.infer<typeof recipeUpdateSchema>;
export type Recipe = RecipeInsert & { id: string; created_at: string; };