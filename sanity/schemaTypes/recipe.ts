import { defineField, defineType } from "sanity";

export default defineType({
  name: "recipe",
  title: "Recipe",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "localeString" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title.en", maxLength: 96 },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "localeText",
    }),
    defineField({
      name: "ingredients",
      title: "Ingredients",
      type: "localeStringArray",
    }),
    defineField({
      name: "instructions",
      title: "Instructions",
      type: "localeStringArray",
    }),
    defineField({
      name: "featuredImage",
      title: "Featured image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "featuredImageAlt",
      title: "Featured image alt",
      type: "localeString",
    }),
    defineField({ name: "videoUrl", title: "Video URL", type: "url" }),
    defineField({
      name: "cuisine",
      title: "Cuisine",
      type: "reference",
      to: [{ type: "category" }],
    }),
    defineField({
      name: "difficulty",
      title: "Difficulty",
      type: "string",
      options: { list: ["Easy", "Medium", "Hard"] },
    }),
    defineField({
      name: "cookingTime",
      title: "Cooking time (minutes)",
      type: "number",
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "author" }],
    }),
    defineField({
      name: "isFeatured",
      title: "Is Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "comments",
      title: "Comments",
      type: "array",
      of: [{ type: "comment" }],
    }),
  ],
  preview: {
    select: {
      title: "title.en",
      media: "featuredImage",
    },
  },
});
