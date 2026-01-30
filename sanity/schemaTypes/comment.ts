import { defineField, defineType } from "sanity";

export default defineType({
  name: "comment",
  title: "Comment",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string" }),
    defineField({ name: "message", title: "Message", type: "localeText" }),
    defineField({ name: "createdAt", title: "Created at", type: "datetime" }),
  ],
});
