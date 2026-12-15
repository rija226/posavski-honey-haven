import { useEffect } from "react";

/**
 * Pčela koja vodi posjetioca niz početnu stranicu.
 * Stavi <PcelaVodic /> na kraj stranice na kojoj je i <Kosnica />.
 *
 * Putanju računa sama, iz svih <section> elemenata ispod košnice i footera:
 *   data-pcela-start  odakle kreće (prvi takav element na stranici)
 *   data-pcela-stop   pored čega usput prođe (dugme forme, link aplikacije)
 *   data-pcela-kraj   gdje slijeće ("Nazad na vrh" u footeru)
 * Ko u sistemu ima isključene animacije, pčelu ne vidi.
 */
const PcelaVodic = () => {
  useEffect(() => {
    let cancelled = false;
    let guide: { fly: () => void; destroy: () => void } | undefined;

    const onSent = () => guide?.fly();
    window.addEventListener("pcela:leti", onSent);

    Promise.all([import("three"), import("./beeGuide")])
      .then(([THREE, { createGuide }]) => {
        const story = document.querySelector<HTMLElement>(".kosnica .story");
        const stops = Array.from(document.querySelectorAll<HTMLElement>("[data-pcela-stop]"));
        const sections = Array.from(document.querySelectorAll<HTMLElement>(".kosnica ~ section, footer"));
        if (cancelled || !story || !sections.length) return;
        guide = createGuide(THREE, {
          story,
          steps: story.querySelector(".steps"),
          start: document.querySelector("[data-pcela-start]"),
          sections,
          stops,
          end: document.querySelector("[data-pcela-kraj]"),
          form: stops[0]?.closest("form"),
        });
      })
      .catch((e) => console.error("Pčela se nije učitala:", e));

    return () => {
      cancelled = true;
      window.removeEventListener("pcela:leti", onSent);
      guide?.destroy();
    };
  }, []);

  return null;
};

export default PcelaVodic;
