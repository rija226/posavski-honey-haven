import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/**
 * Poruke šalje Formspree. U .env dodaj: VITE_FORMSPREE_ID=tvoj_id
 * Za drugi servis promijeni samo funkciju send().
 */
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID as string | undefined;

async function send(data: FormData) {
  if (!FORM_ID) throw new Error("Nedostaje VITE_FORMSPREE_ID u .env");
  const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Formspree je vratio ${res.status}`);
}

type Status = "idle" | "sending" | "sent" | "error";

export const KontaktForma = () => {
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await send(new FormData(form));
      form.reset();
      (document.activeElement as HTMLElement | null)?.blur();
      setStatus("sent");
      window.dispatchEvent(new Event("pcela:leti")); // pčela odleti s porukom
    } catch (err) {
      console.error(err);
      setStatus("error"); // tekst ostaje u formi, pa se može poslati ponovo
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <Label htmlFor="name">Ime i prezime</Label>
        <Input id="name" name="name" autoComplete="name" required placeholder="Vaše ime" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required placeholder="vas@email.com" className="mt-1.5" />
      </div>
      <div>
        <Label htmlFor="phone">Telefon</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+387 ..." className="mt-1.5" />
      </div>
      <div className="sm:col-span-2">
        <Label htmlFor="message">Poruka</Label>
        <Textarea id="message" name="message" required rows={5} placeholder="Npr. dvije tegle bagremovog meda" className="mt-1.5" />
      </div>

      {/* Zamka za spam: ljudi ovo polje ne vide */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="sm:col-span-2">
        <Button type="submit" size="lg" disabled={status === "sending"} data-pcela-stop className="bg-charcoal hover:bg-charcoal-light text-white font-semibold px-8">
          {status === "sending" ? "Šaljem..." : "Pošalji poruku"}
        </Button>
        <p role="status" className="mt-3 min-h-6 text-sm">
          {status === "sent" && "Hvala, javljamo se uskoro."}
          {status === "error" && "Poruka nije poslana. Pokušajte ponovo ili nas nazovite."}
        </p>
      </div>
    </form>
  );
};

/** Sekcija za početnu stranicu, umjesto <CTABand /> */
const KontaktSekcija = () => (
  <section id="kontakt" className="py-20 md:py-28">
    <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-20">
      <div>
        <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight">Posjetite nas ili naručite</h2>
        <p className="mt-4 max-w-md text-muted-foreground leading-relaxed">
          Želite probati naš med? Napišite šta vas zanima i koliko tegli, pa se dogovorimo za dostavu ili posjetu u Brodu.
        </p>
      </div>
      <div className="rounded-xl bg-cream p-6 md:p-8">
        <KontaktForma />
      </div>
    </div>
  </section>
);

export default KontaktSekcija;
