import { motion } from "framer-motion";
import HeroBanner from "@/components/HeroBanner";
import heroProducts from "@/assets/hero-products.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const allProducts = [
  {
    name: "Livadski med",
    desc: "Prirodni poliflori med sa posavskih livada, bogat vitaminima i mineralima.",
    benefits: "Jača imunitet, izvor energije, poboljšava probavu.",
    usage: "Idealan za svakodnevnu upotrebu — u čaju, sa hljebom ili čistom kašikom.",
  },
  {
    name: "Bagremov med",
    desc: "Svijetli, blagi med od bagrema — jedan od najcjenjenijih vrsta meda.",
    benefits: "Lako probavljiv, pogodan za djecu i osobe sa osjetljivim želucem.",
    usage: "Savršen za zaslađivanje čaja i deserata.",
  },
  {
    name: "Lipov med",
    desc: "Aromatičan med sa karakterističnim mirisom lipe.",
    benefits: "Prirodno smiruje, pomaže kod prehlada i bolova u grlu.",
    usage: "Preporučuje se u toplom čaju, posebno u zimskim mjesecima.",
  },
  {
    name: "Šumski med",
    desc: "Tamni, intenzivnog okusa med iz šumskih predjela Posavine.",
    benefits: "Bogat antioksidansima i mineralima.",
    usage: "Idealan za pripremu energetskih napitaka i kao dodatak cerealima.",
  },
  {
    name: "Propolis",
    desc: "Prirodni antibiotik koji pčele proizvode za zaštitu košnice.",
    benefits: "Jača imunitet, antivirusno i antibakterijsko djelovanje.",
    usage: "Kapi propolisa u vodi ili direktno na kašiku.",
  },
  {
    name: "Med u saću",
    desc: "Potpuno prirodan med u svom originalnom pakovanju — saću.",
    benefits: "Sadrži vosak i propolis — maksimalna nutritivna vrijednost.",
    usage: "Služi se uz sir, voće ili kao dekorativni element na stolu.",
  },
];

const Products = () => {
  return (
    <>
      <HeroBanner title="Proizvodi" subtitle="Čist, prirodan, sa ljubavlju proizveden" backgroundImage={heroProducts} />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.map((p) => (
              <motion.div key={p.name} variants={fadeInUp} className="bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] bg-honey-light flex items-center justify-center">
                  <img src={heroProducts} alt={p.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-semibold mb-2">{p.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{p.desc}</p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-semibold text-primary">Korist: </span>
                      <span className="text-muted-foreground">{p.benefits}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-primary">Upotreba: </span>
                      <span className="text-muted-foreground">{p.usage}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Products;
