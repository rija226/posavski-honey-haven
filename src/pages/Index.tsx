import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TreePine, Leaf, Award, MapPin, Star, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  <section className="relative min-h-screen flex items-center justify-center">
    <div
      className="absolute inset-0 bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="absolute inset-0 bg-charcoal/50" />
    </div>
    <motion.div
      initial="hidden"
      animate="visible"
      variants={stagger}
      className="relative z-10 text-center text-white px-4 max-w-3xl"
    >
      <motion.h1 variants={fadeInUp} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
        Prirodni med iz srca Posavine
      </motion.h1>
      <motion.p variants={fadeInUp} className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
        Porodična pčelarska tradicija — sa ljubavlju proizvodimo med vrhunskog kvaliteta već skoro 15 godina.
      </motion.p>
      <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button asChild size="lg" className="bg-primary hover:bg-honey-dark text-primary-foreground font-semibold px-8">
          <Link to="/proizvodi">Naši proizvodi</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="border-2 border-white text-white bg-white/10 hover:bg-white/20 font-semibold px-8">
          <Link to="/o-nama">Saznaj više</Link>
        </Button>
      </motion.div>
    </motion.div>
  </section>
);

/* ─── ABOUT PREVIEW ─── */
const AboutPreview = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
          <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">O nama</motion.span>
          <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
            Naša porodična priča
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed mb-4">
            Pčelarstvo u našoj porodici traje već skoro 15 godina. Ono što je počelo kao hobi i ljubav prema pčelama, preraslo je u porodičnu tradiciju koja se njeguje iz generacije u generaciju.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed mb-8">
            Naši pčelinjaci se nalaze u srcu Posavine, okruženi netaknutom prirodom i bogatom florom koja daje medu poseban karakter i kvalitet.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/o-nama">Naša priča <ChevronRight size={16} className="ml-1" /></Link>
            </Button>
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img src={heroAbout} alt="Pčelinjaci u Posavini" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" loading="lazy" />
        </motion.div>
      </div>
    </div>
  </section>
);

/* ─── WHY CHOOSE US ─── */
const whyCards = [
  { icon: TreePine, title: "Porodična tradicija", desc: "Skoro 15 godina pčelarske tradicije u porodici." },
  { icon: Leaf, title: "Prirodna proizvodnja", desc: "Bez aditiva, pesticida i umjetnih dodataka." },
  { icon: Award, title: "Vrhunski kvalitet", desc: "Svaki proizvod prolazi stroge kontrole kvaliteta." },
  { icon: MapPin, title: "Posavski terroir", desc: "Bogata flora Posavine daje medu jedinstveni okus." },
];

const WhyChooseUs = () => (
  <section className="py-20 md:py-28 bg-cream">
    <div className="container mx-auto px-4">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
        <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Zašto mi</motion.span>
        <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">
          Zašto izabrati Posavski Med?
        </motion.h2>
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {whyCards.map((card) => (
          <motion.div key={card.title} variants={fadeInUp} className="bg-background rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-honey-light flex items-center justify-center">
              <card.icon size={26} className="text-primary" />
            </div>
            <h3 className="font-heading text-lg font-semibold mb-2">{card.title}</h3>
            <p className="text-sm text-muted-foreground">{card.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

/* ─── FEATURED PRODUCTS ─── */
const products = [
  { name: "Livadski med", desc: "Bogat i aromatičan med sa posavskih livada, pun vitamina i minerala.", image: heroProducts },
  { name: "Bagremov med", desc: "Svijetli, blagi med od bagrema — idealan za svakodnevnu upotrebu.", image: heroProducts },
  { name: "Propolis", desc: "Prirodni antibiotik — propolis za jačanje imuniteta i zaštitu organizma.", image: heroProducts },
];

const FeaturedProducts = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
        <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Proizvodi</motion.span>
        <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Naši proizvodi</motion.h2>
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map((p) => (
          <motion.div key={p.name} variants={fadeInUp} className="bg-background rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group">
            <div className="overflow-hidden aspect-[4/3]">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
            </div>
            <div className="p-6">
              <h3 className="font-heading text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <div className="text-center mt-12">
        <Button asChild size="lg" className="bg-primary hover:bg-honey-dark text-primary-foreground font-semibold px-8">
          <Link to="/proizvodi">Svi proizvodi</Link>
        </Button>
      </div>
    </div>
  </section>
);

/* ─── GALLERY ─── */
const galleryImages = [heroImage, heroAbout, heroProducts, heroImage, heroAbout, heroProducts, heroImage, heroAbout];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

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
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 text-white/80 hover:text-white z-50"
              aria-label="Zatvori"
            >
              <X size={32} />
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl font-light px-3 py-2"
              onClick={(e) => { e.stopPropagation(); setLightbox((prev) => (prev! > 0 ? prev! - 1 : galleryImages.length - 1)); }}
              aria-label="Prethodna"
            >
              ‹
            </button>
            <img
              src={galleryImages[lightbox]}
              alt={`Galerija ${lightbox + 1}`}
              className="max-h-[85vh] max-w-[90vw] object-contain rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white text-4xl font-light px-3 py-2"
              onClick={(e) => { e.stopPropagation(); setLightbox((prev) => (prev! < galleryImages.length - 1 ? prev! + 1 : 0)); }}
              aria-label="Sljedeća"
            >
              ›
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

/* ─── STATS BAR ─── */
const stats = [
  { value: "[X]", label: "Košnica" },
  { value: "15", label: "Godina tradicije" },
  { value: "[X]", label: "Zadovoljnih kupaca" },
  { value: "[X]kg", label: "Meda godišnje" },
];

const StatsBar = () => (
  <section className="bg-primary py-14">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-primary-foreground">
        {stats.map((s) => (
          <div key={s.label}>
            <div className="font-heading text-3xl md:text-4xl font-bold mb-1">{s.value}</div>
            <div className="text-sm text-primary-foreground/80">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─── TESTIMONIALS ─── */
const testimonials = [
  { name: "Marko P.", location: "Brod", quote: "Najbolji med koji sam ikad probao. Osjeti se razlika u kvalitetu!", initials: "MP", rating: 5 },
  { name: "Ana S.", location: "Sarajevo", quote: "Naručujem već godinama. Med je uvijek svjež i prirodnog ukusa.", initials: "AS", rating: 5 },
  { name: "Ivan K.", location: "Doboj", quote: "Propolis mi je pomogao za imunitet. Preporučujem svima!", initials: "IK", rating: 5 },
];

const Testimonials = () => (
  <section className="py-20 md:py-28">
    <div className="container mx-auto px-4">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
        <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Iskustva</motion.span>
        <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Šta kažu naši kupci</motion.h2>
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((t) => (
          <motion.div key={t.name} variants={fadeInUp} className="bg-background border border-border rounded-xl p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-honey-light flex items-center justify-center font-heading font-bold text-primary">
                {t.initials}
              </div>
              <div>
                <div className="font-semibold">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.location}</div>
              </div>
            </div>
            <div className="flex gap-1 mb-3">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={16} className="fill-primary text-primary" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic">"{t.quote}"</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

/* ─── AWARDS ─── */
const awards = [
  { title: "Certifikat kvaliteta", year: "2020", desc: "Potvrda vrhunskog kvaliteta našeg meda." },
  { title: "Regionalna nagrada", year: "2022", desc: "Priznanje za doprinos pčelarstvu u Posavini." },
  { title: "Eko proizvod", year: "2023", desc: "Certifikat za ekološku proizvodnju meda." },
];

const Awards = () => (
  <section className="py-20 md:py-28 bg-cream">
    <div className="container mx-auto px-4">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
        <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Priznanja</motion.span>
        <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Nagrade i certifikati</motion.h2>
      </motion.div>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {awards.map((a) => (
          <motion.div key={a.title} variants={fadeInUp} className="bg-background rounded-xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary flex items-center justify-center">
              <Award size={28} className="text-primary-foreground" />
            </div>
            <span className="inline-block px-3 py-1 bg-honey-light text-primary rounded-full text-xs font-semibold mb-3">{a.year}</span>
            <h3 className="font-heading text-lg font-semibold mb-2">{a.title}</h3>
            <p className="text-sm text-muted-foreground">{a.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
);

/* ─── CTA BAND ─── */
const CTABand = () => (
  <section className="bg-primary py-16">
    <div className="container mx-auto px-4 text-center">
      <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
        Posjetite nas ili naručite
      </h2>
      <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
        Želite probati naš med? Kontaktirajte nas direktno ili nas posjetite u Brodu.
      </p>
      <Button asChild size="lg" className="bg-charcoal hover:bg-charcoal-light text-white font-semibold px-8">
        <Link to="/kontakt">Kontaktirajte nas</Link>
      </Button>
    </div>
  </section>
);

/* ─── HOME PAGE ─── */
const Index = () => {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <WhyChooseUs />
      <FeaturedProducts />
      <Gallery />
      <StatsBar />
      <Testimonials />
      <Awards />
      <CTABand />
    </>
  );
};

export default Index;
