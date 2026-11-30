"use client";

import { useEffect, useState, type FormEvent } from "react";

const HASH = "71e054157817ede9ccc1e8dcc6736b6fcdfe2dac92def81600a319f37cffcf66";

async function sha256(text: string) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

type T = {
  label: string;
  submit: string;
  ok: string;
  mail: string;
  mailSubject: string;
  mailBody: string;
  bad: string;
  hint: string;
};

export default function FlagForm({ t }: { t: T }) {
  const [value, setValue] = useState("");
  const [state, setState] = useState<"idle" | "ok" | "bad">("idle");

  useEffect(() => {
    console.log(
      `%c${t.hint}`,
      "font: 500 14px sans-serif",
    );
  }, [t.hint]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const ok = (await sha256(value.trim())) === HASH;
    setState(ok ? "ok" : "bad");
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="flag">{t.label}</label>
      <div className="field">
        <input
          id="flag"
          name="flag"
          autoComplete="off"
          spellCheck={false}
          placeholder="FLAG{...}"
          value={value}
          aria-invalid={state === "bad"}
          aria-describedby="flag-msg"
          onChange={(e) => {
            setValue(e.target.value);
            if (state !== "idle") setState("idle");
          }}
        />
        <button className="btn" type="submit">
          {t.submit}
        </button>
      </div>
      <p id="flag-msg" className={`msg ${state}`} role="status">
        {state === "ok" && (
          <>
            {t.ok}{" "}
            <a
              className="link"
              href={`mailto:jordanegue2003@gmail.com?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(t.mailBody)}`}
            >
              {t.mail}
            </a>
          </>
        )}
        {state === "bad" && t.bad}
      </p>
    </form>
  );
}
