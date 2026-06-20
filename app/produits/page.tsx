import { ProductList } from "@/components/ProductList";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          Nos Produits
        </h1>
        <ProductList />
      </div>
    </main>
  );
}