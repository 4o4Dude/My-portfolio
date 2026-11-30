import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/i18n";

export type ProjectMeta = {
  title: string;
  short: string;
  summary: string;
  year: string;
  context: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  repo?: string;
  order: number;
};

export type PostMeta = {
  title: string;
  summary: string;
  date: string;
  project?: string;
  tags?: string[];
};

function slugs(dir: string, lang: Locale) {
  return fs
    .readdirSync(path.join(process.cwd(), "content", dir, lang))
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export const loadProject = (lang: Locale, slug: string) => import(`@/../content/projets/${lang}/${slug}.mdx`);
export const loadPost = (lang: Locale, slug: string) => import(`@/../content/blog/${lang}/${slug}.mdx`);

export async function getProjects(lang: Locale) {
  const list = await Promise.all(
    slugs("projets", lang).map(async (slug) => ({ slug, meta: (await loadProject(lang, slug)).meta as ProjectMeta })),
  );
  return list.sort((a, b) => a.meta.order - b.meta.order);
}

export async function getPosts(lang: Locale) {
  const list = await Promise.all(
    slugs("blog", lang).map(async (slug) => ({ slug, meta: (await loadPost(lang, slug)).meta as PostMeta })),
  );
  return list.sort((a, b) => b.meta.date.localeCompare(a.meta.date));
}

// Temps de lecture : mots du texte (hors bloc meta), à 200 mots par minute.
export function readingMinutes(lang: Locale, slug: string) {
  const raw = fs.readFileSync(path.join(process.cwd(), "content", "blog", lang, `${slug}.mdx`), "utf8");
  const body = raw.replace(/^export const meta = \{[\s\S]*?\n\};\n/, "");
  const words = body.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export const projectSlugs = (lang: Locale) => slugs("projets", lang);
export const postSlugs = (lang: Locale) => slugs("blog", lang);

export function formatDate(iso: string, lang: Locale) {
  return new Date(iso).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
