import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import slikaPcelinjak from "@/assets/hero-about.jpg";
import slikaMed from "@/assets/hero-home.jpg";
import { useIgra } from "./igra";
import { IkonaCvijet, IkonaPletara, IkonaPosavina, IkonaTegla, Pcelica } from "./Ikone";
import ProizvodSlika, { type Vrsta } from "./ProizvodSlika";
import "./zaglavlje.css";
import "./sekcije.css";

/* ------------------------------------------------------------------ O nama */

/** Isječak slike 16:9 u šesterokutu. cx i cy su sredina isječka (0 do 1), z je uvećanje. */
const isjecak = (src: string, cx: number, cy: number, z: number): CSSProperties => {
  const k = z * 0.487; // visina slike u odnosu na visinu ćelije
  const p = (c: number, n: number) => `${(((c * n - 0.5) / (n - 1)) * 100).toFixed(1)}%`;
  return { backgroundImage: `url(${src})`, backgroundSize: `${z * 100}% auto`, backgroundPosition: `${p(cx, z)} ${p(cy, k)}` };
};

export const ONama = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps ps-onama">
      <div className="ps-sir ps-onama-red">
        <div>
          <h2>Naša porodična priča</h2>
          <p>
            Pčelarstvo u našoj porodici traje već skoro 15 godina. Ono što je počelo kao hobi i ljubav prema pčelama,
            preraslo je u porodičnu tradiciju koja se njeguje iz generacije u generaciju.
          </p>
          <p>
            Naši pčelinjaci se nalaze u srcu Posavine, okruženi netaknutom prirodom i bogatom florom koja daje medu
            poseban karakter i kvalitet.
          </p>
          <Link to="/o-nama" className="pm-sipi">Naša priča</Link>
        </div>

        <div className="ps-sace" data-igra>
          <i className="rub a" /><i className="rub b" /><i className="rub c" /><i className="pun d" /><i className="pun e" />
          <div className="celija velika" role="img" aria-label="Košnice na livadi u Posavini">
            <span style={isjecak(slikaPcelinjak, 0.72, 0.47, 2.35)} />
          </div>
          <div className="celija pcela" role="img" aria-label="Pčela u letu">
            <span style={isjecak(slikaMed, 0.19, 0.27, 3.95)} />
          </div>
          <div className="celija godine">
            <p>skoro <b data-broj="15">15</b> godina</p>
          </div>
          <div className="celija med" role="img" aria-label="Med u saću">
            <span style={isjecak(slikaMed, 0.42, 0.72, 3.75)} />
          </div>
          <Pcelica className="seta" />
        </div>
      </div>
    </section>
  );
};

/* --------------------------------------------------------------- Zašto mi */

const razlozi: { ikona: ReactNode; naslov: string; tekst: string }[] = [
  { ikona: <IkonaPletara />, naslov: "Porodična tradicija", tekst: "Skoro 15 godina pčelarske tradicije u porodici." },
  { ikona: <IkonaCvijet />, naslov: "Prirodna proizvodnja", tekst: "Bez aditiva, pesticida i umjetnih dodataka." },
  { ikona: <IkonaTegla />, naslov: "Vrhunski kvalitet", tekst: "Svaki proizvod prolazi stroge kontrole kvaliteta." },
  { ikona: <IkonaPosavina />, naslov: "Posavski terroir", tekst: "Bogata flora Posavine daje medu jedinstveni okus." },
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
const cvjetici = [[22, 34, "#fffdf7"], [84, 48, "#f6c544"], [131, 28, "#ef7a5a"], [188, 42, "#fffdf7"], [243, 30, "#a58be0"], [292, 50, "#fffdf7"]] as const;

export const ZastoMi = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps ps-zasto">
      <svg className="ps-livada iza" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <pattern id="ps-t1" width="300" height="400" patternUnits="userSpaceOnUse" patternTransform="translate(0 112)">
            <path d={trava(46, 16, 44, 300, 60, 11)} fill="#7c9a35" />
          </pattern>
        </defs>
        <path d="M0 300V92c220-62 420-40 680-6s520 14 760-40v254z" fill="#4c8a5b" />
        <path d="M0 300V142c300-46 560-18 820-4s420-2 620-30v192z" fill="#93ad41" />
        <path d="M0 112h1440v60H0z" fill="url(#ps-t1)" />
        <path d="M0 170h1440v130H0z" fill="#7c9a35" />
      </svg>

      <div className="ps-sir">
        <h2>Zašto izabrati Posavski Med?</h2>
        <ul className="ps-red">
          {razlozi.map((r) => (
            <li key={r.naslov} className="ps-kosnica" data-igra>
              <Pcelica className="izleti-van" />
              <div className="krov" />
              <div className="gore">{r.ikona}</div>
              <div className="dole">
                <h3>{r.naslov}</h3>
                <p>{r.tekst}</p>
              </div>
              <div className="leto" />
            </li>
          ))}
        </ul>
      </div>

      <svg className="ps-livada ispred" viewBox="0 0 1440 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <pattern id="ps-t2" width="320" height="400" patternUnits="userSpaceOnUse">
            <path d={trava(50, 22, 56, 320, 80, 5)} fill="#fff" />
            {cvjetici.map(([x, y, boja]) => <circle key={x} cx={x} cy={y} r="3.8" fill={boja} />)}
          </pattern>
        </defs>
        <path d="M0 0h1440v80H0z" fill="url(#ps-t2)" />
        <path d="M0 76h1440v4H0z" fill="#fff" />
      </svg>
    </section>
  );
};

/* ---------------------------------------------------------- Naši proizvodi */

const istaknuti: { vrsta: Vrsta; ime: string; opis: string }[] = [
  { vrsta: "livadski", ime: "Livadski med", opis: "Bogat i aromatičan med sa posavskih livada." },
  { vrsta: "bagremov", ime: "Bagremov med", opis: "Svijetli, blagi med od bagrema, idealan za svakodnevnu upotrebu." },
  { vrsta: "propolis", ime: "Propolis", opis: "Smola koju pčele skupljaju s pupoljaka i kojom štite košnicu." },
];

export const NasiProizvodi = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps ps-proizvodi">
      <div className="ps-sir">
        <div className="ps-glava">
          <h2>Naši proizvodi</h2>
          <Link to="/proizvodi" className="pm-sipi">Svi proizvodi</Link>
        </div>
        <div className="ps-polica">
          {istaknuti.map((p) => (
            <Link key={p.ime} to="/proizvodi" className="ps-proizvod" data-igra>
              <ProizvodSlika vrsta={p.vrsta} />
              <h3>{p.ime}</h3>
              <p>{p.opis}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------- lista za /proizvodi */

export type Proizvod = { vrsta: Vrsta; name: string; desc: string; benefits?: string; usage?: string };

export const ListaProizvoda = ({ proizvodi }: { proizvodi: Proizvod[] }) => {
  const ref = useIgra<HTMLElement>();
  return (
    <section ref={ref} className="ps ps-proizvodi">
      <div className="ps-polica svi">
        {proizvodi.map((p) => (
          <article key={p.name} className="ps-proizvod" data-igra>
            <ProizvodSlika vrsta={p.vrsta} />
            <h2 className="ps-ime">{p.name}</h2>
            <p>{p.desc}</p>
            {(p.benefits || p.usage) && (
              <dl>
                {p.benefits && <div><dt>Korist: </dt><dd>{p.benefits}</dd></div>}
                {p.usage && <div><dt>Upotreba: </dt><dd>{p.usage}</dd></div>}
              </dl>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};
