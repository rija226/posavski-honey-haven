import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import slikaPcelinjak from "@/assets/hero-about.jpg";
import { useIgra } from "./igra";
import { pokreniPut } from "./put";
import { IkonaCvijet, IkonaTegla, Pcelica } from "./Ikone";
import "./sekcije.css";
import "./stranica-o-nama.css";

const INK = "#2c2621";
const crta = { stroke: INK, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const stil = (v: Record<string, string | number>) => v as CSSProperties;

/* ------------------------------------------------------- Priča: slika u ramu */

const VOSAK = ["#f7e0ae", "#f1d293", "#eecb85", "#f0a52a", "#e48d0c"];

/** Komad saća u uglu rama, ćelije se slažu jedna po jedna */
const Sace = ({ className, redovi }: { className: string; redovi: number[] }) => (
  <svg className={`po-sace ${className}`} viewBox="0 0 220 200" aria-hidden="true">
    {redovi.flatMap((n, j) =>
      Array.from({ length: n }, (_, i) => {
        const x = 18 + i * 32 + (j % 2) * 16, y = 18 + j * 27.7;
        return <path key={`${j}-${i}`} className="po-celija" style={stil({ "--i": i + j })} d={`M${x} ${y - 17}l14.7 8.5v17l-14.7 8.5-14.7-8.5v-17z`} fill={VOSAK[(i * 2 + j * 3) % 5]} />;
      }),
    )}
  </svg>
);

const Prica = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps po-prica">
      <div className="po-prica-red">
        <div className="po-ram" data-igra>
          <div className="po-letva gornja" />
          <div className="po-slika">
            <div className="foto" role="img" aria-label="Naše košnice na livadi u Posavini" style={{ backgroundImage: `url(${slikaPcelinjak})` }} />
            <Sace className="lijevo" redovi={[6, 5, 3, 2, 1]} />
            <Sace className="desno" redovi={[5, 4, 3, 1]} />
          </div>
          <Pcelica className="prva" />
          <Pcelica className="druga" />
        </div>
        <div>
          <h2>Od ljubavi do tradicije</h2>
          <p className="po-uvod">Naša pčelarska priča počela je prije skoro 15 godina, kada smo dobili prve košnice.</p>
          <p>
            Ono što je započelo kao hobi i znatiželja prema fascinantnom svijetu pčela, brzo je preraslo u nešto mnogo
            više, u životnu strast i porodičnu tradiciju.
          </p>
          <p>
            Smješteni u srcu Posavine, okruženi bogatom florom i netaknutom prirodom, naši pčelinjaci uživaju u idealnim
            uslovima za proizvodnju meda vrhunskog kvaliteta.
          </p>
          <p>
            Danas Posavski Med predstavlja plod rada cijele porodice, od brige o pčelama, preko vrcanja meda, do svake
            tegle koja stigne do vaših domova. Svaki naš proizvod nosi priču o tradiciji, ljubavi i posvećenosti.
          </p>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------- Naš put: pčelinjak koji raste */

const BOJE = { plava: ["#2a6bb8", "#1d4f8e"], bijela: ["#f7f1e2", "#dcd1b8"], nebo: ["#9ccaf0", "#6ea6d6"], zelena: ["#8fb53e", "#6d9129"] } as const;
type Boja = keyof typeof BOJE;

/** Košnica od onoliko nastavaka koliko je boja navedeno, odozdo prema gore */
const Kosnicica = ({ x, s, nastavci, od = 0 }: { x: number; s: number; nastavci: Boja[]; od?: number }) => (
  <g transform={`translate(${x} 284) scale(${s})`}>
    <g className="po-dio" style={stil({ "--i": od })}>
      <path d="M-22-2h44V8h-5V2h-34v6h-5z" fill="#8d6433" />
      <path d="M-27-3h40v3h-40z" fill="#b98748" />
    </g>
    {nastavci.map((b, n) => {
      const y = -3 - n * 24;
      return (
        <g key={n} className="po-dio" style={stil({ "--i": od + n + 1 })}>
          <path d={`M-24 ${y - 24}h34v24h-34z`} fill={BOJE[b][0]} />
          <path d={`M10 ${y - 24}h14v24H10z`} fill={BOJE[b][1]} />
          <path d={`M-13 ${y - 17}h12v2.6h-12z`} fill={INK} />
          <path d={`M-24 ${y - 24}h34v1.4h-34z`} fill="#2c262126" />
          {n === 0 && <path d="M-18-5.4h20V-3h-20z" fill={INK} />}
        </g>
      );
    })}
    <g className="po-dio" style={stil({ "--i": od + nastavci.length + 1 })}>
      <g className="po-krov">
        <path d={`M-27 ${-12 - nastavci.length * 24}h38v9h-38z`} fill="#dfe5e6" />
        <path d={`M11 ${-12 - nastavci.length * 24}h16v9H11z`} fill="#a4b0b5" />
      </g>
    </g>
  </g>
);
const Cvijet = ({ x, y, h, boja }: { x: number; y: number; h: number; boja: string }) => (
  <g className="po-dio" style={stil({ "--i": 5 })}>
    <path d={`M${x} ${y}v${h}`} stroke="#54792a" strokeWidth="3" />
    <g transform={`translate(${x} ${y})`}>
      {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cy="-6" rx="3.4" ry="6" fill={boja} transform={`rotate(${r})`} />)}
      <circle r="3.6" fill="#f6c544" />
    </g>
  </g>
);

const koraci: { oko?: boolean; godina: string; naslov: string; tekst: string; crtez: ReactNode }[] = [
  {
    oko: true, godina: "2011", naslov: "Početak", tekst: "Ljubav prema pčelama i prirodi dovela nas je do prvih košnica.",
    crtez: <Kosnicica x={120} s={2.05} nastavci={["plava"]} />,
  },
  {
    oko: true, godina: "2015", naslov: "Rast", tekst: "Proširili smo pčelinjak i počeli redovnu proizvodnju meda.",
    crtez: <><Kosnicica x={186} s={1.5} nastavci={["bijela"]} od={3} /><Kosnicica x={92} s={2.05} nastavci={["bijela", "plava"]} /></>,
  },
  {
    oko: true, godina: "2018", naslov: "Kvalitet", tekst: "Fokus na vrhunski kvalitet i prirodnu proizvodnju donosi prve pohvale.",
    crtez: (
      <>
        <Kosnicica x={88} s={2.05} nastavci={["plava", "bijela"]} />
        <g className="po-dio" style={stil({ "--i": 4 })} transform="translate(186 292)">
          <path d="M-32-76h64c7 5 10 10 10 18v42C42-7 36 0 26 0h-52c-10 0-16-7-16-16v-42c0-8 3-13 10-18z" fill="#eef4f5" />
          <path d="M-37-62h74v45c0 7-4 12-11 12h-52c-7 0-11-5-11-12z" fill="#e39a1f" />
          <path d="M14-62h23v45c0 7-4 12-11 12H14z" fill="#bd7310" />
          <path d="M-35-94h70v18h-70z" fill={INK} />
          <circle cx="30" cy="-12" r="17" fill="#5f8f2f" stroke="#fffdf7" strokeWidth="4" />
          <path d="M22-12l6 6 11-12" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>
    ),
  },
  {
    oko: true, godina: "2022", naslov: "Prepoznatljivost", tekst: "Posavski Med postaje prepoznatljiv brend u regionu.",
    crtez: (
      <>
        <Kosnicica x={92} s={2.05} nastavci={["bijela", "zelena", "bijela"]} />
        <g className="po-dio" style={stil({ "--i": 5 })}>
          <path d="M186 292V176" stroke="#8d6433" strokeWidth="9" />
          <path d="M140 158h84l14 21-14 21h-84z" fill="#c99551" />
          <path d="M140 158h84l3 5h-87z" fill="#e2b678" />
          <text x="184" y="175" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="15" fill={INK}>Posavski</text>
          <text x="184" y="192" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="15" fill={INK}>Med</text>
        </g>
      </>
    ),
  },
  {
    godina: "Danas", naslov: "Tradicija živi", tekst: "Nastavljamo da njegujemo porodičnu tradiciju sa istom strašću.",
    crtez: (
      <>
        <Kosnicica x={196} s={1.45} nastavci={["bijela", "nebo"]} od={4} />
        <Kosnicica x={40} s={1.3} nastavci={["plava"]} od={5} />
        <Kosnicica x={116} s={2.05} nastavci={["plava", "bijela", "nebo", "bijela"]} />
        <Cvijet x={70} y={250} h={44} boja="#fffdf7" /><Cvijet x={158} y={256} h={40} boja="#ef7a5a" /><Cvijet x={228} y={246} h={48} boja="#fffdf7" />
      </>
    ),
  },
];

/** Vlati trave, uvijek iste jer je niz brojeva unaprijed određen */
const trava = (n: number, min: number, max: number, sirina: number, dno: number, sjeme: number) => {
  let s = sjeme;
  const r = (a: number, b: number) => a + (b - a) * ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, (_, i) => {
    const x = (i * sirina) / n + r(-2, 2), h = r(min, max), b = r(-8, 8);
    return `M${(x - 2).toFixed(0)} ${dno}q${(b * 0.3).toFixed(0)} ${(-h * 0.6).toFixed(0)} ${(b + 2).toFixed(0)} ${(-h).toFixed(0)}q${(1 - b * 0.2).toFixed(0)} ${(h * 0.5).toFixed(0)} 2 ${h.toFixed(0)}z`;
  }).join("");
};

const NasPut = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? pokreniPut(ref.current) : undefined), []);
  return (
    <section ref={ref} className="ps po-put">
      <h2>Naš put</h2>
      <div className="po-mreza">
        <div className="po-nebo" aria-hidden="true">
          <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
            <defs>
              <pattern id="po-t1" width="300" height="400" patternUnits="userSpaceOnUse" patternTransform="translate(0 206)"><path d={trava(46, 14, 40, 300, 60, 23)} fill="#7c9a35" /></pattern>
              <pattern id="po-t2" width="320" height="400" patternUnits="userSpaceOnUse" patternTransform="translate(0 258)">
                <path d={trava(52, 14, 40, 320, 62, 31)} fill="#faf7f0" />
                <circle cx="40" cy="26" r="3.4" fill="#fffdf7" /><circle cx="128" cy="34" r="3.4" fill="#ef7a5a" /><circle cx="214" cy="24" r="3.4" fill="#a58be0" /><circle cx="286" cy="32" r="3.4" fill="#f6c544" />
              </pattern>
            </defs>
            <path d="M0 320V152c240-60 470-30 720-6s500 10 720-44v218z" fill="#e6bd5e" />
            <path d="M0 320V212c300-46 560-12 820-12s420-18 620-44v164z" fill="#c3bd5a" />
            <path d="M0 320v-76c260-26 520-14 760-10s460 2 680-14v100z" fill="#93ad41" />
            <path d="M0 206h1440v60H0z" fill="url(#po-t1)" /><path d="M0 264h1440v56H0z" fill="#7c9a35" />
          </svg>
        </div>
        <ol role="list">
          {koraci.map((k) => (
            <li key={k.godina} className="po-korak">
              <svg className="po-crtez" viewBox="0 0 240 300" aria-hidden="true">{k.crtez}</svg>
              <div className="po-tekst">
                <div className="po-godina">{k.oko && <small>oko </small>}{k.godina}</div>
                <h3>{k.naslov}</h3>
                <p>{k.tekst}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="po-let" aria-hidden="true">
          <svg viewBox="0 0 1000 300" preserveAspectRatio="none">
            <defs>
              <linearGradient id="po-blijedi" gradientUnits="userSpaceOnUse" x1="-80" x2="70">
                <stop stopColor="#7d4c0c" stopOpacity="0" /><stop offset="1" stopColor="#7d4c0c" />
              </linearGradient>
            </defs>
            <path d="M-80 156.0L-60 143.9L-40 133.6L-20 126.4L0 123.0L20 124.0L40 129.3L60 138.1L80 149.5L100 162.0L120 149.4L140 135.2L160 121.2L180 108.8L200 99.0L220 92.8L240 90.5L260 92.5L280 98.4L300 108.0L320 96.9L340 86.8L360 78.9L380 73.8L400 72.0L420 73.8L440 78.9L460 86.8L480 96.9L500 108.0L520 95.4L540 81.2L560 67.2L580 54.8L600 45.0L620 38.8L640 36.5L660 38.5L680 44.4L700 54.0L720 41.5L740 27.8L760 14.5L780 2.9L800 -6.0L820 -11.3L840 -12.8L860 -10.2L880 -3.8L900 6.0" fill="none" stroke="url(#po-blijedi)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 13" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="po-letac"><Pcelica /></div>
        </div>
        <svg className="po-prednja" viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d="M0 258h1440v62H0z" fill="url(#po-t2)" />
        </svg>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------- Naši principi */

/** Porodica: srce od saća, ćelije se pune i srce zakuca */
const IkonaSrce = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    <g className="po-kuca">
      {[
        [33, 24], [63, 24], [18, 46], [48, 46], [78, 46], [33, 68], [63, 68], [48, 88],
      ].map(([x, y], i) => (
        <path key={i} className="po-celija" style={stil({ "--i": i * 1.6 })} transform={i === 7 ? "translate(0 -2)" : undefined} d={`M${x} ${y - 15}l13 7.5v15l-13 7.5-13-7.5v-15z`} fill={["#f0b53b", "#e3952a", "#e3952a", "#f6cb62", "#f0b53b", "#f0b53b", "#e3952a", "#f0b53b"][i]} {...crta} strokeWidth="2.6" />
      ))}
    </g>
  </svg>
);

/** Održivost: drvo izraste i procvjeta */
const IkonaDrvo = () => (
  <svg className="ps-ikona" viewBox="0 0 96 96" aria-hidden="true">
    <path d="M8 88c10-12 70-12 80 0z" fill="#8d6433" {...crta} />
    <g className="po-raste">
      <path d="M48 84V48M48 68l-12-12M48 62l12-11" fill="none" {...crta} stroke="#6b4420" strokeWidth="6" />
      <path className="po-krosnja" d="M48 6c12 0 20 8 21 17 12 1 18 10 15 20-3 11-15 14-24 10-7 6-17 6-24 0-9 4-21 1-24-10-3-10 3-19 15-20C28 14 36 6 48 6z" fill="#8fb53e" {...crta} />
    </g>
    {[[34, 24], [58, 20], [70, 38], [46, 40], [24, 42]].map(([x, y], i) => (
      <g key={x} className="po-cvat" style={stil({ "--i": i })}><circle cx={x} cy={y} r="5" fill="#fff" stroke={INK} strokeWidth="2" /><circle cx={x} cy={y} r="1.8" fill="#f0b53b" /></g>
    ))}
  </svg>
);

const principi: { ikona: ReactNode; naslov: string; tekst: string }[] = [
  { ikona: <IkonaCvijet />, naslov: "Prirodnost", tekst: "Bez ikakvih aditiva, pesticida i hemijskih sredstava. Naš med je onakav kakav ga pčele naprave." },
  { ikona: <IkonaTegla />, naslov: "Kvalitet", tekst: "Svaki proizvod prolazi stroge interne kontrole kvaliteta prije nego dođe do vas." },
  { ikona: <IkonaSrce />, naslov: "Porodica", tekst: "Pčelarstvo za nas nije posao, to je porodična vrijednost koju prenosimo na naredne generacije." },
  { ikona: <IkonaDrvo />, naslov: "Održivost", tekst: "Brinemo o pčelama i okolišu. Odgovorno pčelarenje je temelj naše filozofije." },
];

const Principi = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps po-principi">
      <h2>Naši principi</h2>
      <ul>
        {principi.map((p) => (
          <li key={p.naslov} data-igra>
            <div className="po-hex">
              {p.ikona}
              <div><h3>{p.naslov}</h3><p>{p.tekst}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

/** Sadržaj stranice O nama, ispod zaglavlja */
const StranicaONama = () => (
  <>
    <Prica />
    <NasPut />
    <Principi />
  </>
);

export default StranicaONama;
