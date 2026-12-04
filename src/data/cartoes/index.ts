import type { Cartao } from "@/types/cartao";

import { umaAmizadeAbencoada } from "./lettere-dal-cuore/uma-amizade-abencoada";

export const cartoes: Cartao[] = [
  umaAmizadeAbencoada,
];

export function getCartaoBySlug(slug: string): Cartao | undefined {
  return cartoes.find((cartao) => cartao.slug === slug);
}