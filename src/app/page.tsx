import Image from "next/image";
import { ChevronDown } from "lucide-react";
import CinematicOpening from "@/components/cinema/CinematicOpening";
import styles from "./page.module.css";
import SiteHeader from "@/components/ui/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
      <section className={styles.home}>
        <div className={styles.presentation}>

          <CinematicOpening
            className={styles.reveal}
            duration={1.5}
            delay={0.5}
          >
            <Image
              src="/brand/logo.svg"
              alt="Incanto dei Ricordi by Click Simples"
              width={340}
              height={110}
              className={styles.logo}
              priority
            />
          </CinematicOpening>

          <CinematicOpening
            className={styles.reveal}
            duration={1}
            delay={2}
          >
            <p className={styles.slogan} lang="it">
              La magia di rivivere momenti speciali.
            </p>
          </CinematicOpening>

          <CinematicOpening
            className={styles.reveal}
            duration={0.8}
            delay={3}
          >
            <p className={styles.translation}>
              A magia de reviver momentos especiais.
            </p>
          </CinematicOpening>

          <CinematicOpening
            className={styles.reveal}
            duration={1}
            delay={4}
          >
            <a
              href="#experiencias"
              className={styles.discover}
            >
              Descubra nossas experiências
            </a>

            <ChevronDown
              className={styles.arrow}
              size={24}
              aria-hidden="true"
            />
          </CinematicOpening>

        </div>
      </section>

      <section
        id="experiencias"
        className={styles.experiences}
      >
        <h2>
          Sentimentos que merecem permanecer
        </h2>

        <p>
          Transformamos suas histórias em experiências
          digitais inesquecíveis.
        </p>
      </section>
          </main>
    </>
  );
}