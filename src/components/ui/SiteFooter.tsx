import Image from "next/image";
import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>

        <Image
          src="/brand/logo.svg"
          alt="Incanto dei Ricordi by Click Simples"
          width={340}
          height={110}
          className={styles.logo}
        />

        <p className={styles.slogan} lang="it">
          La magia di rivivere momenti speciali.
        </p>

        <nav
          className={styles.navigation}
          aria-label="Navegação do rodapé"
        >
          <a href="#inicio">Início</a>
          <a href="#experiencias">Experiências</a>
          <a href="#creazione-autore">Criação autoral</a>
          <a href="#nossa-historia">Nossa história</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className={styles.divider} />

        <p className={styles.copyright}>
          © {new Date().getFullYear()} Incanto dei Ricordi.
          Todos os direitos reservados.
        </p>

        <p className={styles.signature}>
          Arte, emoção e tecnologia by{" "}
          <a
            href="https://clicksimples.aliano.com.br"
            target="_blank"
            rel="noopener noreferrer"
          >
            Click Simples
          </a>.
        </p>

      </div>
    </footer>
  );
}