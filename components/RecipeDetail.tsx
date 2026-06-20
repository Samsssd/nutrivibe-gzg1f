"use client";

import { Recipe } from "@/lib/supabase/tables";

const RecipeDetail = ({ recipe }: { recipe: Recipe }) => {
  if (!recipe) {
    return (
      <div className="text-gray-500 text-center py-8">
        Recette non trouvée.
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {recipe.image_url && (
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="w-full h-96 object-cover"
          />
        )}
        <div className="p-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {recipe.title}
          </h1>
          <div className="flex items-center text-gray-600 mb-4">
            {recipe.prep_time && (
              <span className="mr-4">⏱ {recipe.prep_time} min</span>
            )}
            {recipe.servings && (
              <span>🍽 {recipe.servings} portions</span>
            )}
          </div>
          {recipe.description && (
            <p className="text-gray-700 mb-6">{recipe.description}</p>
          )}

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Ingrédients
            </h2>
            <ul className="list-disc list-inside text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="mb-1">
                  {ingredient.name} - {ingredient.quantity}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Instructions
            </h2>
            <p className="text-gray-700 whitespace-pre-line">
              {recipe.instructions}
            </p>
          </div>

          <a
            href="/recettes"
            className="inline-block text-indigo-600 font-semibold hover:text-indigo-800"
          >
            ← Retour aux recettes
          </a>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;