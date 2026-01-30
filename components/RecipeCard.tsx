import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import type { Recipe } from "@/types/recipe";

type RecipeCardProps = {
  recipe: Recipe;
};

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const router = useRouter();
  const { locale } = router;

  return (
    <Link
      href={`/recipes/${recipe.slug}`}
      locale={locale}
      data-testid="recipe-card"
      className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
    >
      {recipe.featuredImage && (
        <div className="relative w-full h-48">
          <Image
            src={recipe.featuredImage.url}
            alt={recipe.featuredImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="p-4">
        <h3 className="text-xl font-bold mb-2">{recipe.title}</h3>
        {recipe.description && (
          <p className="text-gray-600 text-sm mb-2 line-clamp-2">
            {recipe.description}
          </p>
        )}
        <div className="flex gap-4 text-xs text-gray-500 mt-2">
          {recipe.cookingTime && <span>⏱️ {recipe.cookingTime} min</span>}
          {recipe.difficulty && <span>📊 {recipe.difficulty}</span>}
          {recipe.cuisine && <span>🍴 {recipe.cuisine.title}</span>}
        </div>
      </div>
    </Link>
  );
}
