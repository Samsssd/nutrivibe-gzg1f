import { notFound } from "next/navigation";
import RecipeDetail from "@/components/RecipeDetail";
import { supabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

async function fetchRecipe(id: string) {
  const { data, error } = await supabase
    .from(TABLES.recipes)
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching recipe:", error);
    return null;
  }

  return data;
}

export default async function RecipeDetailPage({ params }: { params: { id: string } }) {
  const { id } = await params;
  const recipe = await fetchRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <RecipeDetail recipe={recipe} />
      </div>
    </main>
  );
}