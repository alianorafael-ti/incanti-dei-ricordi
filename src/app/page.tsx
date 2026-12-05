import Image from "next/image";
import { ChevronDown } from "lucide-react";
import CinematicOpening from "@/components/cinema/CinematicOpening";
import styles from "./page.module.css";
import SiteHeader from "@/components/ui/SiteHeader";
import ExperienceCard from "@/components/ui/ExperienceCard";
import { experiences } from "@/data/experiences";
import { MessageCircle } from "lucide-react";
import SiteFooter from "@/components/ui/SiteFooter";
import OurStory from "@/components/ui/OurStory";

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
  <div
  className={styles.sectionOrnament}
  aria-hidden="true"
>
  <span />
  <b>⚜</b>
  <span />
</div>

<h2 lang="it">Emozioni che restano</h2>

<p className={styles.sectionSubtitle}>
  Sentimentos que permanecem.
</p>

  <p>
    Transformamos suas histórias em experiências
    digitais inesquecíveis.
  </p>

  <div className={styles.catalog}>
   {experiences.map((experience) => (
  <ExperienceCard
    key={experience.id}
    title={experience.title}
    subtitle={experience.subtitle}
    description={experience.description}
    image={experience.image}
    featured={experience.featured}
    demoUrl={experience.demoUrl}
    exampleUrl={experience.exampleUrl}
    price={experience.price}
    orderUrl={experience.orderUrl}
  />
))}
  </div>
</section>

<section
  id="creazione-autore"
  className={styles.authorSection}
>
  <div className={styles.authorInner}>
    <div className={styles.authorVisual}>
      <div
        className={styles.authorVisualOrnament}
        aria-hidden="true"
      >
        <span />
        <b>⚜</b>
        <span />
      </div>

      <h2 lang="it">Creazione d&apos;Autore</h2>

      <p className={styles.authorSubtitle}>
        Criação autoral
      </p>

      <p className={styles.authorTagline}>
        Existem histórias que não cabem em modelos.
      </p>
    </div>

    <div className={styles.authorContent}>
      <p>
        Cada vida carrega sentimentos, acontecimentos
        e lembranças que a tornam única.
      </p>

      <p>
        Criamos experiências digitais exclusivas,
        cuidadosamente elaboradas para transformar
        a essência da sua história em arte.
      </p>

      <ul className={styles.authorList}>
        <li>Roteiro original e abordagem exclusiva</li>
        <li>Narrativa construída a partir da sua história</li>
        <li>Direção artística personalizada</li>
        <li>Experiência emocional e cinematográfica</li>
      </ul>

     <a
  href="https://wa.me/5511964545706?text=Olá!%20Conheci%20a%20Incanto%20dei%20Ricordi%20e%20tenho%20interesse%20em%20uma%20criação%20autoral."
  target="_blank"
  rel="noopener noreferrer"
  className={styles.authorButton}
>
  Conte-nos sua história
</a>

      <div className={styles.authorSignature}>
        <p lang="it">La tua storia, la nostra arte.</p>
        <span>Sua história, nossa arte.</span>
      </div>
    </div>
  </div>
</section>

<OurStory />

<section id="contato" className={styles.contactSection}>
  <div className={styles.contactInner}>
    <div
      className={styles.sectionOrnament}
      aria-hidden="true"
    >
      <span />
      <b>⚜</b>
      <span />
    </div>

    <h2 lang="it">La tua storia</h2>

    <p className={styles.contactSubtitle}>
      Sua história.
    </p>

    <h3>
      Toda grande lembrança começa com uma história.
    </h3>

    <p className={styles.contactText}>
      Uma pessoa especial. Um momento inesquecível.
      Um sentimento que as palavras já não conseguem
      expressar.
    </p>

    <p className={styles.contactText}>
      Permita-nos transformar suas lembranças em arte.
    </p>

    <a
      href="https://wa.me/5511964545706?text=Olá!%20Conheci%20a%20Incanto%20dei%20Ricordi%20e%20gostaria%20de%20saber%20mais%20sobre%20as%20experiências%20digitais."
      target="_blank"
      rel="noopener noreferrer"
      className={styles.contactButton}
    >
      <MessageCircle size={22} aria-hidden="true" />
      Vamos conversar?
    </a>

    <div className={styles.contactSignature}>
      <p lang="it">
        Ogni storia merita di essere ricordata.
      </p>

      <span>
        Toda história merece ser lembrada.
      </span>
    </div>
  </div>
</section>
                </main>

      <SiteFooter />
    </>
  );
}