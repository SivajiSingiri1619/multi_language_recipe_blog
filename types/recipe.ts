export type Recipe = {
  id: string;
  slug: string;
  title: string;
  description?: string;
  ingredients: string[];
  instructions: string[];
  featuredImage?: {
    url: string;
    alt: string;
  };
  videoUrl?: string | null;
  cuisine?: {
    title: string;
    slug: string;
  } | null;
  difficulty?: string | null;
  cookingTime?: number | null;
  tags?: { title: string }[];
  isFeatured: boolean;
  comments?: {
    name: string;
    message: string;
    date: string;
  }[];
};
