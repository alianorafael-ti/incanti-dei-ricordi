import Image from "next/image";
import Link from "next/link";
import { BookOpen, ArrowRight, Heart } from "lucide-react";
import styles from "./ExperienceCard.module.css";

interface ExperienceCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  featured?: boolean;
  demoUrl?: string;
  exampleUrl?: string;
  price?: number;
}

export default function ExperienceCard({
  title,
  subtitle,
  description,
  image,
   featured = false,
  demoUrl,
  exampleUrl,
  price,
}: ExperienceCardProps) {
  return (
    <article
      className={`${styles.card} ${
        featured ? styles.featured : ""
      }`}
    >
      <div className={styles.cover}>
        <Image
          src={image}
          alt=""
          fill
          sizes={
            featured
              ? "(max-width: 640px) 100vw, 1100px"
              : "(max-width: 640px) 100vw, 540px"
          }
          className={styles.image}
        />
      </div>

      <div className={styles.content}>
        <h3 lang="it">{title}</h3>

        <span className={styles.subtitle}>
          {subtitle}
        </span>

        <div
          className={styles.ornament}
          aria-hidden="true"
        >
          <span />
          <b>⚜</b>
          <span />
        </div>

        <p className={styles.description}>
          {description}
        </p>
        {price !== undefined && (
  <div className={styles.price}>
    <span>A partir de</span>
    <strong>
      {price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })}
    </strong>
  </div>
)}
       {demoUrl && (
  <Link
    href={demoUrl}
    className={styles.demoButton}
  >
    <BookOpen size={18} aria-hidden="true" />
    Ver demonstração
    <ArrowRight size={16} aria-hidden="true" />
  </Link>
)}

{exampleUrl && (
  <Link
    href={exampleUrl}
    className={styles.demoButton}
  >
    <Heart size={18} aria-hidden="true" />
    Ver exemplo personalizado
    <ArrowRight size={16} aria-hidden="true" />
  </Link>
)}
      </div>
    </article>
  );
}