/** Pokreće let pčele u sekciji "Naš put", jednom, kad sekcija dođe na ekran. */
export function pokreniPut(el: HTMLElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  el.classList.add("ceka-put");
  const io = new IntersectionObserver(
    ([s]) => {
      if (!s.isIntersecting) return;
      io.disconnect();
      el.classList.replace("ceka-put", "na-putu");
    },
    { threshold: 0.35 },
  );
  io.observe(el);
  return () => {
    io.disconnect();
    el.classList.remove("ceka-put", "na-putu");
  };
}
