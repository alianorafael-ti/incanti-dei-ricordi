"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Pinyon_Script } from "next/font/google";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import styles from "./LettereDalCuore.module.css";

import type {
  LettereExperience,
} from "../../types/lettere-dal-cuore";

interface LettereDalCuoreProps {
  experience: LettereExperience;
}
interface LetterPosition {
  top: number;
  left: number;
  width: number;
  height: number;
}

const ASSETS = "/images/templates/lettere-dal-cuore";
const pinyonScript = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export default function LettereDalCuore({
  experience,
}: LettereDalCuoreProps) {
  const [sealRemoved, setSealRemoved] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterExtracted, setLetterExtracted] = useState(false);
  const [envelopeHidden, setEnvelopeHidden] = useState(false);
  const [letterExpanded, setLetterExpanded] = useState(false);
  const [letterPosition, setLetterPosition] =
  useState<LetterPosition | null>(null);

const paperRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useReducedMotion();
  function handlePaperAnimationComplete() {
  if (letterExpanded && paperRef.current) {
    const rect = paperRef.current.getBoundingClientRect();

    setLetterPosition({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });

    return;
  }

  if (letterExtracted) {
    setEnvelopeHidden(true);
  }
}

  return (
    <main className={styles.scene}>
      <motion.div
        className={styles.envelopeContainer}
        style={{
  visibility: letterPosition ? "hidden" : "visible",
}}
        animate={{
          y: sealRemoved ? 85 : 0,
          scale: sealRemoved ? 0.85 : 1,
        }}
        transition={{
          duration: reducedMotion ? 0 : 0.8,
          ease: "easeInOut",
        }}
      >
        {/* Frase de abertura */}
        <motion.div
          animate={{
            opacity: sealRemoved ? 0 : 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
          }}
          style={{ width: "100%" }}
        >
          <h1 className={styles.tagline} lang="it">
            Ogni lettera custodisce un&apos;emozione.
          </h1>

          <p className={styles.taglineTranslation}>
            Cada carta guarda uma emoção.
          </p>
        </motion.div>

        
        {/* Envelope */}
<div
  className={styles.envelope}
  style={{
    clipPath: letterExpanded ? "none" : undefined,
  }}
>
        {/* Base traseira */}
<motion.div
  className={styles.envelopeBase}
  animate={{
    opacity: envelopeHidden ? 0 : 1,
  }}
  transition={{
    duration: reducedMotion ? 0 : 1,
    ease: "easeInOut",
  }}
  onAnimationComplete={() => {
    if (envelopeHidden) {
      setLetterExpanded(true);
    }
  }}
>

  <Image
    src={`${ASSETS}/envelope-base.webp`}
    alt=""
    width={1536}
    height={1024}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain",
    }}
    priority
  />
</motion.div>

         {/* Papel da carta */}
<motion.div
  ref={paperRef}
  className={styles.letterPaper}
  initial={false}
            animate={{
  y: letterExpanded
    ? "-35%"
    : letterExtracted
      ? "-50%"
      : "0%",
 scale: letterExpanded ? 1.4 : 1,
  opacity: letterExtracted ? 1 : 0,
}}
           transition={{
  y: {
    duration: reducedMotion ? 0 : letterExpanded ? 1.2 : 1.6,
    ease: "easeInOut",
  },
  scale: {
    duration: reducedMotion ? 0 : 1.2,
    ease: "easeInOut",
  },
  opacity: {
    duration: reducedMotion ? 0 : 0.3,
  },
}}
            onAnimationComplete={handlePaperAnimationComplete}
          >
            <Image
              src={`${ASSETS}/papel-carta.webp`}
              alt="Papel de carta ornamentado"
              width={1086}
              height={1448}
            />
           
          </motion.div>

         {/* Bolso frontal */}
<motion.div
  className={styles.envelopeFront}
  animate={{
    opacity: envelopeHidden ? 0 : 1,
  }}
  transition={{
    duration: reducedMotion ? 0 : 1,
    ease: "easeInOut",
  }}
>
  <Image
    src={`${ASSETS}/envelope-frente.webp`}
    alt=""
    width={1536}
    height={1024}
    style={{
      width: "100%",
      height: "100%",
      objectFit: "contain",
    }}
  />
</motion.div>

          {/* Aba articulada */}
          <motion.div
            className={styles.envelopeFlap}
            initial={false}
            animate={{
  rotateX: flapOpen ? 180 : 0,
  opacity: envelopeHidden ? 0 : 1,
}}
            transition={{
  rotateX: {
    duration: reducedMotion ? 0 : 1.2,
    ease: "easeInOut",
  },
  opacity: {
    duration: reducedMotion ? 0 : 1,
    ease: "easeInOut",
  },
}}
            onAnimationComplete={() => {
              if (flapOpen) {
                setLetterExtracted(true);
              }
            }}
            style={{
  transformOrigin: "50% 11.23%",
  zIndex: letterExtracted ? 1 : 4,
}}
          >
            <Image
              src={`${ASSETS}/envelope-aba.webp`}
              alt=""
              width={1536}
              height={1024}
            />
          </motion.div>

          {/* Lacre de cera interativo */}
          <AnimatePresence
            onExitComplete={() => setFlapOpen(true)}
          >
            {!sealRemoved && (
              <motion.button
                type="button"
                className={styles.waxSeal}
                aria-label="Abrir carta"
                onClick={() => setSealRemoved(true)}
                whileHover={
                  reducedMotion ? undefined : { scale: 1.08 }
                }
                whileTap={
                  reducedMotion ? undefined : { scale: 0.95 }
                }
                exit={{
                  opacity: 0,
                  scale: reducedMotion ? 1 : 0.5,
                }}
                transition={{
                  duration: reducedMotion ? 0 : 0.6,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={`${ASSETS}/lacre.webp`}
                  alt=""
                  width={400}
                  height={400}
                />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Instrução principal */}
        <motion.p
          className={styles.recipient}
          animate={{
            opacity: sealRemoved ? 0 : 1,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.5,
          }}
        >
          Toque para abrir o envelope
        </motion.p>

        {/* Mensagem complementar */}
        <p className={styles.instruction}>
          {!sealRemoved
            ? "Uma carta especial para você."
            : letterExtracted
              ? `Uma mensagem para ${experience.letter.recipient}`
              : "Abrindo sua carta..."}
        </p>
      </motion.div>
            {letterPosition && (
        <div
          className={styles.readingPaper}
          style={{
            position: "fixed",
            top: letterPosition.top,
            left: letterPosition.left,
            width: letterPosition.width,
            height: letterPosition.height,
          }}
        >
          <Image
            src={`${ASSETS}/papel-carta.webp`}
            alt=""
            width={1086}
            height={1448}
            className={styles.readingPaperImage}
          />

          <motion.article
            className={`${styles.letterContent} ${pinyonScript.className}`}
            style={{
              fontFamily: pinyonScript.style.fontFamily,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 1.2,
              ease: "easeInOut",
            }}
          >
            {experience.letter.title && (
              <h2
                className={styles.letterTitle}
                style={{ fontFamily: "inherit" }}
              >
                {experience.letter.title}
              </h2>
            )}

            {experience.letter.greeting && (
              <p className={styles.letterGreeting}>
                {experience.letter.greeting}
              </p>
            )}

            <p className={styles.letterRecipient}>
              {experience.letter.recipient},
            </p>

            <div className={styles.letterBody}>
              {experience.letter.paragraphs.map(
                (paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                )
              )}
            </div>

            <footer className={styles.letterSignature}>
              {experience.letter.closing && (
                <p>{experience.letter.closing}</p>
              )}

              <p>{experience.letter.signature}</p>

              {experience.letter.date && (
                <time>{experience.letter.date}</time>
              )}
            </footer>

            <div className={styles.letterActions}>
              <button
                type="button"
                className={styles.reopenButton}
                onClick={() => window.location.reload()}
              >
                Voltar ao envelope
              </button>

              <div className={styles.brandCredit}>
                <p>Incanto dei Ricordi</p>
                <span>by Click Simples</span>

                <p>Surpreenda também alguém especial.</p>

                <a href="/">
                  Conheça nossas experiências
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      )}
    </main>
  );
}