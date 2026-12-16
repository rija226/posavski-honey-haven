import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Baner from "@/components/kosnica/Baner";
import Kosnica from "@/components/kosnica/Kosnica";
import PcelaVodic from "@/components/kosnica/PcelaVodic";
import KontaktSekcija from "@/components/kosnica/KontaktForma";
import { ONama, ZastoMi, NasiProizvodi } from "@/components/kosnica/Sekcije";
import heroImage from "@/assets/hero-home.jpg";
import heroAbout from "@/assets/hero-about.jpg";
import heroProducts from "@/assets/hero-products.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ─── HERO ─── */
const HeroSection = () => (
  <Baner
    vrsta="hero"
    motiv="kosnice"
    naslov={"Prirodni\u00a0med iz\u00a0srca Posavine"}
    tekst="Porodična pčelarska tradicija — sa ljubavlju proizvodimo med vrhunskog kvaliteta već skoro 15 godina."
  >
    <div className="pm-dugmad">
      <Link to="/proizvodi" className="pm-sipi">Naši proizvodi</Link>
      <Link to="/o-nama" className="pm-sipi svijetlo" data-pcela-start>Saznaj više</Link>
    </div>
  </Baner>
);

/* ─── GALLERY ─── */
const galleryImages = [heroImage, heroAbout, heroProducts, heroImage, heroAbout, heroProducts, heroImage, heroAbout];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const pritisnuto = useRef<EventTarget | null>(null);
  const otvoreno = lightbox !== null;
  const listaj = (d: number) => setLightbox((i) => (i === null ? i : (i + d + galleryImages.length) % galleryImages.length));

  useEffect(() => {
    if (!otvoreno) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") listaj(1);
      if (e.key === "ArrowLeft") listaj(-1);
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [otvoreno]);

  const strelica = "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80";

  return (
    <section className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
          <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Galerija</motion.span>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Iz naših pčelinjaka</motion.h2>
        </motion.div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <motion.div key={i} variants={fadeInUp} className="overflow-hidden rounded-lg aspect-square cursor-pointer" onClick={() => setLightbox(i)}>
              <img src={img} alt={`Galerija ${i + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            // Povlačenje slike koje završi iznad pozadine ne smije zatvoriti galeriju
            onPointerDown={(e) => { pritisnuto.current = e.target; }}
            onClick={(e) => pritisnuto.current === e.currentTarget && setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white/80 hover:text-white z-50"
              aria-label="Zatvori"
            >
              <X size={32} />
            </button>
            <button
              className={`${strelica} left-3`}
              onClick={(e) => { e.stopPropagation(); listaj(-1); }}
              aria-label="Prethodna"
            >
              <ChevronLeft size={28} />
            </button>
            <motion.img
              src={galleryImages[lightbox]}
              alt={`Galerija ${lightbox + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={1}
              onDragEnd={(_, { offset }) => Math.abs(offset.x) > 50 && listaj(offset.x < 0 ? 1 : -1)}
            />
            <button
              className={`${strelica} right-3`}
              onClick={(e) => { e.stopPropagation(); listaj(1); }}
              aria-label="Sljedeća"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* ─── HOME PAGE ─── */
const Index = () => {
  return (
    <>
      <HeroSection />
      <Kosnica />
      <ONama />
      <ZastoMi />
      <NasiProizvodi />
      <Gallery />
      <KontaktSekcija />
      <PcelaVodic />
    </>
  );
};

export default Index;
