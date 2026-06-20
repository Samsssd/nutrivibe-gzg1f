"use client";

import { useCartStore } from "@/lib/stores/useCartStore";
import { Loader2, ShoppingBag } from "lucide-react";

const ProductDetail = ({ product }: { product: any }) => {
  const { addToCart } = useCartStore();

  if (!product) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-8 w-8 text-indigo-600" />
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {product.image_url && (
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full h-80 object-cover"
        />
      )}
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
        <p className="text-xl text-indigo-600 font-semibold mt-2">${product.price}</p>
        <p className="text-gray-600 mt-4">{product.description}</p>
        <p className="text-gray-500 mt-2">Stock: {product.stock}</p>
        <div className="mt-6">
          <button
            onClick={handleAddToCart}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center"
          >
            <ShoppingBag size={20} className="mr-2" />
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;