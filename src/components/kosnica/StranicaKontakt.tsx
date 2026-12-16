import { Pcelica } from "./Ikone";
import { KontaktForma } from "./KontaktForma";
import Putokaz from "./Putokaz";
import { useIgra } from "./igra";
import { kartaLink } from "./podaci";
import "./zaglavlje.css";
import "./sekcije.css";
import "./kontakt.css";

const INK = "#2c2621";
const RIJEKA = "M-30 352C120 372 190 320 270 262S440 128 590 142 748 306 884 306 1070 172 1190 190s130 66 220 46";

const Kuca = ({ x, y, boja, s = 1 }: { x: number; y: number; boja: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-13 0v-17h26V0z" fill={boja} /><path d="M4 0v-17h9V0z" fill="#2c262122" />
    <path d="M-17-16L0-31l17 15z" fill="#c8572f" /><path d="M-5 0v-9h7v9z" fill={INK} />
  </g>
);
const Polje = ({ d, boja, redovi }: { d: string; boja: string; redovi?: string }) => (
  <><path d={d} fill={boja} />{redovi && <path d={redovi} stroke="#2c262124" strokeWidth="3" fill="none" />}</>
);

/** Skica Posavine: Sava, dva Broda i naš pčelinjak */
const Karta = () => (
  <svg viewBox="0 0 1370 440" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Skica: Brod na južnoj obali Save, preko puta Slavonskog Broda">
    <path d="M0 0h1370v440H0z" fill="#a9c55a" />
    <Polje d="M0 0h230l-30 150L0 190z" boja="#bcd47c" redovi="M0 40h222M0 80h214M0 120h206" />
    <Polje d="M250 0h190l-20 108-180 78z" boja="#e8c768" />
    <Polje d="M660 0h210l24 120-170 40z" boja="#bcd47c" redovi="M700 0l30 150M750 0l30 140M800 0l30 130M850 0l26 124" />
    <Polje d="M890 0h230l-8 110-200 14z" boja="#93ad41" />
    <Polje d="M1140 0h230v150l-250-20z" boja="#e8c768" redovi="M1150 36h220M1146 72h224M1140 108h230" />
    <Polje d="M40 440l60-40 190-50 60 90z" boja="#e8c768" redovi="M120 400l180 40M170 380l150 60" />
    <Polje d="M360 440l-40-120 110-90 60 210z" boja="#93ad41" />
    <Polje d="M760 440l-30-100 170 10 40 90z" boja="#bcd47c" redovi="M770 360l140 8M780 390l150 6M790 420l150 4" />
    <Polje d="M960 440l-30-110 130-90 70 200z" boja="#e8c768" />
    <Polje d="M1150 440l-60-190 280-10v200z" boja="#93ad41" redovi="M1110 290h260M1126 340h244M1142 390h228" />
    <path d={RIJEKA} fill="none" stroke="#f3e6bd" strokeWidth="66" />
    <path d={RIJEKA} fill="none" stroke="#2a6bb8" strokeWidth="50" />
    <path className="pk-struja" d={RIJEKA} fill="none" stroke="#8fc1ea" strokeWidth="4" strokeLinecap="round" strokeDasharray="26 44" />
    <g transform="rotate(4 560 140)">
      <path d="M551 92h18v98h-18z" fill="#f7f1e2" /><path d="M551 92h3v98h-3zM566 92h3v98h-3z" fill="#a4b0b5" />
    </g>
    <Kuca x={520} y={80} boja="#f7f1e2" /><Kuca x={556} y={76} boja="#9ccaf0" s={1.1} /><Kuca x={594} y={82} boja="#f7f1e2" /><Kuca x={626} y={76} boja="#f2bd52" s={0.9} />
    <Kuca x={508} y={236} boja="#f2bd52" /><Kuca x={544} y={244} boja="#f7f1e2" s={1.1} /><Kuca x={580} y={234} boja="#9ccaf0" s={0.95} />
    <g fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fill={INK}>
      <text x="574" y="29" textAnchor="middle" fontSize="24">Slavonski Brod</text>
      <text x="540" y="276" textAnchor="middle" fontSize="30">Brod</text>
    </g>
    <text x="846" y="286" transform="rotate(8 846 310)" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="22" fill="#fff" stroke="#2a6bb8" strokeWidth="18" strokeLinejoin="round" paintOrder="stroke" letterSpacing="3" dy="22">Sava</text>
    <g transform="translate(668 330)">
      <ellipse className="pk-krug" cy="4" rx="70" ry="20" fill="none" stroke="#fffdf7" strokeWidth="5" />
      <ellipse cy="5" rx="62" ry="15" fill="#6f9a2c" />
      <g transform="scale(1.45)">
        <path d="M-22-2h44V8h-5V2h-34v6h-5z" fill="#8d6433" /><path d="M-24-26h34v24h-34z" fill="#2a6bb8" /><path d="M10-26h14v24H10z" fill="#1d4f8e" />
        <path d="M-24-50h34v24h-34z" fill="#f7f1e2" /><path d="M10-50h14v24H10z" fill="#dcd1b8" /><path d="M-13-43h12v2.6h-12zM-18-5h20v2.4h-20z" fill={INK} />
        <path d="M-27-59h38v9h-38z" fill="#dfe5e6" /><path d="M11-59h16v9H11z" fill="#a4b0b5" />
      </g>
      <text y="50" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="24" fill={INK}>Posavski Med</text>
    </g>
  </svg>
);

/** Sadržaj stranice Kontakt, ispod zaglavlja */
const StranicaKontakt = () => {
  const ref = useIgra<HTMLElement>();
  return (
    <>
      <section className="ps pk">
        <div className="pk-red obrnuto">
          <KontaktForma />
          <div className="pk-lijevo">
            <h2>Ili nas potražite ovdje</h2>
            <p>Javite se prije dolaska, pa vas dočekamo.</p>
            <Putokaz />
          </div>
        </div>
      </section>
      <section ref={ref} className="ps pk-gdje">
        <div className="pk-karta" data-igra>
          <Karta />
          <Pcelica />
          <div className="pk-natpis">
            <h2>Na obali Save</h2>
            <p>Brod je na južnoj obali Save, preko puta Slavonskog Broda.</p>
            <a className="pm-sipi" href={kartaLink()} target="_blank" rel="noopener noreferrer">Otvori Google Maps</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default StranicaKontakt;
