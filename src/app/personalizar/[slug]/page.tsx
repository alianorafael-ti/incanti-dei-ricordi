import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import styles from "./page.module.css";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OrderForm from "@/components/orders/OrderForm";

import {
  produtosPersonalizaveis,
  getProdutoBySlug,
} from "@/data/personalizacao/produtos";

interface PersonalizarPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return produtosPersonalizaveis.map((produto) => ({
    slug: produto.slug,
  }));
}

export async function generateMetadata({
  params,
}: PersonalizarPageProps): Promise<Metadata> {
  const { slug } = await params;
  const produto = getProdutoBySlug(slug);

  if (!produto) {
    notFound();
  }

  return {
    title: `Personalizar ${produto.title} | Incanto dei Ricordi`,
    description: `Crie sua experiência personalizada com ${produto.title}.`,
  };
}

export default async function PersonalizarPage({
  params,
}: PersonalizarPageProps) {
  const { slug } = await params;
  const produto = getProdutoBySlug(slug);

  if (!produto) {
    notFound();
  }

   return (
    <main className={styles.page}>
      <Link href="/" className={styles.backLink}>
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar à vitrine
      </Link>

      <header className={styles.header}>
        <span className={styles.brand}>
          Incanto dei Ricordi
        </span>

        <h1>Personalize sua experiência</h1>

        <div
          className={styles.ornament}
          aria-hidden="true"
        >
          <span />
          ⚜
          <span />
        </div>
      </header>

      <section className={styles.product}>
        <div className={styles.cover}>
          <Image
            src={produto.image}
            alt={produto.title}
            fill
            sizes="(max-width: 760px) 100vw, 760px"
            className={styles.image}
          />
        </div>

        <div className={styles.productInfo}>
          <h2 lang="it">{produto.title}</h2>

          <p className={styles.subtitle}>
            {produto.subtitle}
          </p>

          <div className={styles.price}>
            <span>A partir de</span>

            <strong>
              {produto.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </strong>
          </div>
        </div>
      </section>

      <OrderForm produto={produto} />
    </main>
  );
}