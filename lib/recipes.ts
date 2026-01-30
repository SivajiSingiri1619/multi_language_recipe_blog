import type { Recipe } from "@/types/recipe";
import { sanityClient, isSanityConfigured } from "@/lib/sanityClient";
import { getImageUrl } from "@/lib/sanityImage";
import {
  getMockRecipeBySlug,
  getMockRecipes,
  getMockSlugs,
  type MockLocale,
} from "@/lib/mockData";

const recipeProjection = `{
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "description": coalesce(description[$locale], description.en),
  "ingredients": coalesce(ingredients[$locale], ingredients.en),
  "instructions": coalesce(instructions[$locale], instructions.en),
  "featuredImage": featuredImage,
  "featuredImageAlt": coalesce(featuredImageAlt[$locale], featuredImageAlt.en),
  "videoUrl": videoUrl,
  "cuisine": cuisine->{"title": coalesce(title[$locale], title.en), "slug": slug.current},
  "difficulty": difficulty,
  "cookingTime": cookingTime,
  "tags": tags[]->{"title": coalesce(title[$locale], title.en)},
  "isFeatured": isFeatured,
  "comments": comments[]{
    name,
    "message": coalesce(message[$locale], message.en),
    createdAt
  }
}`;

function normalizeSanityRecipe(data: any): Recipe {
  return {
    id: data._id,
    slug: data.slug,
    title: data.title ?? "",
    description: data.description ?? "",
    ingredients: data.ingredients ?? [],
    instructions: data.instructions ?? [],
    featuredImage: data.featuredImage
      ? {
          url: getImageUrl(data.featuredImage) || "",
          alt: data.featuredImageAlt || data.title || "",
        }
      : undefined,
    videoUrl: data.videoUrl ?? null,
    cuisine: data.cuisine ?? null,
    difficulty: data.difficulty ?? null,
    cookingTime: data.cookingTime ?? null,
    tags: data.tags ?? [],
    isFeatured: Boolean(data.isFeatured),
    comments: (data.comments || []).map((comment: any) => ({
      name: comment?.name || "",
      message: comment?.message || "",
      date: comment?.createdAt || "",
    })),
  };
}

export async function getFeaturedRecipes(locale: string): Promise<Recipe[]> {
  if (!isSanityConfigured || !sanityClient) {
    return getMockRecipes(locale as MockLocale).filter((recipe) => recipe.isFeatured);
  }

  const query = `*[_type == "recipe" && isFeatured == true] ${recipeProjection}`;
  const results = await sanityClient.fetch(query, { locale });
  return results.map(normalizeSanityRecipe);
}

export async function getAllRecipes(locale: string): Promise<Recipe[]> {
  if (!isSanityConfigured || !sanityClient) {
    return getMockRecipes(locale as MockLocale);
  }

  const query = `*[_type == "recipe"] | order(_createdAt desc) ${recipeProjection}`;
  const results = await sanityClient.fetch(query, { locale });
  return results.map(normalizeSanityRecipe);
}

export async function getRecipeBySlug(
  locale: string,
  slug: string
): Promise<Recipe | null> {
  if (!isSanityConfigured || !sanityClient) {
    return getMockRecipeBySlug(locale as MockLocale, slug);
  }

  const query = `*[_type == "recipe" && slug.current == $slug][0] ${recipeProjection}`;
  const result = await sanityClient.fetch(query, { slug, locale });
  return result ? normalizeSanityRecipe(result) : null;
}

export async function getAllRecipeSlugs(): Promise<string[]> {
  if (!isSanityConfigured || !sanityClient) {
    return getMockSlugs();
  }

  const query = `*[_type == "recipe" && defined(slug.current)][].slug.current`;
  return sanityClient.fetch(query);
}
