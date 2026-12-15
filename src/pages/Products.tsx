import Baner from "@/components/kosnica/Baner";
import { ListaProizvoda, type Proizvod } from "@/components/kosnica/Sekcije";

const allProducts: Proizvod[] = [
  {
    vrsta: "livadski",
    name: "Livadski med",
    desc: "Prirodni poliflori med sa posavskih livada, bogat vitaminima i mineralima.",
    benefits: "Jača imunitet, izvor energije, poboljšava probavu.",
    usage: "Idealan za svakodnevnu upotrebu — u čaju, sa hljebom ili čistom kašikom.",
  },
  {
    vrsta: "bagremov",
    name: "Bagremov med",
    desc: "Svijetli, blagi med od bagrema — jedan od najcjenjenijih vrsta meda.",
    benefits: "Lako probavljiv, pogodan za djecu i osobe sa osjetljivim želucem.",
    usage: "Savršen za zaslađivanje čaja i deserata.",
  },
  {
    vrsta: "lipov",
    name: "Lipov med",
    desc: "Aromatičan med sa karakterističnim mirisom lipe.",
    benefits: "Prirodno smiruje, pomaže kod prehlada i bolova u grlu.",
    usage: "Preporučuje se u toplom čaju, posebno u zimskim mjesecima.",
  },
  {
    vrsta: "sumski",
    name: "Šumski med",
    desc: "Tamni, intenzivnog okusa med iz šumskih predjela Posavine.",
    benefits: "Bogat antioksidansima i mineralima.",
    usage: "Idealan za pripremu energetskih napitaka i kao dodatak cerealima.",
  },
  {
    vrsta: "propolis",
    name: "Propolis",
    desc: "Prirodni antibiotik koji pčele proizvode za zaštitu košnice.",
    benefits: "Jača imunitet, antivirusno i antibakterijsko djelovanje.",
    usage: "Kapi propolisa u vodi ili direktno na kašiku.",
  },
  {
    vrsta: "sace",
    name: "Med u saću",
    desc: "Potpuno prirodan med u svom originalnom pakovanju — saću.",
    benefits: "Sadrži vosak i propolis — maksimalna nutritivna vrijednost.",
    usage: "Služi se uz sir, voće ili kao dekorativni element na stolu.",
  },
];

const Products = () => {
  return (
    <>
      <Baner naslov="Proizvodi" tekst="Čist, prirodan, sa ljubavlju proizveden" motiv="tegle" />

      <ListaProizvoda proizvodi={allProducts} />
    </>
  );
};

export default Products;
