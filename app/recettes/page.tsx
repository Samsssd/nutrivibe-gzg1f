import RecipeList from "@/components/RecipeList";

export default function RecipesPage() {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Nos Recettes</h1>
        <RecipeList />
      </div>
    </main>
  );
}