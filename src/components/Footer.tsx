import Link from "next/link";
import { getDict, type Locale } from "@/i18n";

export default function Footer({ lang }: { lang: Locale }) {
  const d = getDict(lang);
  return (
    <footer className="footer">
      <div className="cols">
        <ul>
          <li>Jordan Egue</li>
          <li>{d.footer.role}</li>
          <li>{d.footer.place}</li>
        </ul>
        <ul>
          <li>{d.footer.site}</li>
          <li><Link href={`/${lang}#parcours`}>{d.nav.parcours}</Link></li>
          <li><Link href={`/${lang}#projets`}>{d.nav.projets}</Link></li>
          <li><Link href={`/${lang}#ctf`}>{d.ctf.title}</Link></li>
          <li><Link href={`/${lang}/blog`}>{d.nav.blog}</Link></li>
        </ul>
        <ul>
          <li>{d.footer.elsewhere}</li>
          <li><a href="https://github.com/4o4Dude">GitHub</a></li>
        </ul>
        <ul>
          <li>{d.footer.write}</li>
          <li><Link href={`/${lang}#contact`}>{d.footer.contactFlag}</Link></li>
        </ul>
      </div>
      <svg className="wordmark" viewBox="0 -8 1000 196" role="img" aria-label="Jordan Egue">
        <text x="-6" y="150" fontSize="200" textLength="1006" lengthAdjust="spacingAndGlyphs">
          Jordan Egue
        </text>
      </svg>
      <div className="legal">
        <span>© 2026 Jordan Egue</span>
      </div>
    </footer>
  );
}
