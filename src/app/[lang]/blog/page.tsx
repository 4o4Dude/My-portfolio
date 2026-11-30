import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Bar from "@/components/Bar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { getDict, hasLocale } from "@/i18n";
import { formatDate, readingMinutes, getPosts } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: "Blog",
    description: getDict(lang).blog.pageSub,
    alternates: { languages: { fr: "/fr/blog", en: "/en/blog" } },
  };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  const posts = await getPosts(lang);
  return (
    <>
      <Bar lang={lang} current={`/${lang}/blog`} />
      <main id="contenu">
        <header className="page-head">
          <h1>{d.blog.title}</h1>
          <p className="summary">{d.blog.pageSub}</p>
        </header>
        <section className="section blog-list" style={{ paddingTop: 0 }} aria-label={d.blog.title}>
          <Reveal as="ul" className="posts">
            {posts.map(({ slug, meta }) => (
              <li key={slug}>
                <Link href={`/${lang}/blog/${slug}`}>
                  <span className="post-when">
                    <time dateTime={meta.date}>{formatDate(meta.date, lang)}</time>
                    <span>
                      {readingMinutes(lang, slug)} {d.blog.minutes}
                    </span>
                  </span>
                  <div>
                    <h2 className="h3">{meta.title}</h2>
                    <p>{meta.summary}</p>
                  </div>
                  <span className="go">{d.blog.read} →</span>
                </Link>
              </li>
            ))}
          </Reveal>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
