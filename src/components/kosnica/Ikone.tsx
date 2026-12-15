import type { CSSProperties } from "react";

/** Animirane ikone. Pokreće ih klasa .igra na roditelju (vidi igra.ts), izgled je u sekcije.css. */
const INK = "#2c2621";
const crta = { stroke: INK, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Mala pčela, nacrtana sa strane */
export const Pcelica = ({ className = "" }: { className?: string }) => (
  <svg className={`ps-pcelica ${className}`} viewBox="-34 -34 70 54" aria-hidden="true">
    <g className="ps-krila">
      <path d="M-3 -8c-12-16-25-19-29-12-3 7 12 14 27 13z" fill="#fff" opacity=".9" />
      <path d="M2 -9c-5-18-15-26-21-21-5 6 6 18 18 22z" fill="#fff" opacity=".75" />
    </g>
    <path d="M-26 1C-24-9-12-12 0-10v20c-12 3-23-1-26-9z" fill="#eda928" />
    <path d="M-19-7c-2 5-2 10 0 15l5 2c-2-6-2-13 0-19zM-9-10c-2 6-2 13 0 20h5c-2-6-2-13 0-20z" fill="#2a1707" />
    <circle cx="5" cy="-1" r="10.5" fill="#a8702a" />
    <circle cx="16.5" r="7" fill="#2a1707" />
    <path d="M20-5q5-6 10-5M19-6q2-7 7-9M3 8l-2 8M8 8l1 8M-4 8l-5 7" stroke="#2a1707" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <circle cx="18.5" cy="-2" r="1.4" fill="#fff" />
  </svg>
);

/** Porodična tradicija: pletara, košnica kakvu su imali naši stari. Slaže se red po red. */
export const IkonaPletara = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    {[
      [10, 76, 73],
      [12, 72, 60],
      [17, 62, 47],
      [24, 48, 34],
      [34, 28, 21],
    ].map(([x, w, y], i) => (
      <rect key={y} className="red" style={{ "--i": i } as CSSProperties} x={x} y={y} width={w} height="13" rx="6.5" fill={i % 2 ? "#f6cb62" : "#f0b53b"} {...crta} />
    ))}
    <path className="red" style={{ "--i": 5 } as CSSProperties} d="M44 21c0-9 8-9 8 0" fill="none" {...crta} />
    <path d="M37 86V75c0-14 22-14 22 0v11z" fill={INK} />
    <g className="izleti">
      <ellipse cx="46" cy="72" rx="6.5" ry="4.5" fill="#f0b53b" stroke={INK} strokeWidth="2" />
      <path d="M44 68v8M48 68v8" stroke={INK} strokeWidth="2" />
      <ellipse cx="43" cy="66" rx="5" ry="3" fill="#fff" stroke={INK} strokeWidth="1.5" transform="rotate(30 43 66)" />
    </g>
  </svg>
);

/** Prirodna proizvodnja: cvijet koji se otvori */
export const IkonaCvijet = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    <g className="njise">
      <path d="M48 92C47 74 49 62 48 44" fill="none" {...crta} stroke="#4f7a24" strokeWidth="4" />
      <path className="list" d="M48 84c-6-12-18-15-28-11 4 11 16 16 28 11z" fill="#8fb53e" {...crta} />
      <path className="list desni" d="M48 76c5-11 16-14 26-10-4 10-15 15-26 10z" fill="#a9c955" {...crta} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 40} 48 34)`}>
          <path className="latica" style={{ "--i": i } as CSSProperties} d="M48 30c-9-7-8-24 0-26 8 2 9 19 0 26z" fill="#fff" {...crta} strokeWidth="2.6" />
        </g>
      ))}
      <circle className="srce" cx="48" cy="34" r="10" fill="#f0b53b" {...crta} />
    </g>
  </svg>
);

/** Vrhunski kvalitet: tegla se napuni, pa dobije kvačicu */
export const IkonaTegla = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    <defs>
      <clipPath id="ps-ik-tegla">
        <path d="M22 32h44c6 4 8 8 8 14v32c0 6-4 10-10 10H24c-6 0-10-4-10-10V46c0-6 2-10 8-14z" />
      </clipPath>
    </defs>
    <path d="M22 32h44c6 4 8 8 8 14v32c0 6-4 10-10 10H24c-6 0-10-4-10-10V46c0-6 2-10 8-14z" fill="#fff7df" />
    <g clipPath="url(#ps-ik-tegla)">
      <g className="puni">
        <path className="val" d="M-26 48q10-6 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0v48H-26z" fill="#f0b53b" />
      </g>
    </g>
    <path d="M22 32h44c6 4 8 8 8 14v32c0 6-4 10-10 10H24c-6 0-10-4-10-10V46c0-6 2-10 8-14z" fill="none" {...crta} />
    <rect x="17" y="17" width="54" height="14" rx="4" fill={INK} />
    <g className="pecat">
      <circle cx="72" cy="66" r="18" fill="#5f8f2f" stroke="#fffdf7" strokeWidth="4" />
      <path className="kvacica" d="M63 66l7 7 12-14" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
    </g>
  </svg>
);

/** Posavski terroir: sunce izlazi iza brda, Sava teče */
export const IkonaPosavina = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    <defs>
      <clipPath id="ps-ik-krug">
        <circle cx="48" cy="48" r="40" />
      </clipPath>
    </defs>
    <g clipPath="url(#ps-ik-krug)">
      <path d="M0 0h96v96H0z" fill="#fbe3a6" />
      <g className="sunce">
        <circle cx="50" cy="36" r="13" fill="#f0a52a" />
        <path d="M50 14v5M30 22l4 4M70 22l-4 4M24 38h5M71 38h5" {...crta} stroke="#f0a52a" strokeWidth="3.4" />
      </g>
      <path d="M0 54c16-14 30-12 44-3s34 4 52-8v60H0z" fill="#a9c955" />
      <path d="M0 64c20-10 40-4 56 0s26 0 40-6v50H0z" fill="#6f9a2c" />
      <path d="M0 76c24-10 60 6 96-6v40H0z" fill="#2a6bb8" />
      <g className="rijeka" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
        <path d="M-24 80q8-5 16 0t16 0M24 83q8-5 16 0t16 0M70 78q8-5 16 0t16 0" />
      </g>
    </g>
    <circle cx="48" cy="48" r="40" fill="none" {...crta} />
  </svg>
);
