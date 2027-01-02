import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
  loader: glob({ pattern: "{en,es}/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      /** Drafts show up in `npm run dev` and are left out of the real build. */
      draft: z.boolean().default(false),
      /** The picture people see when the post is shared. */
      cover: image().optional(),
      /** YouTube video ID for the trailer in the post's language. */
      trailer: z.string().regex(/^[\w-]{11}$/).optional(),
    }),
});

export const collections = { blog };
