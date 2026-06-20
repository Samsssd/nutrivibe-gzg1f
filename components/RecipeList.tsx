"use client";

import { useRecipesStore } from "@/lib/stores/useRecipesStore";
import { useEffect } from "react";
import { Loader2 } from "lucide-react";

const RecipeList = () => {
  const { items, loading, error, fetchRecipes } = useRecipesStore();

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin h-8 w-8 text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 text-center py-8">
        Erreur: {error}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-gray-500 text-center py-8">
        Aucune recette trouvée.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map((recipe) => (
        <div
          key={recipe.id}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
        >
          {recipe.image_url && (
            <img
              src={recipe.image_url}
              alt={recipe.title}
              className="w-full h-48 object-cover"
            />
          )}
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800">{recipe.title}</h3>
            <div className="flex items-center text-gray-600 mt-2">
              {recipe.prep_time && (
                <span className="mr-4">⏱ {recipe.prep_time} min</span>
              )}
              {recipe.servings && (
                <span>🍽 {recipe.servings} portions</span>
              )}
            </div>
            <p className="text-gray-500 mt-2 line-clamp-2">
              {recipe.description}
            </p>
            <a
              href={`/recettes/${recipe.id}`}
              className="inline-block mt-4 text-indigo-600 font-semibold hover:text-indigo-800"
            >
              Voir la recette
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecipeList;