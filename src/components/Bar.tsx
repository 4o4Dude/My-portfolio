import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import LangSwitch from "./LangSwitch";
import { getDict, type Locale } from "@/i18n";

export default function Bar({ lang, current }: { lang: Locale; current?: string }) {
  const d = getDict(lang);
  const links = [
    { href: `/${lang}#parcours`, label: d.nav.parcours },
    { href: `/${lang}#projets`, label: d.nav.projets },
    { href: `/${lang}#ctf`, label: d.nav.ctf },
    { href: `/${lang}/blog`, label: d.nav.blog },
    { href: `/${lang}#contact`, label: d.nav.contact },
  ];
  return (
    <header className="bar">
      <Link className="mark" href={`/${lang}`}>
        <span className="mark-404">404</span>Dude
      </Link>
      <nav aria-label={d.nav.main}>
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="bar-tools">
        <LangSwitch lang={lang} label={d.lang.label} text={d.lang.switchTo} />
        <ThemeToggle t={d.theme} />
      </div>
    </header>
  );
}
