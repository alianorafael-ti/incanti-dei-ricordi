import LettereDalCuore from "../../../templates/lettere-dal-cuore/LettereDalCuore";

import { lettereDalCuoreDemo } from "../../../data/demonstracoes/lettere-dal-cuore";

export default function LettereDalCuorePage() {
  return (
    <LettereDalCuore experience={lettereDalCuoreDemo} />
  );
}