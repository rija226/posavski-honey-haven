import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import "./kosnica.css";

/**
 * 3D košnica koja se otvara dok se skrola.
 * Instalacija: npm i three@0.159.0
 * Korištenje u src/pages/Index.tsx, odmah ispod hero sekcije: <Kosnica />
 *
 * Važno: nijedan roditelj ne smije imati overflow: hidden/auto, inače sticky ne radi.
 */
type Fact = [value: string, label: string];
type Chapter = { step?: string; title: string; text: string; facts?: Fact[]; panel?: boolean; cta?: ReactNode };

// Redoslijed prati scenarij T u hiveScene.ts (0 = zatvorena košnica ... 6 = opet zatvorena)
const chapters: Chapter[] = [
  {
    title: "Zavirite u našu košnicu",
    text: "Pratite pčelu i skrolajte polako. Krov se diže, ram izlazi, a na kraju stojite pred saćem punim meda. Košnicu možete i okretati, mišem ili prstom.",
  },
  {
    step: "Dijelovi",
    title: "Kuća na spratove",
    text: "LR košnica se slaže kao kula. Dolje je plodište, gdje društvo živi i podiže leglo. Gore je medište, gdje se sprema višak. Između stoji rešetka kroz koju prođe radilica, a matica ne.",
  },
  {
    step: "Medište",
    title: "Deset ramova u medištu",
    text: "Svaki ram visi na svojim ušima i vadi se zasebno. Pčele između njih ostave tačno onoliko mjesta koliko im treba da prođu.",
    facts: [["448 × 232", "mm, mjere LR rama"]],
  },
  {
    step: "Ram",
    title: "Jedan ram, pun meda",
    text: "Gore su ćelije već zatvorene voskom. Dolje su još otvorene, jer pčele i dalje suše nektar. Vrca se kad je veći dio rama poklopljen.",
  },
  {
    step: "Saće",
    title: "Vosak je znak da je gotovo",
    text: "Nektar je na početku uglavnom voda. Pčele ga prenose iz ćelije u ćeliju i mašu krilima dok se ne zgusne, pa ga tek onda poklope.",
    facts: [["oko 18 %", "vode ostane u zrelom medu"], ["6", "strana ima svaka ćelija"]],
    panel: true,
  },
  {
    step: "Plodište",
    title: "Nađite maticu",
    text: "Duža je od ostalih i nosi bijelu tačku, boju za 2026. Oko nje je poklopljeno leglo, pa prsten polena, a med je u uglovima.",
    facts: [["do 2.000", "jaja na dan u punoj sezoni"], ["21 dan", "od jajeta do radilice"]],
  },
  {
    step: "Kraj",
    title: "Zatvaramo, neka rade",
    text: "Sve je opet na svom mjestu. Višak koji su pčele spremile stigao je u tegle.",
    cta: <Link className="btn" to="/proizvodi">Naši proizvodi</Link>,
  },
];

type Hive = { go: (i: number) => void; destroy: () => void };

const Kosnica = () => {
  const story = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const tags = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const steps = useRef<HTMLElement>(null);
  const hive = useRef<Hive | null>(null);

  useEffect(() => {
    let cancelled = false;

    // Ide direktno na DOM, jer se zove 60 puta u sekundi i ne treba re-render
    const onProgress = (p: number) =>
      Array.from(steps.current?.children ?? []).forEach((el, i) => {
        (el as HTMLElement).style.setProperty("--f", String(Math.min(1, Math.max(0, p - i))));
        if (Math.round(p) === i + 1) el.setAttribute("aria-current", "step");
        else el.removeAttribute("aria-current");
      });

    // Three.js se učitava tek ovdje, pa ne ulazi u glavni bundle
    Promise.all([
      import("three"),
      import("./hiveScene"),
      document.fonts?.load('700 40px "Playfair Display"', "27").catch(() => undefined),
    ])
      .then(([THREE, { createHive }]) => {
        if (cancelled || !list.current) return;
        hive.current = createHive(THREE, {
          story: story.current,
          stage: stage.current,
          view: view.current,
          tags: tags.current,
          secs: Array.from(list.current.children),
          onProgress,
        });
      })
      .catch((e) => console.error("Košnica se nije učitala:", e)); // tekst ostaje čitljiv i bez 3D-a

    return () => {
      cancelled = true;
      hive.current?.destroy();
      hive.current = null;
    };
  }, []);

  return (
    <div className="kosnica">
      <div className="story" ref={story}>
        <div className="stage" ref={stage}>
          <div className="view" ref={view}>
            <div ref={tags} aria-hidden="true" />
          </div>
        </div>

        <div className="chapters" ref={list}>
          {chapters.map((c, i) => (
            <section key={c.title}>
              <div className={`txt${i === 0 ? " open" : ""}${c.panel ? " panel" : ""}`}>
                <h2 className={i === 0 ? "big" : undefined}>{c.title}</h2>
                <p>{c.text}</p>
                {c.facts && (
                  <dl>
                    {c.facts.map(([v, l]) => (
                      <div key={l}>
                        <dt>{v}</dt>
                        <dd>{l}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {i === 0 && (
                  <button type="button" className="btn" data-pcela-start onClick={() => hive.current?.go(1)}>
                    Otvori košnicu
                  </button>
                )}
                {c.cta}
              </div>
            </section>
          ))}
        </div>

        <nav className="steps" ref={steps} aria-label="Dijelovi priče">
          {chapters.slice(1).map((c, i) => (
            <button key={c.step} type="button" onClick={() => hive.current?.go(i + 1)}>
              <span>{c.step}</span>
              <i />
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Kosnica;
