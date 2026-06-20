"use client";

import { useCartStore } from "@/lib/stores/useCartStore";
import { useRouter } from "next/navigation";

const Cart = () => {
  const { items, total, removeFromCart, clearCart } = useCartStore();
  const router = useRouter();

  const handleCheckout = () => {
    router.push("/commande");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Votre panier est vide
          </h2>
          <p className="text-gray-600 mb-6">
            Ajoutez des produits pour commencer votre commande.
          </p>
          <a
            href="/produits"
            className="inline-block bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            Voir les produits
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Votre panier
          </h2>
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.product.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center">
                  {item.product.image_url && (
                    <img
                      src={item.product.image_url}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-md mr-4"
                    />
                  )}
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-600">
                      Quantité: {item.quantity}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-gray-800 mr-4">
                    {(item.product.price * item.quantity).toFixed(2)} €
                  </span>
                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <span className="text-xl font-bold text-gray-800">
              Total: {total.toFixed(2)} €
            </span>
            <button
              onClick={clearCart}
              className="text-gray-600 hover:text-gray-800"
            >
              Vider le panier
            </button>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-200"
          >
            Passer à la caisse
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;