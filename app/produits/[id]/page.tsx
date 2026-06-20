import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

async function fetchProduct(id: string) {
  const { data, error } = await supabase
    .from(TABLES.products)
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  return data;
}

export default async function ProductDetailPage({ params }: {
  params: { id: string };
}) {
  const { id } = params;
  const product = await fetchProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ProductDetail product={product} />
      </div>
    </main>
  );
}