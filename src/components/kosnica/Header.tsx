import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Scena, { type Motiv } from "./Scena";
import "./zaglavlje.css";

const linkovi = [
  { label: "Početna", to: "/" },
  { label: "O nama", to: "/o-nama" },
  { label: "Proizvodi", to: "/proizvodi" },
  { label: "Blog", to: "/blog" },
];

/** Crtež na dnu menija na telefonu, isti kao u zaglavlju te stranice */
const motivZa = (pathname: string): Motiv =>
  pathname.startsWith("/proizvodi") ? "tegle" : pathname.startsWith("/blog") ? "sace" : pathname.startsWith("/kontakt") ? "pismo" : "kosnice";

const Logo = () => (
  <svg viewBox="0 0 36 40" aria-hidden="true">
    <defs>
      <clipPath id="pm-hex">
        <path d="M18 2l15.6 9v18L18 38 2.4 29V11z" />
      </clipPath>
    </defs>
    <g clipPath="url(#pm-hex)">
      <path fill="#fff3d0" d="M0 0h36v40H0z" />
      <path className="nivo" fill="#f0b53b" d="M-4 8c7-5 13-5 20 0s13 5 24 0v40H-4z" />
    </g>
    <path d="M18 2l15.6 9v18L18 38 2.4 29V11z" fill="none" stroke="#2c2621" strokeWidth="2.6" strokeLinejoin="round" />
  </svg>
);

const Header = () => {
  const { pathname } = useLocation();
  const [otvoren, setOtvoren] = useState(false);

  useEffect(() => setOtvoren(false), [pathname]);

  // Dok je meni otvoren: stranica ispod ne skrola, Escape i širi prozor ga zatvaraju
  useEffect(() => {
    if (!otvoren) return;
    const zatvori = () => setOtvoren(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && zatvori();
    const siroko = window.matchMedia("(min-width: 781px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    siroko.addEventListener("change", zatvori);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      siroko.removeEventListener("change", zatvori);
    };
  }, [otvoren]);

  // /blog/neki-clanak takođe označava Blog
  const aktivan = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  const nav = (label: string) => (
    <nav className="pm-nav" aria-label={label}>
      {linkovi.map((l) => (
        <Link key={l.to} to={l.to} onClick={() => setOtvoren(false)} aria-current={aktivan(l.to) ? "page" : undefined}>
          {l.label}
        </Link>
      ))}
    </nav>
  );
  const kontakt = (
    <Link to="/kontakt" className="pm-sipi" onClick={() => setOtvoren(false)} aria-current={aktivan("/kontakt") ? "page" : undefined}>
      Kontakt
    </Link>
  );

  return (
    <header className="pm-top">
      <div className="pm-bar">
        <Link to="/" className="pm-logo">
          <Logo />
          Posavski Med
        </Link>
        {nav("Glavni meni")}
        {kontakt}
        <button
          type="button"
          className="pm-burger"
          aria-label={otvoren ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={otvoren}
          aria-controls="pm-meni"
          onClick={() => setOtvoren((v) => !v)}
        >
          <i />
          <i />
          <i />
        </button>
      </div>
      <div id="pm-meni" className={`pm-meni${otvoren ? " otvoren" : ""}`}>
        {nav("Meni na telefonu")}
        {kontakt}
        {otvoren && <Scena motiv={motivZa(pathname)} id="pm-meni" />}
      </div>
    </header>
  );
};

export default Header;
