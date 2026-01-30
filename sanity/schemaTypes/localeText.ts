import { defineField, defineType } from "sanity";

export default defineType({
  name: "localeText",
  title: "Localized text",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text" }),
    defineField({ name: "es", title: "Spanish", type: "text" }),
    defineField({ name: "fr", title: "French", type: "text" }),
  ],
});
