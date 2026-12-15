import type { ReactNode } from "react";
import "./sekcije.css";

export type Vrsta = "livadski" | "bagremov" | "lipov" | "sumski" | "propolis" | "sace";

const INK = "#2c2621";

/** boja podloge, boja meda, tamnija strana, natpis */
const boje: Record<Vrsta, [string, string, string, string]> = {
  livadski: ["#f2bf4c", "#dd8f22", "#bb6c10", "Livada"],
  bagremov: ["#7f9f3c", "#f7de8b", "#ebc75c", "Bagrem"],
  lipov: ["#cdbb4e", "#f2b63c", "#dd9a1e", "Lipa"],
  sumski: ["#2f5d46", "#8a4a14", "#5f2d09", "Šuma"],
  propolis: ["#2a6bb8", "#a04f12", "#7c3908", "Propolis"],
  sace: ["#c8572f", "#e48d0c", "#c96a02", "Saće"],
};

const Cvijet = ({ x, y, r, boja, srce = "#f6c544" }: { x: number; y: number; r: number; boja: string; srce?: string }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 20})`}>
    {Array.from({ length: 8 }, (_, i) => (
      <ellipse key={i} cy="-13" rx="5.5" ry="11" fill={boja} transform={`rotate(${i * 45})`} />
    ))}
    <circle r="7" fill={srce} />
  </g>
);
const Stabljika = ({ d }: { d: string }) => <path d={d} fill="none" stroke="#54792a" strokeWidth="5" strokeLinecap="round" />;

/** grančica bagrema: listići u paru i viseći bijeli grozd */
const Bagrem = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${Math.abs(s)})`}>
    <path d="M0 0C40-4 80 8 112 34" fill="none" stroke="#4b6a1f" strokeWidth="5" strokeLinecap="round" />
    {[18, 42, 66, 90].map((t, i) => (
      <g key={t} transform={`translate(${t} ${[-1, 2, 9, 20][i]}) rotate(${[0, 8, 18, 30][i]})`}>
        <ellipse cy="-15" rx="9" ry="14" fill="#c3d77a" />
        <ellipse cy="15" rx="9" ry="14" fill="#a8c25a" />
      </g>
    ))}
    {[0, 1, 2, 3, 4].map((j) =>
      Array.from({ length: j === 4 ? 1 : 3 - (j > 2 ? 1 : 0) }, (_, i) => (
        <path key={`${j}${i}`} transform={`translate(${34 + (i - 1 + (j > 2 ? 0.5 : 0) + (j === 4 ? 0.5 : 0)) * 19} ${40 + j * 19})`} d="M0-9c8-3 12 3 10 9S2 10 0 10-8 6-10 0-8-12 0-9z" fill={(i + j) % 2 ? "#fffdf2" : "#f4efd6"} />
      )),
    )}
  </g>
);
const Lipa = ({ x, y, r, s = 1 }: { x: number; y: number; r: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0c-40-6-52-48-30-64 14-10 28 0 30 12 2-12 18-22 31-10 20 18 6 58-31 62z" fill="#6f9431" />
    <path d="M0 0V-50M0-18l-20-14M0-18l20-14M0-34l-13-10M0-34l13-10" stroke="#54792a" strokeWidth="3" fill="none" />
  </g>
);
const Bor = ({ x, y, s, boja }: { x: number; y: number; s: number; boja: string }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0-150l30 46H18l28 44H30l30 48H-60l30-48h-16l28-44h-12zM-8-12H8V10H-8z" fill={boja} />
);

const motivi: Record<Vrsta, ReactNode> = {
  livadski: (
    <>
      <Stabljika d="M62 306C60 240 48 200 56 130M104 306c0-50-8-70-14-104M340 306c0-70 16-110 4-186M300 306c0-40 8-60 14-86M24 306c0-40 4-60-2-84M378 306c0-40-4-60 4-80" />
      <Cvijet x={56} y={122} r={34} boja="#fffdf7" />
      <Cvijet x={90} y={196} r={23} boja="#8f6fd6" />
      <Cvijet x={344} y={112} r={36} boja="#fffdf7" />
      <Cvijet x={315} y={214} r={22} boja="#e2552f" srce={INK} />
      <Cvijet x={22} y={218} r={20} boja="#e2552f" srce={INK} />
      <Cvijet x={382} y={220} r={22} boja="#8f6fd6" />
    </>
  ),
  bagremov: (
    <>
      <Bagrem x={-8} y={46} s={1.25} />
      <Bagrem x={408} y={30} s={-1.25} />
      <Bagrem x={-20} y={190} s={0.85} />
      <g transform="translate(420 186) scale(-.85 .85)"><Bagrem x={0} y={0} /></g>
    </>
  ),
  lipov: (
    <>
      <path d="M-10 60C60 40 90 70 120 110M410 40c-70-10-100 30-124 74" fill="none" stroke="#7a5a24" strokeWidth="6" strokeLinecap="round" />
      <Lipa x={44} y={56} r={-160} s={1.25} /><Lipa x={96} y={84} r={-60} s={1} /><Lipa x={352} y={44} r={170} s={1.3} /><Lipa x={300} y={84} r={60} s={1} />
      <Lipa x={30} y={240} r={-20} s={0.95} /><Lipa x={376} y={236} r={24} s={1.05} />
      {[[112, 136], [92, 152], [128, 158], [292, 138], [312, 154], [274, 158]].map(([x, y]) => <Cvijet key={`${x}`} x={x} y={y} r={13} boja="#fff6cf" srce="#e0a21b" />)}
    </>
  ),
  sumski: (
    <>
      <Bor x={34} y={306} s={1.5} boja="#3f7858" /><Bor x={366} y={306} s={1.65} boja="#3f7858" />
      <Bor x={98} y={306} s={1.05} boja="#55936c" /><Bor x={306} y={306} s={1.1} boja="#55936c" />
      <Bor x={-4} y={306} s={0.9} boja="#6fae83" /><Bor x={400} y={306} s={0.85} boja="#6fae83" />
    </>
  ),
  propolis: (
    <>
      <path d="M-10 250C50 210 70 150 64 70M410 260c-60-40-84-96-74-196M64 150C40 130 26 116 16 90M338 160c26-18 40-36 46-60" fill="none" stroke="#8a5a30" strokeWidth="9" strokeLinecap="round" />
      {[[64, 62, 0], [12, 80, -24], [336, 56, 4], [388, 92, 24], [40, 196, -50], [362, 204, 50]].map(([x, y, r]) => (
        <g key={`${x}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M0 14c-17-10-15-40 0-56 15 16 17 46 0 56z" fill="#c98a3c" />
          <path d="M0 14C-9 0-8-22 0-42c8 20 9 42 0 56z" fill="#e7b45c" />
          <path className="ps-smola" d="M-5 12c0 8 10 8 10 0l-5-9z" fill="#f0a52a" />
        </g>
      ))}
    </>
  ),
  sace: (
    <>
      {Array.from({ length: 24 }, (_, i) => {
        const red = Math.floor(i / 6), x = (i % 6) * 78 + (red % 2) * 39 - 8, y = red * 68 + 24;
        return <path key={i} d={`M${x} ${y - 42}l36 21v42l-36 21-36-21v-42z`} fill={["#d56a3e", "#cf6135", "#dc7a4c"][i % 3]} />;
      })}
    </>
  ),
};

const Tegla = ({ vrsta }: { vrsta: Vrsta }) => {
  const [, med, sjena, natpis] = boje[vrsta];
  const staklo = "M134 138h132c16 10 22 22 22 42v92c0 18-12 30-30 30H142c-18 0-30-12-30-30v-92c0-20 6-32 22-42z";
  return (
    <g>
      <clipPath id={`ps-staklo-${vrsta}`}><path d="M128 152h144c5 8 8 16 8 28v90c0 14-9 24-24 24H144c-15 0-24-10-24-24v-90c0-12 3-20 8-28z" /></clipPath>
      <path d={staklo} fill="#eef5f4" opacity=".82" />
      <g clipPath={`url(#ps-staklo-${vrsta})`}>
        <g className="ps-puni">
          <path className="ps-val" d="M40 168q20-11 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v140H40z" fill={med} />
          <path d="M232 168h60v140h-60z" fill={sjena} />
          <path className="ps-val" d="M40 160q20-11 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v8q-20 11-40 0t-40 0-40 0-40 0-40 0-40 0-40 0-40 0z" fill={med} />
        </g>
      </g>
      <path d="M130 172c0-6 2-9 5-11h8v118h-5c-5 0-8-4-8-9z" fill="#fff" opacity=".5" />
      <path d="M200 186l40 23v46l-40 23-40-23v-46z" fill="#fffdf7" />
      <text x="200" y="238" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="19" fill={INK}>{natpis}</text>
      <g className="ps-cep">
        <rect x="126" y="104" width="148" height="38" rx="7" fill={INK} />
        <path d="M126 130h148v5a7 7 0 0 1-7 7H133a7 7 0 0 1-7-7z" fill="#15110e" />
        <path d="M138 110h22v16h-22z" fill="#fff" opacity=".12" />
      </g>
    </g>
  );
};

const Bocica = () => (
  <g>
    <clipPath id="ps-boca"><path d="M158 176h84c12 6 18 16 18 30v76c0 10-8 18-18 18h-84c-10 0-18-8-18-18v-76c0-14 6-24 18-30z" /></clipPath>
    <path d="M150 168h100c14 8 20 20 20 36v78c0 14-10 24-24 24h-92c-14 0-24-10-24-24v-78c0-16 6-28 20-36z" fill="#f0c48a" opacity=".55" />
    <g clipPath="url(#ps-boca)">
      <g className="ps-puni"><path className="ps-val" d="M40 196q20-9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0v120H40z" fill="#a04f12" /><path d="M228 196h40v120h-40z" fill="#7c3908" /></g>
    </g>
    <path d="M150 196c0-8 3-12 7-14h6v102h-5c-5 0-8-4-8-9z" fill="#fff" opacity=".38" />
    <g className="ps-cep pipeta">
      <path d="M194 168h12v58l-6 12-6-12z" fill="#f6e3c4" opacity=".9" />
      <rect x="168" y="138" width="64" height="32" rx="5" fill={INK} />
      <path d="M180 140c-4-22-2-52 20-52s24 30 20 52z" fill="#3d342c" />
    </g>
    <path className="ps-kap" d="M200 150c7 10 9 14 9 19a9 9 0 0 1-18 0c0-5 2-9 9-19z" fill="#f0a52a" />
    <path d="M200 204l36 21v42l-36 21-36-21v-42z" fill="#fffdf7" />
    <text x="200" y="251" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="15" fill={INK}>Propolis</text>
  </g>
);

const Komad = () => {
  const r = 17, a = Math.sqrt(3) * r;
  return (
    <g>
      <path d="M104 148l12-12h172l10 14v140l-12 12H112l-10-14z" fill="#b8700f" />
      {Array.from({ length: 6 }, (_, j) =>
        Array.from({ length: 6 }, (_, i) => {
          const x = 121 + i * a + (j % 2) * (a / 2), y = 156 + j * 1.5 * r;
          if (x > 290) return null;
          return <path key={`${i}${j}`} className="ps-celija" style={{ animationDelay: `calc(var(--d, 0ms) + ${(i + j) * 60}ms)` }} d={`M${x.toFixed(1)} ${(y - 15).toFixed(1)}l13 7.5v15l-13 7.5-13-7.5v-15z`} fill={j < 3 ? ["#f7e0ae", "#f1d293", "#eecb85"][(i + j) % 3] : ["#f0a52a", "#e48d0c", "#d97b04"][(i * 2 + j) % 3]} />;
        }),
      )}
      <path className="ps-curi" d="M150 296c0 14 4 22 10 22s10-8 10-22zM232 296c0 9 3 14 8 14s8-5 8-14z" fill="#e48d0c" />
    </g>
  );
};

/** Nacrtan proizvod na drvenoj polici. Stavi ga u element s data-igra da bi se animirao. */
const ProizvodSlika = ({ vrsta }: { vrsta: Vrsta }) => (
  <svg className="ps-slika" viewBox="0 0 400 340" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M-200-200h800v600h-800z" fill={boje[vrsta][0]} />
    <g className="ps-motiv">{motivi[vrsta]}</g>
    <path d="M-200 304h800v40h-800z" fill="#c99551" />
    <path d="M-200 304h800v7h-800z" fill="#e2b678" />
    <path d="M-200 322h800M30 331h150M240 317h120" stroke="#a8733a" strokeWidth="2" />
    <ellipse cx="206" cy="306" rx="104" ry="7" fill="#7d4c1a" opacity=".35" />
    {vrsta === "propolis" ? <Bocica /> : vrsta === "sace" ? <Komad /> : <Tegla vrsta={vrsta} />}
  </svg>
);

export default ProizvodSlika;
