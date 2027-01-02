import type { Locale } from "./ui";

export type { Locale, UI } from "./ui";
export { t, ui } from "./ui";

export const locales = ["en", "es"] as const;
export const defaultLocale: Locale = "en";

export function homePath(locale: Locale): string {
  return locale === "en" ? "/" : "/es";
}

export function cvPath(locale: Locale): string {
  return locale === "en" ? "/cv" : "/es/cv";
}

export function gamesPath(locale: Locale): string {
  return locale === "en" ? "/games" : "/es/games";
}

const pagePaths = { home: homePath, cv: cvPath, games: gamesPath };

export function blogPath(locale: Locale, slug?: string): string {
  const base = locale === "en" ? "/blog" : "/es/blog";
  return slug ? `${base}/${slug}` : base;
}

export function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname || "/";
}

function pairedPage(path: string) {
  return Object.values(pagePaths).find(page => page("en") === path || page("es") === path);
}

export function hasLocalePair(pathname: string): boolean {
  const path = normalizePath(pathname);
  return isBlogPath(path) || Boolean(pairedPage(path));
}

/** Every post is written in both languages, under the same slug. */
function isBlogPath(path: string): boolean {
  return /^(\/es)?\/blog(\/|$)/.test(path);
}

export function switchLocalePath(pathname: string, target: Locale): string {
  const path = normalizePath(pathname);

  const page = pairedPage(path);
  if (page) return page(target);

  if (isBlogPath(path)) {
    const page = path.replace(/^\/es/, "");
    return target === "en" ? page : `/es${page}`;
  }

  return target === "en" ? "/" : path;
}

export function blogAlternates(slug?: string): { hreflang: string; href: string }[] {
  return [
    { hreflang: "en", href: blogPath("en", slug) },
    { hreflang: "es", href: blogPath("es", slug) },
    { hreflang: "x-default", href: blogPath("en", slug) },
  ];
}

export function hreflangAlternates(page: keyof typeof pagePaths): { hreflang: string; href: string }[] {
  const path = pagePaths[page];

  return [
    { hreflang: "en", href: path("en") },
    { hreflang: "es", href: path("es") },
    { hreflang: "x-default", href: path("en") },
  ];
}
