import IlLibroDeiRicordi from "@/templates/il-libro-dei-ricordi/IlLibroDeiRicordi";
import { memoriasDo1C } from "@/data/cartoes/memorias-do-1c";

export default function MemoriasDo1CPage() {
  return (
    <main>
      <IlLibroDeiRicordi experience={memoriasDo1C} />
    </main>
  );
}