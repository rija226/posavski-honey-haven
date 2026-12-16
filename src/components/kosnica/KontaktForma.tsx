import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { Pcelica } from "./Ikone";
import { INFO } from "./podaci";
import { posaljiPismo, presloziVisinu } from "./pismo";
import Putokaz from "./Putokaz";
import "./zaglavlje.css";
import "./sekcije.css";
import "./kontakt.css";

/**
 * Poruke šalje Formspree. U .env dodaj: VITE_FORMSPREE_ID=tvoj_id
 * Za drugi servis promijeni samo funkciju send().
 */
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

async function send(data: FormData) {
  if (!FORM_ID) throw new Error("Nedostaje VITE_FORMSPREE_ID u .env");
  const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Formspree je vratio ${res.status}`);
}

const INK = "#2c2621";

/* ---------------------------------------------------- male tegle za izbor */

const proizvodi: { ime: string; boja: string; oblik?: "bocica" | "sace" }[] = [
  { ime: "Livadski", boja: "#dd8f22" },
  { ime: "Bagremov", boja: "#f3d572" },
  { ime: "Lipov", boja: "#f2b63c" },
  { ime: "Šumski", boja: "#84470f" },
  { ime: "Propolis", boja: "#a04f12", oblik: "bocica" },
  { ime: "Med u saću", boja: "#eb9c1c", oblik: "sace" },
];

const tijelo = {
  tegla: "M13 19h30c4 3 6 6 6 11v19c0 5-3 8-8 8H15c-5 0-8-3-8-8V30c0-5 2-8 6-11z",
  bocica: "M18 27h20c5 3 7 7 7 12v11c0 4-3 7-7 7H18c-4 0-7-3-7-7V39c0-5 2-9 7-12z",
  sace: "M28 6l22 13v26L28 58 6 45V19z",
};

const MalaTegla = ({ id, boja, oblik }: { id: string; boja: string; oblik?: "bocica" | "sace" }) => {
  const d = tijelo[oblik ?? "tegla"];
  return (
    <svg viewBox="0 0 56 62" aria-hidden="true">
      <clipPath id={id}><path d={d} /></clipPath>
      <path d={d} fill="#f3ead2" />
      <g clipPath={`url(#${id})`}>
        <path className="pk-nivo" d="M-6 18q8.5-5 17 0t17 0 17 0 17 0v46H-6z" fill={boja} />
        {oblik === "sace" && <path d="M28 6v52M6 19l44 26M50 19L6 45" stroke={INK} strokeWidth="1.6" opacity=".55" />}
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      {oblik === "bocica" ? (
        <path className="pk-cep" d="M20 18h16v8H20zM23 18c-1-9 1-14 5-14s6 5 5 14z" fill={INK} />
      ) : (
        !oblik && <rect className="pk-cep" x="9" y="8" width="38" height="10" rx="3" fill={INK} />
      )}
    </svg>
  );
};

/* ---------------------------------------------------------------- dijelovi */

const Markica = () => (
  <svg className="pk-markica" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M30 6h66v82H30z" fill="#fff" stroke="#d9cba6" strokeWidth="6" strokeLinecap="round" strokeDasharray=".1 9.4" />
    <path d="M36 12h54v70H36z" fill="#f2bd52" />
    <path d="M36 66c18-8 36-4 54-8v24H36z" fill="#7f9f3c" />
    <path d="M47 50h24v18H47z" fill="#2a6bb8" /><path d="M71 50h10v18H71z" fill="#1d4f8e" />
    <path d="M47 32h24v18H47z" fill="#f7f1e2" /><path d="M71 32h10v18H71z" fill="#dcd1b8" />
    <path d="M45 25h27v7H45z" fill="#dfe5e6" /><path d="M72 25h11v7H72z" fill="#a4b0b5" />
    <path d="M54 38h10v2H54zM51 64h15v2H51z" fill={INK} />
    <g className="pk-zig" fill="none" stroke={INK} strokeWidth="2.4" opacity=".62">
      <circle cx="34" cy="78" r="25" /><circle cx="34" cy="78" r="17" />
      <path d="M58 66q8-5 16 0t16 0 16 0M59 76q8-5 16 0t16 0 16 0M58 86q8-5 16 0t16 0 16 0M24 82l7-12 4 8 3-5 6 9" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

const Pecat = () => (
  <svg className="pk-pecat" viewBox="0 0 80 80" aria-hidden="true">
    <path d="M40 4c9-2 12 5 19 7s14 5 14 13 6 12 3 19-2 14-8 18-8 12-16 12-13 6-20 3-15 0-19-7-11-9-10-17-4-14 1-20 5-14 13-17 14-9 23-11z" fill="#c8412b" />
    <circle cx="40" cy="40" r="23" fill="#a9311d" />
    <path d="M40 22l15.6 9v18L40 58l-15.6-9V31z" fill="none" stroke="#f3a394" strokeWidth="3" strokeLinejoin="round" />
    <path d="M40 31l7.8 4.5v9L40 49l-7.8-4.5v-9z" fill="#f3a394" />
  </svg>
);

const Kosnica27 = () => (
  <svg className="pk-kosnica" viewBox="-50 -78 100 92" aria-hidden="true">
    <ellipse cy="6" rx="48" ry="7" fill="#7c9a35" />
    <path d="M-22-2h44V8h-5V2h-34v6h-5z" fill="#8d6433" /><path d="M-27-3h40v3h-40z" fill="#b98748" />
    <path d="M-24-27h34v24h-34z" fill="#2a6bb8" /><path d="M10-27h14v24H10z" fill="#1d4f8e" />
    <path d="M-24-51h34v24h-34z" fill="#f7f1e2" /><path d="M10-51h14v24H10z" fill="#dcd1b8" />
    <path d="M-13-44h12v2.6h-12zM-18-5.4h20V-3h-20z" fill={INK} />
    <path d="M-27-60h38v9h-38z" fill="#dfe5e6" /><path d="M11-60h16v9H11z" fill="#a4b0b5" />
    <text x="-7" y="-10" textAnchor="middle" fontFamily="Playfair Display,Georgia,serif" fontWeight="700" fontSize="11" fill="#fffdf7">27</text>
  </svg>
);

const Polje = ({ oznaka, siroko, children }: { oznaka: string; siroko?: boolean; children: ReactNode }) => (
  <label className={`pk-polje${siroko ? " siroko" : ""}`}>
    <span>{oznaka}</span>
    {children}
  </label>
);

/* ------------------------------------------------------------------- forma */

type Status = "idle" | "sending" | "sent" | "error";

export const KontaktForma = () => {
  const root = useRef<HTMLDivElement>(null);
  const hvala = useRef<HTMLParagraphElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    // Formspree prikaže svako polje kao jedan red, zato izbor ide kao jedan tekst
    const izbor = data.getAll("proizvodi").join(", ");
    data.delete("proizvodi");
    if (izbor) data.set("zanima_me", izbor);

    setStatus("sending");
    try {
      await send(data);
    } catch (err) {
      console.error(err);
      setStatus("error"); // tekst ostaje u pismu, pa se može poslati ponovo
      return;
    }
    if (root.current) await posaljiPismo(root.current);
    if (!root.current) return; // posjetilac je u međuvremenu otišao na drugu stranicu
    const gotovo = presloziVisinu(root.current, () => flushSync(() => setStatus("sent")));
    form.reset();
    hvala.current?.focus({ preventScroll: true });
    await gotovo;
    root.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const novo = () => {
    if (root.current) void presloziVisinu(root.current, () => flushSync(() => setStatus("idle")));
    root.current?.querySelector<HTMLInputElement>("[name=name]")?.focus();
  };

  return (
    <div ref={root} className="pk-pismo" data-stanje={status}>
      <div className="pk-sve">
        <div className="pk-iza" />
        <form onSubmit={onSubmit} aria-label="Pošaljite nam poruku">
          <div className="pk-papir">
            <Markica />
            <p className="pk-dragi">Dragi pčelari,</p>
            <Polje oznaka="Ime i prezime" siroko>
              <input id="name" name="name" autoComplete="name" required />
            </Polje>
            <Polje oznaka="Email">
              <input id="email" name="email" type="email" autoComplete="email" required />
            </Polje>
            <Polje oznaka="Telefon (nije obavezno)">
              <input id="phone" name="phone" type="tel" autoComplete="tel" />
            </Polje>
            <fieldset className="siroko">
              <legend>Zanima me</legend>
              <div className="pk-izbor">
                {proizvodi.map((p, i) => (
                  <label key={p.ime}>
                    <input type="checkbox" name="proizvodi" value={p.ime} />
                    <MalaTegla id={`pk-t${i}`} boja={p.boja} oblik={p.oblik} />
                    <span>{p.ime}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <Polje oznaka="Poruka" siroko>
              <textarea id="message" name="message" required rows={4} placeholder="Npr. dvije tegle bagremovog, dolazimo u subotu" />
            </Polje>
            {/* Zamka za spam: ljudi ovo polje ne vide */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
          </div>
          <div className="pk-dzep">
            <button type="submit" className="pm-sipi" data-pcela-stop aria-disabled={status === "sending"}>
              {status === "sending" ? "Šaljem..." : "Pošalji pismo"}
            </button>
            <p role="status">{status === "error" && `Pismo nije poslano. Pokušajte ponovo${INFO.telefon ? ` ili nazovite ${INFO.telefon}` : ""}.`}</p>
          </div>
        </form>
        <div className="pk-klapna" />
        <Pecat />
        <div className="pk-nosac"><Pcelica /></div>
      </div>

      <div className="pk-hvala" hidden={status !== "sent"}>
        <div className="pk-scena"><Kosnica27 /><Pcelica /></div>
        <p ref={hvala} tabIndex={-1} className="pk-naslov">Pismo je stiglo u košnicu</p>
        <p>Hvala, javljamo se uskoro.</p>
        <button type="button" className="pm-sipi" onClick={novo}>Napiši novo</button>
      </div>
    </div>
  );
};

/** Sekcija za početnu stranicu */
const KontaktSekcija = () => (
  <section id="kontakt" className="ps pk">
    <div className="pk-red">
      <div className="pk-lijevo">
        <h2>Posjetite nas ili naručite</h2>
        <p>Želite probati naš med? Napišite šta vas zanima i koliko tegli, pa se dogovorimo za dostavu ili posjetu u Brodu.</p>
        <Putokaz />
      </div>
      <KontaktForma />
    </div>
  </section>
);

export default KontaktSekcija;
