import type { GetStaticProps } from "next";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import Head from "next/head";
import RecipeCard from "@/components/RecipeCard";
import NewsletterForm from "@/components/NewsletterForm";
import { getFeaturedRecipes } from "@/lib/recipes";
import type { Recipe } from "@/types/recipe";

type HomeProps = {
  recipes: Recipe[];
};

export default function Home({ recipes }: HomeProps) {
  const { t } = useTranslation("common");

  return (
    <>
      <Head>
        <title>Recipe Blog - Delicious Recipes from Around the World</title>
        <meta name="description" content="Discover amazing recipes from different cuisines" />
      </Head>
      <div className="space-y-12">
        <section>
          <h1 className="text-4xl font-bold mb-6">{t("featured_recipes")}</h1>
          <div
            data-testid="featured-recipes"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </section>

        <section className="max-w-md mx-auto">
          <NewsletterForm />
        </section>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async ({ locale }) => {
  const recipes = await getFeaturedRecipes(locale || "en");

  return {
    props: {
      recipes,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};

