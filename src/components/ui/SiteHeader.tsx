"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header id="inicio" className={styles.header}>
      <div className={styles.container}>
        <a
          href="#inicio"
          className={styles.brand}
          onClick={() => setIsOpen(false)}
        >
          Incanto dei Ricordi
        </a>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="site-menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav
          id="site-menu"
          className={styles.navigation}
          aria-label="Navegação principal"
          hidden={!isOpen}
        >
          <a
            href="#inicio"
            onClick={() => setIsOpen(false)}
          >
            Início
          </a>

          <a
            href="#experiencias"
            onClick={() => setIsOpen(false)}
          >
            Nossas experiências
          </a>
          <a
  href="#creazione-autore"
  onClick={() => setIsOpen(false)}
>
  Criação autoral
</a>
<a
  href="#nossa-historia"
  onClick={() => setIsOpen(false)}
>
  Nossa história
</a>

<a
  href="#contato"
  onClick={() => setIsOpen(false)}
>
  Contato
</a>
        </nav>
      </div>
    </header>
  );
}