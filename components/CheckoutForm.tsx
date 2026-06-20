"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/stores/useCartStore";
import { createOrder } from "@/app/actions/orders";

const CheckoutForm = () => {
  const { items, total, clearCart } = useCartStore();
  const router = useRouter();

  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    customer_address: "",
  });

  const [errors, setErrors] = useState({
    customer_name: "",
    customer_email: "",
    customer_address: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    let valid = true;
    const newErrors = { ...errors };

    if (!formData.customer_name.trim()) {
      newErrors.customer_name = "Le nom est requis";
      valid = false;
    } else {
      newErrors.customer_name = "";
    }

    if (!formData.customer_email.trim()) {
      newErrors.customer_email = "L'email est requis";
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customer_email)) {
      newErrors.customer_email = "L'email n'est pas valide";
      valid = false;
    } else {
      newErrors.customer_email = "";
    }

    if (!formData.customer_address.trim()) {
      newErrors.customer_address = "L'adresse est requise";
      valid = false;
    } else {
      newErrors.customer_address = "";
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      const orderItems = items.map((item) => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price,
      }));

      const orderData = {
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_address: formData.customer_address,
        total: total,
      };

      const result = await createOrder(orderData, orderItems);

      if (result.order) {
        clearCart();
        setSuccess(true);
        setTimeout(() => {
          router.push("/");
        }, 3000);
      } else {
        console.error("Erreur lors de la création de la commande:", result.error);
      }
    } catch (error) {
      console.error("Erreur inattendue:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Commande passée avec succès !
          </h2>
          <p className="text-gray-600 mb-6">
            Merci pour votre achat. Vous serez redirigé vers la page d'accueil.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Finaliser la commande
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="customer_name"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Nom complet
              </label>
              <input
                type="text"
                id="customer_name"
                name="customer_name"
                value={formData.customer_name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.customer_name ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.customer_name && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.customer_name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customer_email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Adresse email
              </label>
              <input
                type="email"
                id="customer_email"
                name="customer_email"
                value={formData.customer_email}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.customer_email ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.customer_email && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.customer_email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="customer_address"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Adresse de livraison
              </label>
              <textarea
                id="customer_address"
                name="customer_address"
                value={formData.customer_address}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, customer_address: e.target.value }))
                }
                rows={4}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-indigo-500 focus:border-indigo-500 ${
                  errors.customer_address ? "border-red-500" : "border-gray-300"
                }`}
              />
              {errors.customer_address && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.customer_address}
                </p>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Résumé de la commande
              </h3>
              <p className="text-gray-600">
                Total: {total.toFixed(2)} €
              </p>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-indigo-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-indigo-700 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Traitement..." : "Passer la commande"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;