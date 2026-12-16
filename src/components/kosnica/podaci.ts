/** Svi podaci za kontakt na jednom mjestu. Prazna polja se ne prikazuju, osim što na putokazu za telefon i email piše "Uskoro". */
export const INFO = {
  aplikacija: "", // link na Google Play ili na stranicu aplikacije
  adresa: "Brod, Bosna i Hercegovina",
  telefon: "", // npr. "+387 ..."
  email: "",
  radnoVrijeme: "", // npr. "Pon do sub, 8 do 18 h"
  facebook: "",
  instagram: "",
};

export const kartaLink = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(INFO.adresa)}`;
