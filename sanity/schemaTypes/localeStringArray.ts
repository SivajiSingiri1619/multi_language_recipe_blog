import { defineField, defineType } from "sanity";

export default defineType({
  name: "localeStringArray",
  title: "Localized list of strings",
  type: "object",
  fields: [
    defineField({
      name: "en",
      title: "English",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "es",
      title: "Spanish",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "fr",
      title: "French",
      type: "array",
      of: [{ type: "string" }],
    }),
  ],
});
