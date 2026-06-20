import { z } from "zod";

export const orderInsertSchema = z.object({
  customer_name: z.string().min(1, "Le nom du client est obligatoire"),
  customer_email: z.string().email("L'email doit être valide"),
  customer_address: z.string().min(1, "L'adresse est obligatoire"),
  total: z.number().positive("Le total doit être positif"),
});

export const orderItemInsertSchema = z.object({
  product_id: z.string().uuid("L'ID du produit doit être un UUID valide"),
  quantity: z.number().positive("La quantité doit être positive"),
  price: z.number().positive("Le prix doit être positif"),
});

export type OrderInsert = z.infer<typeof orderInsertSchema>;
export type OrderItemInsert = z.infer<typeof orderItemInsertSchema>;