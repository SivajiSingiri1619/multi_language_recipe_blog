type LocalizedString = {
  en: string;
  es: string;
  fr: string;
};

type LocalizedStringArray = {
  en: string[];
  es: string[];
  fr: string[];
};

type LocalizedRecipe = {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  ingredients: LocalizedStringArray;
  instructions: LocalizedStringArray;
  featuredImage: {
    url: string;
    alt: LocalizedString;
  };
  videoUrl?: string;
  cuisine: {
    title: LocalizedString;
    slug: string;
  };
  difficulty: string;
  cookingTime: number;
  tags: LocalizedString[];
  isFeatured: boolean;
  comments: {
    name: string;
    message: LocalizedString;
    date: string;
  }[];
};

const recipes: LocalizedRecipe[] = [
  {
    id: "mock-paella",
    slug: "classic-spanish-paella",
    title: {
      en: "Classic Spanish Paella",
      es: "Paella Española Clásica",
      fr: "Paella Espagnole Classique",
    },
    description: {
      en: "A vibrant rice dish with saffron, seafood, and smoky paprika.",
      es: "Un plato de arroz vibrante con azafrán, mariscos y pimentón ahumado.",
      fr: "Un plat de riz éclatant au safran, fruits de mer et paprika fumé.",
    },
    ingredients: {
      en: [
        "2 cups paella rice",
        "1 tsp saffron threads",
        "1 lb mixed seafood",
        "1 red bell pepper",
        "3 cloves garlic",
      ],
      es: [
        "2 tazas de arroz para paella",
        "1 cdita de hebras de azafrán",
        "450 g de mariscos mixtos",
        "1 pimiento rojo",
        "3 dientes de ajo",
      ],
      fr: [
        "2 tasses de riz à paella",
        "1 c. à café de safran",
        "450 g de fruits de mer",
        "1 poivron rouge",
        "3 gousses d'ail",
      ],
    },
    instructions: {
      en: [
        "Bloom saffron in warm stock.",
        "Sauté peppers and garlic in olive oil.",
        "Add rice and paprika; toast briefly.",
        "Pour stock and simmer without stirring.",
        "Add seafood and cook until done.",
      ],
      es: [
        "Hidrata el azafrán en caldo tibio.",
        "Sofríe pimientos y ajo en aceite de oliva.",
        "Añade arroz y pimentón; tuesta brevemente.",
        "Vierte el caldo y cocina sin remover.",
        "Agrega los mariscos y cocina hasta que estén listos.",
      ],
      fr: [
        "Infusez le safran dans un bouillon tiède.",
        "Faites revenir poivron et ail dans l'huile d'olive.",
        "Ajoutez le riz et le paprika; faites toaster.",
        "Versez le bouillon et laissez mijoter sans remuer.",
        "Ajoutez les fruits de mer et cuisez jusqu'à cuisson.",
      ],
    },
    featuredImage: {
      url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600&auto=format&fit=crop",
      alt: {
        en: "Paella in a pan",
        es: "Paella en una paellera",
        fr: "Paella dans une poêle",
      },
    },
    videoUrl: "https://www.youtube.com/watch?v=5VGwVQ4vQvQ",
    cuisine: {
      title: {
        en: "Spanish",
        es: "Española",
        fr: "Espagnole",
      },
      slug: "spanish",
    },
    difficulty: "Medium",
    cookingTime: 50,
    tags: [
      { en: "Seafood", es: "Mariscos", fr: "Fruits de mer" },
      { en: "Rice", es: "Arroz", fr: "Riz" },
    ],
    isFeatured: true,
    comments: [
      {
        name: "Ana",
        message: {
          en: "Perfect for family dinners!",
          es: "¡Perfecta para cenas familiares!",
          fr: "Parfaite pour les dîners en famille !",
        },
        date: "2026-01-15",
      },
    ],
  },
  {
    id: "mock-ratatouille",
    slug: "rustic-ratatouille",
    title: {
      en: "Rustic Ratatouille",
      es: "Ratatouille Rústico",
      fr: "Ratatouille Rustique",
    },
    description: {
      en: "A cozy Provençal stew packed with summer vegetables.",
      es: "Un guiso provenzal lleno de verduras de verano.",
      fr: "Un ragoût provençal rempli de légumes d'été.",
    },
    ingredients: {
      en: ["1 eggplant", "2 zucchinis", "4 tomatoes", "1 onion", "Herbs"],
      es: ["1 berenjena", "2 calabacines", "4 tomates", "1 cebolla", "Hierbas"],
      fr: ["1 aubergine", "2 courgettes", "4 tomates", "1 oignon", "Herbes"],
    },
    instructions: {
      en: [
        "Slice vegetables evenly.",
        "Layer in a baking dish.",
        "Drizzle olive oil and herbs.",
        "Bake until tender and caramelized.",
      ],
      es: [
        "Corta las verduras de forma uniforme.",
        "Colócalas en una fuente.",
        "Rocía aceite de oliva y hierbas.",
        "Hornea hasta que estén tiernas.",
      ],
      fr: [
        "Tranchez les légumes uniformément.",
        "Disposez-les dans un plat.",
        "Arrosez d'huile d'olive et d'herbes.",
        "Faites cuire jusqu'à tendreté.",
      ],
    },
    featuredImage: {
      url: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1600&auto=format&fit=crop",
      alt: {
        en: "Ratatouille in a baking dish",
        es: "Ratatouille en una fuente",
        fr: "Ratatouille dans un plat",
      },
    },
    videoUrl: "https://www.youtube.com/watch?v=Qj1x4mQG2lY",
    cuisine: {
      title: {
        en: "French",
        es: "Francesa",
        fr: "Française",
      },
      slug: "french",
    },
    difficulty: "Easy",
    cookingTime: 40,
    tags: [{ en: "Vegetarian", es: "Vegetariano", fr: "Végétarien" }],
    isFeatured: true,
    comments: [
      {
        name: "Pierre",
        message: {
          en: "Loved the herb aroma.",
          es: "Me encantó el aroma de las hierbas.",
          fr: "J'ai adoré l'arôme des herbes.",
        },
        date: "2026-01-20",
      },
    ],
  },
];

export type MockLocale = "en" | "es" | "fr";

function pickLocale<T extends LocalizedString>(value: T, locale: MockLocale) {
  return value[locale] || value.en;
}

function pickLocaleArray(value: LocalizedStringArray, locale: MockLocale) {
  return value[locale] || value.en;
}

export function getMockRecipes(locale: MockLocale) {
  return recipes.map((recipe) => ({
    id: recipe.id,
    slug: recipe.slug,
    title: pickLocale(recipe.title, locale),
    description: pickLocale(recipe.description, locale),
    ingredients: pickLocaleArray(recipe.ingredients, locale),
    instructions: pickLocaleArray(recipe.instructions, locale),
    featuredImage: {
      url: recipe.featuredImage.url,
      alt: pickLocale(recipe.featuredImage.alt, locale),
    },
    videoUrl: recipe.videoUrl,
    cuisine: {
      title: pickLocale(recipe.cuisine.title, locale),
      slug: recipe.cuisine.slug,
    },
    difficulty: recipe.difficulty,
    cookingTime: recipe.cookingTime,
    tags: recipe.tags.map((tag) => ({ title: pickLocale(tag, locale) })),
    isFeatured: recipe.isFeatured,
    comments: recipe.comments.map((comment) => ({
      name: comment.name,
      message: pickLocale(comment.message, locale),
      date: comment.date,
    })),
  }));
}

export function getMockRecipeBySlug(locale: MockLocale, slug: string) {
  const recipe = recipes.find((item) => item.slug === slug);
  if (!recipe) return null;
  return {
    id: recipe.id,
    slug: recipe.slug,
    title: pickLocale(recipe.title, locale),
    description: pickLocale(recipe.description, locale),
    ingredients: pickLocaleArray(recipe.ingredients, locale),
    instructions: pickLocaleArray(recipe.instructions, locale),
    featuredImage: {
      url: recipe.featuredImage.url,
      alt: pickLocale(recipe.featuredImage.alt, locale),
    },
    videoUrl: recipe.videoUrl,
    cuisine: {
      title: pickLocale(recipe.cuisine.title, locale),
      slug: recipe.cuisine.slug,
    },
    difficulty: recipe.difficulty,
    cookingTime: recipe.cookingTime,
    tags: recipe.tags.map((tag) => ({ title: pickLocale(tag, locale) })),
    isFeatured: recipe.isFeatured,
    comments: recipe.comments.map((comment) => ({
      name: comment.name,
      message: pickLocale(comment.message, locale),
      date: comment.date,
    })),
  };
}

export function getMockSlugs() {
  return recipes.map((recipe) => recipe.slug);
}
