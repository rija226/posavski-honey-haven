import type { ReactNode } from "react";
import Scena, { type Motiv } from "./Scena";
import "./zaglavlje.css";
import "./baner.css";

type Props = {
  naslov: string;
  tekst?: ReactNode;
  motiv: Motiv;
  /** hero = početna, preko cijelog ekrana; clanak = manji naslov za blog */
  vrsta?: "hero" | "clanak";
  iznad?: ReactNode;
  children?: ReactNode;
};

/** Zlatno zaglavlje s livadom na dnu, za početnu i sve podstranice */
const Baner = ({ naslov, tekst, motiv, vrsta, iznad, children }: Props) => (
  <section className={`pm-baner${vrsta ? ` ${vrsta}` : ""}`}>
    <div>
      {iznad}
      <h1>{naslov}</h1>
      {tekst && <p>{tekst}</p>}
      {children}
    </div>
    <Scena motiv={motiv} id="pm-baner" />
  </section>
);

export default Baner;
