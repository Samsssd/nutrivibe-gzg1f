export const TABLES = {
  products: "app_723e62_products",
  recipes: "app_723e62_recipes",
  orders: "app_723e62_orders",
  order_items: "app_723e62_order_items",
} as const;

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
  created_at: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string | null;
  ingredients: Array<{ name: string; quantity: string }>;
  instructions: string;
  prep_time: number | null;
  servings: number | null;
  image_url: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  status: string;
  total: number;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  price: number;
  created_at: string;
};