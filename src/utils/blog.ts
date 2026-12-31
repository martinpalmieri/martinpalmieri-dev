import { getCollection, type CollectionEntry } from "astro:content";
import type { Locale } from "../i18n";

export type Post = CollectionEntry<"blog">;

/** `en/some-post` is written in English and lives at /blog/some-post. */
export function postSlug(post: Post): string {
  return post.id.split("/").slice(1).join("/");
}

/** Newest first. Drafts are only visible while developing. */
export async function getPosts(locale: Locale): Promise<Post[]> {
  const posts = await getCollection(
    "blog",
    ({ id, data }) => id.startsWith(`${locale}/`) && (import.meta.env.DEV || !data.draft)
  );

  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

const formatters: Record<Locale, Intl.DateTimeFormat> = {
  en: new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
  es: new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }),
};

export function formatPostDate(date: Date, locale: Locale): string {
  return formatters[locale].format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
