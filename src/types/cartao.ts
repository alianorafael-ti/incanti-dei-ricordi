import type { Metadata } from "next";
import type { RicordiExperience } from "./il-libro-dei-ricordi";
import type { LettereExperience } from "./lettere-dal-cuore";

interface CartaoBase {
  slug: string;
  metadata: Metadata;
}

export type Cartao =
  | (CartaoBase & {
      template: "il-libro-dei-ricordi";
      experience: RicordiExperience;
    })
  | (CartaoBase & {
      template: "lettere-dal-cuore";
      experience: LettereExperience;
    });