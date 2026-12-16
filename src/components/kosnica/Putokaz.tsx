import type { ReactNode } from "react";
import { Pcelica } from "./Ikone";
import { useIgra } from "./igra";
import { INFO, kartaLink } from "./podaci";
import "./sekcije.css";
import "./kontakt.css";

const c = { fill: "none", stroke: "#2c2621", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const Pin = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <ellipse cx="24" cy="43" rx="10" ry="3" fill="#2c262133" />
    <g className="pk-pin"><path d="M24 42C13 30 9 24 9 18a15 15 0 0 1 30 0c0 6-4 12-15 24z" {...c} fill="#c8412b" /><circle cx="24" cy="18" r="5.5" fill="#fffdf7" stroke="#2c2621" strokeWidth="2.6" /></g>
  </svg>
);
const Slusalica = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <g className="pk-zvoni"><path d="M15 6l7 9-5 6c2 5 5 8 10 10l6-5 9 7c-1 6-4 9-9 9C19 41 7 29 6 15c0-5 3-8 9-9z" {...c} fill="#f0b53b" /></g>
    <path className="pk-val" d="M31 7c6 1 9 4 10 10M30 14c3 .5 4 1.5 4.5 4.5" {...c} />
  </svg>
);
const Koverta = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path d="M5 13h38v26H5z" {...c} fill="#fffdf7" />
    <path className="pk-klapnica" d="M5 13l19 15 19-15" {...c} fill="#f6cb62" />
  </svg>
);
const Sat = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <circle cx="24" cy="24" r="18" {...c} fill="#fffdf7" />
    <path d="M24 9v3M24 36v3M9 24h3M36 24h3" {...c} strokeWidth="2.4" />
    <path className="pk-mala" d="M24 24V16" {...c} strokeWidth="4" /><path className="pk-velika" d="M24 24V12" {...c} /><circle cx="24" cy="24" r="2.6" fill="#2c2621" />
  </svg>
);

/** Putokaz s kontakt podacima iz podaci.ts. Telefon i email bez podatka pišu "Uskoro", ostale prazne table se ne prikazuju. */
const Putokaz = () => {
  const ref = useIgra<HTMLDivElement>();
  const table: { ikona: ReactNode; oznaka: string; tekst: string; href?: string; vani?: boolean }[] = [
    { ikona: <Pin />, oznaka: "Adresa", tekst: INFO.adresa, href: kartaLink(), vani: true },
    { ikona: <Slusalica />, oznaka: "Telefon", tekst: INFO.telefon || "Uskoro", href: INFO.telefon && `tel:${INFO.telefon.replace(/\s/g, "")}` },
    { ikona: <Koverta />, oznaka: "Email", tekst: INFO.email || "Uskoro", href: INFO.email && `mailto:${INFO.email}` },
    { ikona: <Sat />, oznaka: "Radno vrijeme", tekst: INFO.radnoVrijeme },
  ].filter((t) => t.tekst);

  return (
    <div ref={ref} className="pk-putokaz">
      <Pcelica />
      <ul>
        {table.map((t) => {
          const sadrzaj = <>{t.ikona}<span><small>{t.oznaka}</small>{t.tekst}</span></>;
          return (
            <li key={t.oznaka} data-igra>
              {t.href ? (
                <a className="pk-tabla" href={t.href} {...(t.vani ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{sadrzaj}</a>
              ) : (
                <div className="pk-tabla">{sadrzaj}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Putokaz;
