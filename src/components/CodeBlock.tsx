"use client";

import { useRef, useState, useSyncExternalStore, type ComponentProps } from "react";

const labels = {
  fr: { copy: "Copier le code", copied: "Copié" },
  en: { copy: "Copy code", copied: "Copied" },
};

// Bloc de code des articles, avec un bouton pour copier son contenu.
export default function CodeBlock(props: ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [done, setDone] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(ref.current?.innerText ?? "");
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }

  const lang = useSyncExternalStore(
    () => () => {},
    () => (document.documentElement.lang === "fr" ? "fr" : "en"),
    () => "en" as const,
  );
  const t = labels[lang];

  return (
    <div className="code">
      <pre ref={ref} {...props} />
      <button type="button" className="copy-btn" onClick={copy} aria-label={done ? t.copied : t.copy} title={t.copy}>
        {done ? (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <rect x="8.5" y="8.5" width="11" height="11" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M15.5 5.5V5a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 5v8A1.5 1.5 0 0 0 6 14.5h.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        )}
      </button>
    </div>
  );
}
