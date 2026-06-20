"use server";

import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { orderInsertSchema, orderItemInsertSchema } from "@/lib/schemas/order";
import { revalidatePath } from "next/cache";

export async function createOrder(data: z.infer<typeof orderInsertSchema>, items: z.infer<typeof orderItemInsertSchema>[]) {
  const validatedOrder = orderInsertSchema.safeParse(data);
  if (!validatedOrder.success) {
    return { error: validatedOrder.error.issues };
  }

  const validatedItems = z.array(orderItemInsertSchema).safeParse(items);
  if (!validatedItems.success) {
    return { error: validatedItems.error.issues };
  }

  const { data: order, error: orderError } = await supabase
    .from(TABLES.orders)
    .insert([validatedOrder.data])
    .select()
    .single();

  if (orderError) {
    return { error: orderError.message };
  }

  const itemsWithOrderId = validatedItems.data.map((item) => ({
    ...item,
    order_id: order.id,
  }));

  const { error: itemsError } = await supabase
    .from(TABLES.order_items)
    .insert(itemsWithOrderId);

  if (itemsError) {
    return { error: itemsError.message };
  }

  revalidatePath("/commande");
  return { order };
}