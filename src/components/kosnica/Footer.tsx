import { Link } from "react-router-dom";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import Livada from "./Livada";

/** Popuni šta imaš. Prazna polja se ne prikazuju na sajtu. */
const INFO = {
  aplikacija: "", // link na Google Play ili na stranicu aplikacije
  adresa: "Brod, Bosna i Hercegovina",
  telefon: "", // npr. "+387 ..."
  email: "",
  facebook: "",
  instagram: "",
};

const linkovi = [
  { label: "Početna", to: "/" },
  { label: "O nama", to: "/o-nama" },
  { label: "Proizvodi", to: "/proizvodi" },
  { label: "Blog", to: "/blog" },
  { label: "Kontakt", to: "/kontakt" },
];

const stanja = {
  ok: { naziv: "U redu", traka: "#5f8f2f", tekst: "#3f6a17" },
  pregled: { naziv: "Pregled", traka: "#e0a21b", tekst: "#7a5200" },
  bolest: { naziv: "Bolest", traka: "#c8412b", tekst: "#a52d1a" },
};
const kosnice: (keyof typeof stanja)[] = ["ok", "ok", "pregled", "ok", "bolest", "ok", "ok", "pregled", "ok"];

const Aplikacija = () => (
  <section
    data-pcela-blok
    className="grid overflow-hidden rounded-2xl bg-primary px-6 text-charcoal md:grid-cols-[minmax(0,1fr)_minmax(260px,400px)] md:gap-24 md:px-16 lg:gap-40"
  >
    <div className="self-center py-9 md:py-14">
      <h2 className="font-heading text-3xl font-bold leading-tight md:text-5xl">Pčelarite i vi?</h2>
      <p className="mt-4 max-w-md leading-relaxed">
        Napravili smo Pčelinjak, Android aplikaciju za vođenje pčelinjaka. Pregledi, tretmani, prihrana i vrcanja
        zapisani su po košnici, pa odmah vidite koja traži pregled.
      </p>
      {INFO.aplikacija ? (
        <a
          data-pcela-stop
          href={INFO.aplikacija}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center rounded-md bg-charcoal px-6 font-bold text-white hover:bg-charcoal-light"
        >
          Preuzmi za Android
        </a>
      ) : (
        <span data-pcela-stop className="mt-6 inline-flex min-h-12 items-center rounded-md border-2 border-charcoal px-6 font-bold">
          Uskoro za Android
        </span>
      )}
    </div>

    {/* Crtež ekrana, podaci su primjer */}
    <div aria-hidden="true" className="h-[280px] self-end rounded-t-[34px] bg-[#1c1713] px-3 pt-3 md:mt-12 md:h-[330px]">
      <div className="h-full overflow-hidden rounded-t-3xl bg-cream px-3.5 pt-4">
        <div className="font-heading text-[22px] font-bold leading-none">Pčelinjak</div>
        <div className="mb-3 mt-1.5 text-[13px]">9 košnica, 2 čekaju pregled (primjer)</div>
        <div className="grid grid-cols-3 gap-2">
          {kosnice.map((k, i) => (
            <div key={i} className="rounded-[10px] border-t-[6px] bg-white px-1 pb-2 pt-2 text-center" style={{ borderColor: stanja[k].traka }}>
              <div className="font-heading text-[30px] font-bold leading-none lining-nums">{21 + i}</div>
              <div className="mt-1.5 text-[13px] font-bold leading-none" style={{ color: stanja[k].tekst }}>{stanja[k].naziv}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => {
  const mreze = [
    { naziv: "Facebook", url: INFO.facebook, Icon: Facebook },
    { naziv: "Instagram", url: INFO.instagram, Icon: Instagram },
  ].filter((m) => m.url);

  const stavka = "flex min-h-10 items-center gap-2.5 text-white/80 hover:text-primary";

  return (
    <footer>
      <Livada />
      <div className="bg-charcoal pb-5 pt-8 text-white md:pt-14">
        <div className="container mx-auto px-4">
          <Aplikacija />

          <div className="grid grid-cols-2 gap-x-8 gap-y-9 py-10 md:grid-cols-[1.7fr_1fr_1.2fr] md:gap-x-16 md:py-16">
            <div className="col-span-2 md:col-span-1">
              <div className="font-heading text-3xl font-bold">Posavski Med</div>
              <p className="mt-3 max-w-sm leading-relaxed text-white/80">
                Porodična pčelarska tradicija iz srca Posavine. Već skoro 15 godina proizvodimo prirodni med.
              </p>
              {mreze.length > 0 && (
                <div className="mt-5 flex gap-3">
                  {mreze.map(({ naziv, url, Icon }) => (
                    <a key={naziv} href={url} target="_blank" rel="noopener noreferrer" aria-label={naziv} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-primary hover:text-charcoal">
                      <Icon size={19} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            <nav aria-label="Linkovi u podnožju">
              <h3 className="mb-2 font-heading text-xl font-bold">Stranice</h3>
              {linkovi.map((l) => (
                <Link key={l.to} to={l.to} className={stavka}>{l.label}</Link>
              ))}
            </nav>

            <div>
              <h3 className="mb-2 font-heading text-xl font-bold">Kontakt</h3>
              {INFO.telefon && (
                <a href={`tel:${INFO.telefon.replace(/\s/g, "")}`} className={stavka}><Phone size={17} className="shrink-0 text-primary" />{INFO.telefon}</a>
              )}
              {INFO.email && (
                <a href={`mailto:${INFO.email}`} className={stavka}><Mail size={17} className="shrink-0 text-primary" />{INFO.email}</a>
              )}
              {INFO.adresa && (
                <p className="flex min-h-10 items-center gap-2.5 text-white/80"><MapPin size={17} className="shrink-0 text-primary" />{INFO.adresa}</p>
              )}
            </div>
          </div>

          {/* Mjesto desno na telefonu je za pčelu */}
          <div className="mr-6 flex items-center justify-between gap-4 border-t border-white/15 pt-4 text-[15px] text-white/80 md:mr-0">
            <span>© {new Date().getFullYear()} Posavski Med</span>
            <button
              type="button"
              data-pcela-kraj
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="min-h-12 whitespace-nowrap rounded-md bg-white/10 px-5 font-bold text-white hover:bg-primary hover:text-charcoal"
            >
              Nazad na vrh
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
