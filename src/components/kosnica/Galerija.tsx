import { useRef, useState, type KeyboardEvent } from "react";

export type Slika = { src: string; alt: string };

/**
 * Mozaik galerija. Najljepše izgleda s 8 slika:
 * prva je velika (2x2), zadnja široka (2x1), ostale su male.
 */
const Galerija = ({ slike }: { slike: Slika[] }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [n, setN] = useState(0);
  const step = (d: number) => setN((i) => (i + d + slike.length) % slike.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  };

  return (
    <section id="galerija" className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-5xl font-bold">Iz naših pčelinjaka</h2>
        <p className="mt-3 text-muted-foreground">Posavina, od livade do tegle.</p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 [grid-auto-rows:36vw] md:[grid-auto-rows:clamp(120px,17vw,232px)]">
          {slike.map((s, i) => (
            <button
              key={s.src + i}
              type="button"
              aria-label={`Uvećaj: ${s.alt}`}
              onClick={() => {
                setN(i);
                dialog.current?.showModal();
              }}
              className={`group overflow-hidden rounded-lg cursor-zoom-in ${
                i === 0 ? "col-span-2 row-span-2" : i === slike.length - 1 ? "col-span-2" : ""
              }`}
            >
              <img src={s.src} alt={s.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        aria-label="Slika iz galerije"
        className="m-auto w-[min(1100px,94vw)] bg-transparent p-0 text-white backdrop:bg-black/90"
      >
        {slike[n] && <img src={slike[n].src} alt={slike[n].alt} className="max-h-[78vh] w-full rounded-lg object-contain" />}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => step(-1)} className="min-h-12 rounded-md bg-white px-5 font-bold text-charcoal">Prethodna</button>
          <p>{slike[n]?.alt}, {n + 1} od {slike.length}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => step(1)} className="min-h-12 rounded-md bg-white px-5 font-bold text-charcoal">Sljedeća</button>
            <button type="button" onClick={() => dialog.current?.close()} className="min-h-12 rounded-md bg-white px-5 font-bold text-charcoal">Zatvori</button>
          </div>
        </div>
      </dialog>
    </section>
  );
};

export default Galerija;
