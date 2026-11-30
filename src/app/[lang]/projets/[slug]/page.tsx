import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Bar from "@/components/Bar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import Cover, { hasCover } from "@/components/Covers";
import { getDict, hasLocale, locales } from "@/i18n";
import { getProjects, loadProject, projectSlugs, type ProjectMeta } from "@/lib/content";

export function generateStaticParams() {
  return locales.flatMap((lang) => projectSlugs(lang).map((slug) => ({ lang, slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/projets/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = (await loadProject(lang, slug)) as { meta: ProjectMeta };
  return {
    title: meta.title,
    description: meta.summary,
    alternates: { languages: { fr: `/fr/projets/${slug}`, en: `/en/projets/${slug}` } },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projets/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  const mod = await loadProject(lang, slug);
  const Body = mod.default;
  const meta = mod.meta as ProjectMeta;

  const all = await getProjects(lang);
  const i = all.findIndex((p) => p.slug === slug);
  const next = all[(i + 1) % all.length];
  const isPhoto = meta.image?.endsWith(".jpg");

  return (
    <>
      <Bar lang={lang} current={`/${lang}#projets`} />
      <main id="contenu">
        <header className="page-head">
          <h1>{meta.title}</h1>
          <p className="summary">{meta.summary}</p>
        </header>
        {hasCover(slug) ? (
          <figure className="cover drawn">
            <Cover slug={slug} lang={lang} label={`${d.projets.schema} ${meta.short}`} />
          </figure>
        ) : (
          meta.image && (
            <figure className={`cover${isPhoto ? " photo" : ""}`}>
              <Image src={meta.image} alt={meta.imageAlt ?? ""} width={1600} height={900} priority />
            </figure>
          )
        )}
        <article className="prose">
          <Reveal>
            <Body />
          </Reveal>
          <aside aria-label={d.project.brief}>
            <div><span>{d.project.frame}</span><b>{meta.context}</b></div>
            <div><span>{d.project.year}</span><b>{meta.year}</b></div>
            <div><span>{d.project.tools}</span><b>{meta.stack.join(", ")}</b></div>
            {meta.repo ? (
              <a className="link" href={meta.repo}>{d.project.seeCode}</a>
            ) : (
              <div><span>{d.project.code}</span><b>{d.project.private}</b></div>
            )}
            <Link className="link" href={`/${lang}#projets`}>{d.project.all}</Link>
          </aside>
        </article>
        <nav className="next" aria-label={d.project.next}>
          <Link href={`/${lang}/projets/${next.slug}`}>
            <div>
              <span>{d.project.next}</span>
              <b>{next.meta.short} →</b>
            </div>
          </Link>
        </nav>
      </main>
      <Footer lang={lang} />
    </>
  );
}
