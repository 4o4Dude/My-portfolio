import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Bar from "@/components/Bar";
import Footer from "@/components/Footer";
import FlagForm from "@/components/FlagForm";
import Reveal from "@/components/Reveal";
import Cover, { hasCover } from "@/components/Covers";
import { getDict, hasLocale } from "@/i18n";
import { getProjects } from "@/lib/content";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDict(lang);
  const projects = await getProjects(lang);

  return (
    <>
      <section className="hero">
        <Bar lang={lang} />
        <h1>
          <span className="mask" aria-hidden="true">
            {"Jordan Egue".split("").map((ch, i) => (
              <span key={i} className="ch" style={{ animationDelay: `${120 + i * 45}ms` }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </span>
          <span className="sr">Jordan Egue</span>
          <span className="handle">{d.hero.alias}</span>
        </h1>
        <Reveal className="hero-foot">
          <p>{d.hero.intro}</p>
          <div className="facts">
            <b>{d.hero.school}</b>
            {d.hero.looking}
          </div>
          <Link className="btn" href="#projets">
            {d.hero.cta} <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </section>

      <main id="contenu">

        <section className="section" id="parcours" aria-labelledby="parcours-titre">
          <Reveal className="section-head">
            <h2 id="parcours-titre">{d.parcours.title}</h2>
            <p>{d.parcours.sub}</p>
          </Reveal>
          <div className="about-grid">
            <Reveal as="dl" className="facts">
              {d.parcours.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </Reveal>
            <Reveal as="p" className="lead">
              {d.parcours.lead}
            </Reveal>
            <Reveal className="timeline">
              <div>
                <h3>{d.parcours.eduTitle}</h3>
                <ul>
                  {d.parcours.education.map((e) => (
                    <li key={e.title}>
                      <div>
                        <b>{e.title}</b>
                        <span>{e.where}</span>
                      </div>
                      <time>{e.when}</time>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>{d.parcours.jobsTitle}</h3>
                <ul>
                  {d.parcours.jobs.map((j) => (
                    <li key={j.title}>
                      <div>
                        <b>{j.title}</b>
                        <span>{j.where}</span>
                      </div>
                      <time>{j.when}</time>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section" id="projets" aria-labelledby="projets-titre">
          <Reveal className="section-head">
            <h2 id="projets-titre">{d.projets.title}</h2>
          </Reveal>
          <Reveal as="ul" className="projects">
            {projects.map(({ slug, meta }) => (
              <li key={slug}>
                <Link href={`/${lang}/projets/${slug}`}>
                  <h3>
                    {meta.short} <span className="go-arrow" aria-hidden="true">→</span>
                    <span className="meta">
                      {meta.context} · {meta.year}
                    </span>
                  </h3>
                  <p className="desc">
                    {meta.summary}
                    <span>{meta.stack.slice(0, 5).join(", ")}</span>
                  </p>
                  <div className="thumb">
                    {hasCover(slug) ? (
                      <Cover slug={slug} lang={lang} label={`${d.projets.schema} ${meta.short}`} />
                    ) : (
                      <Image className="bw" src={meta.image!} alt={meta.imageAlt ?? ""} width={800} height={600} />
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </Reveal>
        </section>

        <section className="poster" id="ctf" aria-labelledby="ctf-titre">
          <h2 id="ctf-titre">{d.ctf.title}</h2>
          <div className="poster-grid">
            <div>
              <h3>{d.ctf.certs}</h3>
              <ul className="certs">
                <li>
                  <a className="link name" href={d.ctf.credly} target="_blank" rel="noreferrer" title={d.ctf.badge}>
                    AWS Cloud Practitioner
                  </a>
                  <p>{d.ctf.passed}</p>
                </li>
                <li>
                  <span className="name">HTB CJCA</span>
                  <p>{d.ctf.inProgress}</p>
                </li>
              </ul>
              <h3>{d.ctf.ctfs}</h3>
              <ul className="certs">
                <li>
                  <span className="name">Christmas CTF 2026, BJ SEC</span>
                  <p>
                    <strong>{d.ctf.rank}</strong>, {d.ctf.teams}
                  </p>
                </li>
                <li>
                  <span className="name">HackerLab 2026 (HLB)</span>
                  <p>
                    {d.ctf.tookPart}{" "}
                    <Link className="link" href={`/${lang}/blog/the-last-edit`}>{d.ctf.readPost}</Link>
                  </p>
                </li>
              </ul>
            </div>
            <Reveal className="sub">
              <div>
                <h3>{d.ctf.mine}</h3>
                <p>{d.ctf.text}</p>
                <p>
                  <Link className="link" href={`/${lang}/projets/bellemouette`}>{d.ctf.seeProject}</Link>
                </p>
              </div>
              <figure>
                <div className="pair">
                  <div className="drift">
                    <Image src="/img/bm-carnet.jpg" alt={d.ctf.alt1} width={1080} height={1350} />
                  </div>
                  <div className="drift">
                    <Image src="/img/bm-blackout.jpg" alt={d.ctf.alt2} width={1080} height={1350} />
                  </div>
                </div>
                <figcaption>{d.ctf.figcaption}</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>


        <section className="contact" id="contact" aria-labelledby="contact-titre">
          <h2 id="contact-titre">{d.contact.title}</h2>
          <div className="rows">
            <a href="mailto:jordanegue2003@gmail.com">jordanegue2003@gmail.com</a>
            <a href="https://github.com/4o4Dude">github.com/4o4Dude</a>
          </div>
          <div className="flag">
            <h3>{d.contact.flagTitle}</h3>
            <p className="intro">{d.contact.flagIntro}</p>
            <FlagForm t={d.flag} />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
