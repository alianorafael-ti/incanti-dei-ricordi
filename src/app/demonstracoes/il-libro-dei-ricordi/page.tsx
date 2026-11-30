import type { Metadata } from "next";
import IlLibroDeiRicordi from "@/templates/il-libro-dei-ricordi/IlLibroDeiRicordi";
import { modeloPadrao } from "@/data/demonstracoes/modelo-padrao";

export const metadata: Metadata = {
  title: "Il Libro dei Ricordi",
  description:
    "Transforme suas histórias e lembranças em um livro digital interativo e personalizado.",
};

export default function IlLibroDeiRicordiPage() {
  return (
    <main>
      <IlLibroDeiRicordi experience={modeloPadrao} />
    </main>
  );
}