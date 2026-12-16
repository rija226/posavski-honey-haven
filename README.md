# Posavski Med

Web stranica porodičnog pčelinjaka iz Broda, Bosna i Hercegovina. Predstavlja porodicu, proizvode i blog o
pčelarstvu, a posjetioci mogu poslati poruku preko kontakt forme.

## Tehnologije

- React, TypeScript i Vite
- Tailwind CSS i shadcn/ui
- React Router
- Three.js za 3D košnicu na početnoj i pčelu koja prati posjetioca
- Formspree za slanje poruka iz kontakt forme

## Pokretanje

Potreban je [Node.js](https://nodejs.org) 20 ili noviji.

```sh
git clone https://github.com/rija226/posavski-honey-haven.git
cd posavski-honey-haven
npm install
npm run dev
```

Stranica je zatim dostupna na http://localhost:8080.

## Kontakt forma

Kopiraj `.env.example` u `.env` i upiši ID forme s [formspree.io](https://formspree.io):

```sh
VITE_FORMSPREE_ID=tvoj_id
```

Bez ID-a stranica radi normalno, ali forma pri slanju javlja grešku.

## Komande

| Komanda | Opis |
|---|---|
| `npm run dev` | Razvojni server |
| `npm run build` | Produkcijska verzija u folderu `dist` |
| `npm run preview` | Lokalni pregled produkcijske verzije |
| `npm run lint` | Provjera koda |
| `npm test` | Testovi |

## Struktura

```
src/
  pages/               stranice: početna, o nama, proizvodi, blog, kontakt
  components/kosnica/  zaglavlje, podnožje, sekcije, ilustracije i animacije
  components/ui/       shadcn/ui komponente
  assets/              slike
public/                favicon i robots.txt
```

Adresa, telefon, email, radno vrijeme i društvene mreže upisuju se na jednom mjestu, u `INFO` u datoteci
`src/components/kosnica/podaci.ts`. Prazna polja se ne prikazuju, osim što na putokazu za telefon i email piše "Uskoro".

## Objava

Projekat je pripremljen za [Vercel](https://vercel.com):

1. Uvezi repozitorij kao novi projekat. Vercel sam prepoznaje Vite.
2. U Environment Variables dodaj `VITE_FORMSPREE_ID`.
3. Pokreni Deploy.

Nakon toga svaki push na `main` objavljuje novu verziju. `vercel.json` sve adrese preusmjerava na `index.html`, da
direktni linkovi poput `/o-nama` rade.
