import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import HeroBanner from "@/components/HeroBanner";
import heroAbout from "@/assets/hero-about.jpg";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { visible: { transition: { staggerChildren: 0.15 } } };

const Contact = () => {
  return (
    <>
      <HeroBanner title="Kontakt" subtitle="Javite nam se — tu smo za vas" backgroundImage={heroAbout} />

      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
              <motion.h2 variants={fadeInUp} className="font-heading text-2xl md:text-3xl font-bold mb-6">Pošaljite nam poruku</motion.h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <motion.div variants={fadeInUp}>
                  <Label htmlFor="name">Ime i prezime</Label>
                  <Input id="name" placeholder="Vaše ime" className="mt-1.5" />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="vas@email.com" className="mt-1.5" />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" type="tel" placeholder="+387 ..." className="mt-1.5" />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Label htmlFor="message">Poruka</Label>
                  <Textarea id="message" placeholder="Vaša poruka..." rows={5} className="mt-1.5" />
                </motion.div>
                <motion.div variants={fadeInUp}>
                  <Button type="submit" size="lg" className="bg-primary hover:bg-honey-dark text-primary-foreground font-semibold px-8 w-full sm:w-auto">
                    Pošalji poruku
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* Info + Map */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="space-y-8">
              <motion.h2 variants={fadeInUp} className="font-heading text-2xl md:text-3xl font-bold">Kontakt informacije</motion.h2>

              <motion.div variants={fadeInUp} className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Adresa</div>
                    <div className="text-sm text-muted-foreground">[ADD ADDRESS], Brod, Bosna i Hercegovina</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone size={20} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Telefon</div>
                    <div className="text-sm text-muted-foreground">[ADD PHONE]</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail size={20} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-sm text-muted-foreground">[ADD EMAIL]</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock size={20} className="text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="font-semibold">Radno vrijeme</div>
                    <div className="text-sm text-muted-foreground">[ADD WORKING HOURS]</div>
                  </div>
                </div>
              </motion.div>

              {/* Direct call CTA */}
              <motion.div variants={fadeInUp}>
                <a href="tel:[ADD PHONE]">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold">
                    <Phone size={18} className="mr-2" /> Pozovite nas direktno
                  </Button>
                </a>
              </motion.div>

              {/* Map */}
              <motion.div variants={fadeInUp} className="rounded-xl overflow-hidden shadow-md">
                <iframe
                  title="Lokacija — Brod, BiH"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d45000!2d18.0!3d45.13!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475e1d4b0b3e3d1f%3A0x1!2sBrod%2C+Bosnia+and+Herzegovina!5e0!3m2!1sen!2s!4v1"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
