import type { GetStaticPaths, GetStaticProps } from "next";
import Image from "next/image";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import { useTranslation } from "next-i18next";
import SocialShare from "@/components/SocialShare";
import { getAllRecipeSlugs, getRecipeBySlug } from "@/lib/recipes";
import type { Recipe } from "@/types/recipe";

type RecipeDetailPageProps = {
  recipe: Recipe;
  fullUrl: string;
};

export default function RecipeDetailPage({ recipe, fullUrl }: RecipeDetailPageProps) {
  const { t } = useTranslation("common");

  return (
    <>
      <Head>
        <title>{`${recipe.title} - Recipe Blog`}</title>
        <meta name="description" content={recipe.description} />
        <meta property="og:title" content={recipe.title} />
        <meta property="og:description" content={recipe.description} />
        {recipe.featuredImage && (
          <meta property="og:image" content={recipe.featuredImage.url} />
        )}
      </Head>

      <article className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 data-testid="recipe-title" className="text-4xl font-bold mb-4">
            {recipe.title}
          </h1>
          {recipe.description && (
            <p className="text-lg text-gray-600 mb-4">{recipe.description}</p>
          )}
          <div className="flex gap-6 text-sm text-gray-600 mb-6">
            {recipe.cookingTime && <span>⏱️ {recipe.cookingTime} min</span>}
            {recipe.difficulty && <span>📊 {recipe.difficulty}</span>}
            {recipe.cuisine && <span>🍴 {recipe.cuisine.title}</span>}
          </div>
        </header>

        {recipe.featuredImage && (
          <div className="relative w-full h-96 rounded-lg overflow-hidden">
            <Image
              src={recipe.featuredImage.url}
              alt={recipe.featuredImage.alt}
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <SocialShare url={fullUrl} title={recipe.title} />

        {recipe.videoUrl && (
          <div className="print:hidden">
            <h2 className="text-2xl font-bold mb-4">Video</h2>
            <div className="aspect-video">
              <iframe
                src={recipe.videoUrl.replace("watch?v=", "embed/")}
                className="w-full h-full"
                allowFullScreen
                title="Recipe video"
              />
            </div>
          </div>
        )}

        <section>
          <h2 data-testid="ingredients-heading" className="text-2xl font-bold mb-4">
            {t("ingredients_heading")}
          </h2>
          <ul data-testid="recipe-ingredients" className="list-disc list-inside space-y-2">
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index} className="text-gray-700">
                {ingredient}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">{t("instructions_heading")}</h2>
          <ol data-testid="recipe-instructions" className="list-decimal list-inside space-y-3">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="text-gray-700">
                {instruction}
              </li>
            ))}
          </ol>
        </section>

        {recipe.tags && recipe.tags.length > 0 && (
          <section className="flex gap-2 flex-wrap">
            {recipe.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm"
              >
                {tag.title}
              </span>
            ))}
          </section>
        )}

        {recipe.comments && recipe.comments.length > 0 && (
          <section className="print:hidden" data-testid="comments-list">
            <h2 className="text-2xl font-bold mb-4">{t("comments_heading")}</h2>
            <div className="space-y-4">
              {recipe.comments.map((comment, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <p className="font-semibold text-gray-800">{comment.name}</p>
                  <p className="text-gray-600 text-sm mt-1">{comment.message}</p>
                  {comment.date && (
                    <p className="text-gray-400 text-xs mt-2">{comment.date}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async ({ locales }) => {
  const slugs = await getAllRecipeSlugs();

  const paths = slugs.flatMap((slug) =>
    (locales || ["en"]).map((locale) => ({
      params: { slug },
      locale,
    }))
  );

  return {
    paths,
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps = async ({ params, locale }) => {
  const slug = params?.slug as string;
  const recipe = await getRecipeBySlug(locale || "en", slug);

  if (!recipe) {
    return { notFound: true };
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const fullUrl = `${baseUrl}/${locale}/recipes/${slug}`;

  return {
    props: {
      recipe,
      fullUrl,
      ...(await serverSideTranslations(locale || "en", ["common"])),
    },
    revalidate: 60,
  };
};
