import Cart from "@/components/Cart";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Votre Panier</h1>
        <Cart />
      </div>
    </main>
  );
}