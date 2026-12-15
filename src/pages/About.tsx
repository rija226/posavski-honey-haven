import { motion } from "framer-motion";
import HeroBanner from "@/components/HeroBanner";
import heroAbout from "@/assets/hero-about.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

const milestones = [
  { year: "~2011", title: "Početak", desc: "Ljubav prema pčelama i prirodi dovela nas je do prvih košnica." },
  { year: "~2015", title: "Rast", desc: "Proširili smo pčelinjak i počeli redovnu proizvodnju meda." },
  { year: "~2018", title: "Kvalitet", desc: "Fokus na vrhunski kvalitet i prirodnu proizvodnju donosi prve pohvale." },
  { year: "~2022", title: "Prepoznatljivost", desc: "Posavski Med postaje prepoznatljiv brend u regionu." },
  { year: "Danas", title: "Tradicija živi", desc: "Nastavaljamo da njegujemo porodičnu tradiciju sa istom strašću." },
];

const values = [
  { title: "Prirodnost", desc: "Bez ikakvih aditiva, pesticida i hemijskih sredstava. Naš med je onakav kakav ga pčele naprave." },
  { title: "Kvalitet", desc: "Svaki proizvod prolazi stroge interne kontrole kvaliteta prije nego dođe do vas." },
  { title: "Porodica", desc: "Pčelarstvo za nas nije posao — to je porodična vrijednost koju prenosimo na naredne generacije." },
  { title: "Održivost", desc: "Brinemo o pčelama i okolišu. Odgovorno pčelarenje je temelj naše filozofije." },
];

const About = () => {
  return (
    <>
      <HeroBanner title="O nama" subtitle="Upoznajte porodicu iza Posavskog Meda" backgroundImage={heroAbout} />

      {/* Family Story */}
      <section className="py-20 md:py-28 overflow-x-clip">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Naša priča</motion.span>
              <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6">
                Od ljubavi do tradicije
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed mb-4">
                Naša pčelarska priča počela je prije skoro 15 godina, kada smo dobili prve košnice. Ono što je započelo kao hobi i znatiželja prema fascinantnom svijetu pčela, brzo je preraslo u nešto mnogo više — u životnu strast i porodičnu tradiciju.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed mb-4">
                Smješteni u srcu Posavine, okruženi bogatom florom i netaknutom prirodom, naši pčelinjaci uživaju u idealnim uslovima za proizvodnju meda vrhunskog kvaliteta.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-muted-foreground leading-relaxed">
                Danas, Posavski Med predstavlja plod rada cijele porodice — od brige o pčelama, preko vrcanja meda, do svakog teglića koji stigne do vaših domova. Svaki naš proizvod nosi priču o tradiciji, ljubavi i posvećenosti.
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <img src={heroAbout} alt="Porodica i pčelinjaci" className="rounded-lg shadow-xl w-full object-cover aspect-[4/3]" loading="lazy" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Miljenici</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Naš put</motion.h2>
          </motion.div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="flex gap-6 mb-10 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-bold text-xs">
                    {m.year}
                  </div>
                  {i < milestones.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                </div>
                <div className="pt-2 pb-6">
                  <h3 className="font-heading text-lg font-semibold mb-1">{m.title}</h3>
                  <p className="text-sm text-muted-foreground">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-14">
            <motion.span variants={fadeInUp} className="text-primary font-semibold text-sm uppercase tracking-widest">Vrijednosti</motion.span>
            <motion.h2 variants={fadeInUp} className="font-heading text-3xl md:text-4xl font-bold mt-2">Naši principi</motion.h2>
          </motion.div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {values.map((v) => (
              <motion.div key={v.title} variants={fadeInUp} className="bg-cream rounded-xl p-8">
                <h3 className="font-heading text-xl font-semibold mb-3 text-primary">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;
