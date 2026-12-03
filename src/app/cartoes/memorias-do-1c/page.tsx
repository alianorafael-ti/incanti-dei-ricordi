import type { Metadata } from "next";
import IlLibroDeiRicordi from "@/templates/il-libro-dei-ricordi/IlLibroDeiRicordi";
import { memoriasDo1C } from "@/data/cartoes/memorias-do-1c";

export const metadata: Metadata = {
  title: "Memórias do 1º C | Incanto dei Ricordi",
  description:
    "Uma homenagem especial à nossa turma. Uma viagem pelas lembranças, conquistas e momentos que compartilhamos ao longo deste ano.",

  openGraph: {
    title: "Memórias do 1º C — AEJA Mackenzie 2026",
    description:
      "Há histórias que merecem ser eternizadas. Uma homenagem especial à nossa turma.",
    url: "https://incanti-dei-ricordi.vercel.app/cartoes/memorias-do-1c",
    siteName: "Incanto dei Ricordi",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://incanti-dei-ricordi.vercel.app/images/compartilhamento/memorias-do-1c-og.jpg",
        width: 1200,
        height: 630,
        alt: "Memórias do 1º C — Uma homenagem especial à nossa turma.",
      },
    ],
  },
};

export default function MemoriasDo1CPage() {
  return (
    <main>
      <IlLibroDeiRicordi experience={memoriasDo1C} />
    </main>
  );
}