import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Bar from "@/components/Bar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getDict, hasLocale, locales } from "@/i18n";
import { formatDate, loadPost, loadProject, postSlugs, readingMinutes, type PostMeta, type ProjectMeta } from "@/lib/content";

export function generateStaticParams() {
  return locales.flatMap((lang) => postSlugs(lang).map((slug) => ({ lang, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = (await loadPost(lang, slug)) as { meta: PostMeta };
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { languages: { fr: `/fr/blog/${slug}`, en: `/en/blog/${slug}` } },
  };
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  const mod = await loadPost(lang, slug);
  const Body = mod.default;
  const meta = mod.meta as PostMeta;
  const project = meta.project ? ((await loadProject(lang, meta.project)).meta as ProjectMeta) : null;

  return (
    <>
      <Bar lang={lang} current={`/${lang}/blog`} />
      <main id="contenu">
        <header className="page-head post-head">
          <h1>{meta.title}</h1>
          <p className="summary">{meta.summary}</p>
          <p className="post-meta">
            <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time> · {readingMinutes(lang, slug)}{" "}
            {d.blog.minutes}
          </p>
        </header>
        <article className="prose post-body">
          <Reveal>
            <Body />
          </Reveal>
          <aside aria-label={d.blog.brief}>
            <div>
              <span>{d.blog.published}</span>
              <b>
                <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time>
              </b>
            </div>
            {project && meta.project && (
              <div>
                <span>{d.blog.related}</span>
                <Link className="link" href={`/${lang}/projets/${meta.project}`}>
                  {project.title}
                </Link>
              </div>
            )}
            {meta.tags && meta.tags.length > 0 && (
              <div>
                <span>{d.blog.tags}</span>
                <b>{meta.tags.join(", ")}</b>
              </div>
            )}
            <Link className="link" href={`/${lang}/blog`}>
              {d.blog.all}
            </Link>
          </aside>
        </article>
        <nav className="next" aria-label={d.blog.all}>
          <Link href={`/${lang}/blog`}>
            <b>{d.blog.allArrow}</b>
          </Link>
        </nav>
      </main>
      <Footer lang={lang} />
    </>
  );
}
