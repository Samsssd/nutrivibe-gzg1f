-- Create the products table
CREATE TABLE IF NOT EXISTS public.app_723e62_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  stock integer NOT NULL DEFAULT 0,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create the recipes table
CREATE TABLE IF NOT EXISTS public.app_723e62_recipes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  ingredients jsonb NOT NULL,
  instructions text NOT NULL,
  prep_time integer,
  servings integer,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create the orders table
CREATE TABLE IF NOT EXISTS public.app_723e62_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_address text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  total numeric NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Create the order_items table
CREATE TABLE IF NOT EXISTS public.app_723e62_order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES public.app_723e62_orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.app_723e62_products(id) ON DELETE SET NULL,
  quantity integer NOT NULL,
  price numeric NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Grant permissions to anon and authenticated roles
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO anon, authenticated;

-- Enable Row Level Security (RLS) on all tables
ALTER TABLE public.app_723e62_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_723e62_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_723e62_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_723e62_order_items ENABLE ROW LEVEL SECURITY;

-- Create permissive policies for all tables
DROP POLICY IF EXISTS full_access_products ON public.app_723e62_products;
CREATE POLICY full_access_products ON public.app_723e62_products FOR ALL USING (true);

DROP POLICY IF EXISTS full_access_recipes ON public.app_723e62_recipes;
CREATE POLICY full_access_recipes ON public.app_723e62_recipes FOR ALL USING (true);

DROP POLICY IF EXISTS full_access_orders ON public.app_723e62_orders;
CREATE POLICY full_access_orders ON public.app_723e62_orders FOR ALL USING (true);

DROP POLICY IF EXISTS full_access_order_items ON public.app_723e62_order_items;
CREATE POLICY full_access_order_items ON public.app_723e62_order_items FOR ALL USING (true);