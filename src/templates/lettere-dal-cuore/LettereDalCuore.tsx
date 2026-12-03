"use client";

import { useState } from "react";
import Image from "next/image";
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

const ASSETS = "/images/templates/lettere-dal-cuore";

export default function LettereDalCuore({
  experience,
}: LettereDalCuoreProps) {
  const [sealRemoved, setSealRemoved] = useState(false);
  const [flapOpen, setFlapOpen] = useState(false);
  const [letterExtracted, setLetterExtracted] = useState(false);

  const reducedMotion = useReducedMotion();

  return (
    <main className={styles.scene}>
      <motion.div
        className={styles.envelopeContainer}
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
        <div className={styles.envelope}>

          {/* Base traseira */}
          <Image
            src={`${ASSETS}/envelope-base.webp`}
            alt=""
            width={1536}
            height={1024}
            className={styles.envelopeBase}
            priority
          />

          {/* Papel da carta */}
          <motion.div
            className={styles.letterPaper}
            initial={false}
            animate={{
             y: letterExtracted ? "-50%" : "0%",
              opacity: letterExtracted ? 1 : 0,
            }}
            transition={{
              y: {
                duration: reducedMotion ? 0 : 1.6,
                ease: "easeInOut",
              },
              opacity: {
                duration: reducedMotion ? 0 : 0.3,
              },
            }}
          >
            <Image
              src={`${ASSETS}/papel-carta.webp`}
              alt="Papel de carta ornamentado"
              width={1086}
              height={1448}
            />
          </motion.div>

          {/* Bolso frontal */}
          <Image
            src={`${ASSETS}/envelope-frente.webp`}
            alt=""
            width={1536}
            height={1024}
            className={styles.envelopeFront}
          />

          {/* Aba articulada */}
          <motion.div
            className={styles.envelopeFlap}
            initial={false}
            animate={{
              rotateX: flapOpen ? 180 : 0,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.2,
              ease: "easeInOut",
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
    </main>
  );
}