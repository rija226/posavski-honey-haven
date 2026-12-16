const cekaj = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** Pismo se presavije u kovertu, dobije pečat i pčela ga odnese. Traje oko 3,4 s. */
export async function posaljiPismo(root: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("pakuje");
  await cekaj(2000);
  root.classList.add("leti");
  window.dispatchEvent(new Event("pcela:leti")); // i pčela vodič na početnoj poleti
  await cekaj(1350);
}

/** Promijeni sadržaj, a visinu prilagodi postepeno da stranica ne skoči */
export async function presloziVisinu(root: HTMLElement, promijeni: () => void) {
  const prije = root.offsetHeight;
  promijeni();
  root.classList.remove("pakuje", "leti");
  const poslije = root.offsetHeight;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  await root.animate([{ height: `${prije}px` }, { height: `${poslije}px` }], { duration: 450, easing: "cubic-bezier(.3,.7,.3,1)" }).finished;
}
