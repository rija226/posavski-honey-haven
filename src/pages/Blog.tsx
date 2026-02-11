import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import HeroBanner from "@/components/HeroBanner";
import heroAbout from "@/assets/hero-about.jpg";
import heroHome from "@/assets/hero-home.jpg";
import heroProducts from "@/assets/hero-products.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

export const blogPosts = [
  {
    id: "zasto-je-med-zdrav",
    title: "Zašto je med zdrav? 7 razloga da ga uvrstite u ishranu",
    date: "15. januar 2026.",
    excerpt: "Med je jedan od najstarijih prirodnih lijekova. Saznajte zašto bi trebao biti dio vaše svakodnevne ishrane.",
    image: heroHome,
    content: `Med je stoljećima poznat kao jedan od najvrednijih poklona prirode. Bogat antioksidansima, vitaminima i mineralima, med pruža brojna zdravstvena dobra.\n\nOd jačanja imuniteta do poboljšanja probave, ovaj zlatni eliksir zaslužuje posebno mjesto u vašoj kuhinji. Redovna konzumacija meda može pomoći u borbi protiv prehlade, poboljšati kvalitet sna i dati vam energiju za cijeli dan.\n\nVažno je koristiti samo prirodni, neobrađeni med — poput onog koji mi proizvodimo u našim pčelinjacima u Posavini.`,
  },
  {
    id: "kako-pcelari-brinu-o-pcelama",
    title: "Kako pčelari brinu o pčelama tokom zime?",
    date: "28. decembar 2025.",
    excerpt: "Zima je izazovno vrijeme za pčele i pčelare. Otkrijte kako pripremamo naše košnice za hladne mjesece.",
    image: heroAbout,
    content: `Priprema pčela za zimu počinje već krajem ljeta. Kao odgovorni pčelari, vodimo računa da svaka košnica ima dovoljno hrane, da je zaštićena od vjetra i vlage, i da je zajednica zdrava.\n\nKoristimo isključivo prirodne metode zaštite. Zimski pregled košnica je rijedak ali pažljiv — svaki poremećaj može stresirati pčele.\n\nNaša porodična filozofija je jasna: zdrave pčele = kvalitetan med. Zato ulaganje u njihovu dobrobit nikad ne dovodimo u pitanje.`,
  },
  {
    id: "propolis-prirodni-antibiotik",
    title: "Propolis — prirodni antibiotik iz košnice",
    date: "10. novembar 2025.",
    excerpt: "Propolis ima snažno antimikrobno djelovanje. Naučite kako ga pravilno koristiti za zdravlje.",
    image: heroProducts,
    content: `Propolis je smolasta tvar koju pčele koriste za zaštitu košnice od bakterija, virusa i gljivica. Upravo ta moć čini ga jednim od najjačih prirodnih antibiotika.\n\nKoristi se za jačanje imuniteta, liječenje upala grla, rana na koži, i mnogo toga. Kapi propolisa u vodi ili mlijeku su jednostavan način za uključivanje ovog proizvoda u svakodnevnu rutinu.\n\nNaš propolis je čist, ručno prikupljen i pažljivo obrađen, zadržavajući sva svoja prirodna svojstva.`,
  },
  {
    id: "razlika-izmedju-vrsta-meda",
    title: "Razlika između vrsta meda — koji je najbolji za vas?",
    date: "5. oktobar 2025.",
    excerpt: "Bagremov, lipov, livadski, šumski… Svaka vrsta meda ima svoje posebne karakteristike i primjenu.",
    image: heroHome,
    content: `Mnogi ljudi ne znaju da med nije samo "med" — svaka vrsta ima jedinstveni profil okusa, boju, teksturu i zdravstvene koristi.\n\nBagremov med je blag i idealan za djecu. Lipov med pomaže kod prehlade. Livadski med je bogat raznolikošću. Šumski med je pun minerala.\n\nIzbor zavisi od vaših potreba i ukusa. Mi vam preporučujemo da probate svaki i pronađete svog favorita!`,
  },
  {
    id: "pcelarstvo-i-okolina",
    title: "Pčelarstvo i zaštita okoline — zašto su pčele važne",
    date: "20. septembar 2025.",
    excerpt: "Pčele oprašuju trećinu hrane koju jedemo. Saznajte zašto je njihov opstanak ključan za planet.",
    image: heroAbout,
    content: `Pčele su među najvažnijim bićima na planeti. Oprašuju oko 75% usjeva koji čine osnovu naše ishrane.\n\nNažalost, populacija pčela globalno opada zbog pesticida, gubitka staništa i klimatskih promjena. Kao pčelari, mi smo na prvoj liniji zaštite — prakticiramo odgovorno pčelarenje, bez pesticida i s fokusom na dobrobit pčelinjih zajednica.\n\nPodržati lokalne pčelare znači podržati i očuvanje okoline.`,
  },
  {
    id: "med-u-kuhinji",
    title: "Med u kuhinji — 5 kreativnih načina upotrebe",
    date: "8. avgust 2025.",
    excerpt: "Med nije samo za čaj! Otkrijte kreativne načine kako da koristite med u svakodnevnoj kuhinji.",
    image: heroProducts,
    content: `Med je nevjerovatno svestran sastojak. Osim klasičnog dodavanja u čaj, evo pet kreativnih načina upotrebe:\n\n1. Marinada za meso — kombinujte med, senf i začine\n2. Salata dressing — med, maslinovo ulje i limun\n3. Smoothie — kašika meda za prirodnu slatkoću\n4. Domaća granola — med kao prirodno ljepilo\n5. Glazura za peciva — za savršenu zlatnu koricu\n\nProbajte i uvjerite se — jednom kad počnete kuhati sa medom, nema povratka!`,
  },
];

const Blog = () => {
  return (
    <>
      <HeroBanner title="Blog" subtitle="Edukativni sadržaji o pčelarstvu, medu i prirodi" backgroundImage={heroAbout} />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <motion.div key={post.id} variants={fadeInUp}>
                <Link to={`/blog/${post.id}`} className="group block bg-background border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <CalendarDays size={14} />
                      {post.date}
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                    <span className="inline-block mt-4 text-sm font-semibold text-primary">Pročitaj više →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Blog;
