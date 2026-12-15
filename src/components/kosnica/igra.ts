import { useEffect, useRef } from "react";

/**
 * Pokreće animacije u elementima s atributom data-igra:
 * jednom kad prvi put dođu na ekran, i ponovo kad se mišem pređe preko njih.
 * Ko u sistemu ima isključene animacije, odmah vidi gotovu sliku.
 */
export function pokreniIgru(root: HTMLElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const els = Array.from(root.querySelectorAll<HTMLElement>("[data-igra]"));
  const satovi = new Set<number>();

  const broji = (el: HTMLElement, kasni: number) => {
    const cilj = Number(el.dataset.broj);
    const start = performance.now() + kasni;
    const korak = (t: number) => {
      const k = Math.min(1, Math.max(0, (t - start) / 1100));
      el.textContent = String(Math.round(cilj * (1 - (1 - k) ** 3)));
      if (k < 1) requestAnimationFrame(korak);
    };
    requestAnimationFrame(korak);
  };

  const igraj = (el: HTMLElement, kasni = 0) => {
    if (el.classList.contains("igra")) return;
    el.style.setProperty("--d", `${kasni}ms`);
    el.classList.remove("ceka");
    el.classList.add("igra");
    el.querySelectorAll<HTMLElement>("[data-broj]").forEach((b) => broji(b, kasni));
    const sat = window.setTimeout(() => {
      el.classList.remove("igra");
      satovi.delete(sat);
    }, 2400 + kasni);
    satovi.add(sat);
  };

  const io = new IntersectionObserver(
    (stavke) => {
      stavke
        .filter((s) => s.isIntersecting)
        .forEach((s, i) => {
          io.unobserve(s.target);
          igraj(s.target as HTMLElement, i * 160);
        });
    },
    { threshold: 0.3 },
  );

  const naUlaz = (e: Event) => igraj(e.currentTarget as HTMLElement);
  els.forEach((el) => {
    if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("ceka");
    io.observe(el);
    el.addEventListener("pointerenter", naUlaz);
    el.addEventListener("focusin", naUlaz);
  });

  return () => {
    io.disconnect();
    satovi.forEach((s) => window.clearTimeout(s));
    els.forEach((el) => {
      el.classList.remove("ceka", "igra");
      el.removeEventListener("pointerenter", naUlaz);
      el.removeEventListener("focusin", naUlaz);
    });
  };
}

export function useIgra<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? pokreniIgru(ref.current) : undefined), []);
  return ref;
}
