import Image from "next/image";
import styles from "./ExperienceCard.module.css";

interface ExperienceCardProps {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  featured?: boolean;
}

export default function ExperienceCard({
  title,
  subtitle,
  description,
  image,
  featured = false,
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
      </div>
    </article>
  );
}