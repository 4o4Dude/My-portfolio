"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n";

// Même page, dans l'autre langue. Un vrai <a> et pas <Link> : /fr et /en ont chacune
// leur layout racine, donc Next remplacerait la balise <html> sans relancer le script
// qui pose le thème, et le mode sombre sauterait.
export default function LangSwitch({ lang, label, text }: { lang: Locale; label: string; text: string }) {
  const path = usePathname() ?? `/${lang}`;
  const other = lang === "fr" ? "en" : "fr";
  const href = path.replace(/^\/(fr|en)(?=\/|$)/, `/${other}`);
  return (
    <a className="lang-btn" href={href} hrefLang={other} lang={other} aria-label={label} title={label}>
      {text}
    </a>
  );
}
