import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { cartoes, getCartaoBySlug } from "@/data/cartoes";

import IlLibroDeiRicordi from "@/templates/il-libro-dei-ricordi/IlLibroDeiRicordi";
import LettereDalCuore from "@/templates/lettere-dal-cuore/LettereDalCuore";

interface CartaoPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return cartoes.map((cartao) => ({
    slug: cartao.slug,
  }));
}

export async function generateMetadata({
  params,
}: CartaoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cartao = getCartaoBySlug(slug);

  if (!cartao) {
    notFound();
  }

  return cartao.metadata;
}

export default async function CartaoPage({
  params,
}: CartaoPageProps) {
  const { slug } = await params;
  const cartao = getCartaoBySlug(slug);

  if (!cartao) {
    notFound();
  }

  switch (cartao.template) {
    case "il-libro-dei-ricordi":
      return (
        <IlLibroDeiRicordi
          experience={cartao.experience}
        />
      );

    case "lettere-dal-cuore":
      return (
        <LettereDalCuore
          experience={cartao.experience}
        />
      );
  }
}