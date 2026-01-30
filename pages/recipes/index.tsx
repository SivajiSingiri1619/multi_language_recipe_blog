import type { GetStaticProps } from "next";
import { useState, useMemo } from "react";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Head from "next/head";
import RecipeCard from "@/components/RecipeCard";
import { getAllRecipes } from "@/lib/recipes";
import type { Recipe } from "@/types/recipe";

type RecipesPageProps = {
  recipes: Recipe[];
};

export default function RecipesPage({ recipes }: RecipesPageProps) {
  const { t } = useTranslation("common");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>();
    recipes.forEach((recipe) => {
      if (recipe.cuisine?.title) uniqueCategories.add(recipe.cuisine.title);
    });
    return Array.from(uniqueCategories).sort();
  }, [recipes]);

  const filteredRecipes = useMemo(() => {
    return recipes.filter((recipe) => {
      const matchesSearch = recipe.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesCategory =
        !categoryFilter || recipe.cuisine?.title === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [recipes, search, categoryFilter]);

  return (
    <>
      <Head>
        <title>All Recipes - Recipe Blog</title>
        <meta name="description" content="Browse all our delicious recipes" />
      </Head>
      <div className="space-y-6">
        <h1 className="text-4xl font-bold">{t("all_recipes")}</h1>

        <div className="flex gap-4 flex-wrap">
          <input
            data-testid="search-input"
            type="text"
            placeholder={t("search_placeholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            data-testid="category-filter"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">{t("category_all")}</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <p className="text-gray-500 text-center py-12">No recipes found.</p>
        )}
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const recipes = await getAllRecipes(locale || "en");

  return {
    props: {
      recipes,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};
