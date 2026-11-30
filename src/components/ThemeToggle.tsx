"use client";

import { useSyncExternalStore, type MouseEvent } from "react";

function subscribe(onChange: () => void) {
  const mo = new MutationObserver(onChange);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}

const getTheme = () => document.documentElement.dataset.theme ?? "light";

function apply(next: string) {
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

type T = { toDark: string; toLight: string; dark: string; light: string };

export default function ThemeToggle({ t }: { t: T }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light");
  const dark = theme === "dark";

  function toggle(e: MouseEvent<HTMLButtonElement>) {
    const next = dark ? "light" : "dark";
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || still) {
      apply(next);
      return;
    }
    // le nouveau thème s'ouvre en cercle depuis le bouton
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const t = document.startViewTransition(() => apply(next));
    t.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.2, 0, 0, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      className="theme-btn"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? t.toLight : t.toDark}
      title={dark ? t.light : t.dark}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <g className="sun">
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line
              key={a}
              x1="12"
              y1="2.2"
              x2="12"
              y2="4.6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              transform={`rotate(${a} 12 12)`}
            />
          ))}
        </g>
        <path className="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="currentColor" />
      </svg>
    </button>
  );
}
