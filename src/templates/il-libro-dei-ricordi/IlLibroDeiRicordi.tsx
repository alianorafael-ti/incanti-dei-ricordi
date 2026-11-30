"use client";

import { useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";

import type { RicordiExperience } from "@/types/il-libro-dei-ricordi";
import styles from "./IlLibroDeiRicordi.module.css";

type BookState = "closed" | "opening" | "open" | "closing";

interface IlLibroDeiRicordiProps {
  experience: RicordiExperience;
}

export default function IlLibroDeiRicordi({
  experience,
}: IlLibroDeiRicordiProps) {
  const [bookState, setBookState] =
    useState<BookState>("closed");

  const [chapterIndex, setChapterIndex] = useState(0);

  const reduceMotion = useReducedMotion();

  const { cover } = experience;
  const totalChapters = experience.chapters.length;
  const chapter = experience.chapters[chapterIndex];
  const photo = chapter?.photo;

  const isExpanded =
    bookState === "opening" || bookState === "open";

  function nextChapter() {
    setChapterIndex((current) =>
      Math.min(current + 1, totalChapters - 1)
    );
  }

  function previousChapter() {
    setChapterIndex((current) =>
      Math.max(current - 1, 0)
    );
  }

  function openBook() {
    if (bookState !== "closed") return;

    setChapterIndex(0);
    setBookState(reduceMotion ? "open" : "opening");
  }

  function closeBook() {
    if (bookState !== "open") return;

    setBookState(reduceMotion ? "closed" : "closing");
  }

  return (
    <section
      className={styles.experience}
      aria-label={cover.title}
    >
      <div
        className={styles.bookScene}
        data-state={bookState}
      >
        {/* Páginas internas */}
        <motion.div
          className={styles.openBook}
          initial={false}
          animate={{
            opacity: isExpanded ? 1 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.5,
            delay:
              bookState === "opening" && !reduceMotion
                ? 0.25
                : 0,
          }}
          aria-hidden="true"
        />

        {/* Conteúdo das páginas */}
        {bookState === "open" && (
          <AnimatePresence mode="wait">
            {chapter && (
              <motion.div
                key={chapter.id}
                className={styles.chapterSpread}
                initial={{
                  opacity: reduceMotion ? 1 : 0,
                }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: reduceMotion ? 1 : 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.3,
                }}
              >
                {/* Página esquerda */}
                <article className={styles.leftPage}>
                  <h2 className={styles.chapterTitle}>
                    {chapter.title}
                  </h2>

                  {chapter.subtitle && (
                    <h3 className={styles.chapterSubtitle}>
                      {chapter.subtitle}
                    </h3>
                  )}

                  <div className={styles.ornamentalLine} />

                  <div className={styles.chapterText}>
                    {chapter.paragraphs.map(
                      (paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      )
                    )}
                  </div>
                </article>

                {/* Página direita */}
                <div className={styles.rightPage}>
                  <div className={styles.photoFrame}>
                    {photo ? (
                      <div className={styles.photoWindow}>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(max-width: 600px) 40vw, 400px"
                          className={styles.chapterPhoto}
                        />
                      </div>
                    ) : (
                      <span className={styles.photoPlaceholder}>
                        Sua fotografia aqui
                      </span>
                    )}
                  </div>

                  {photo ? (
                    photo.caption && (
                      <p className={styles.photoCaption}>
                        {photo.caption}
                      </p>
                    )
                  ) : (
                    <p className={styles.photoCaption}>
                      Uma lembrança especial
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* Capa do livro */}
        <motion.div
          className={styles.coverLayer}
          initial={false}
          animate={{
            rotateY: isExpanded ? -180 : 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            ease: "easeInOut",
          }}
          onAnimationComplete={() => {
            if (bookState === "opening") {
              setBookState("open");
            }

            if (bookState === "closing") {
              setBookState("closed");
            }
          }}
        >
          <button
            type="button"
            className={styles.cover}
            onClick={openBook}
            disabled={bookState !== "closed"}
            aria-label="Abrir o livro de lembranças"
          >
            <span className={styles.coverContent}>
              <span className={styles.coverTitle}>
                {cover.title}
              </span>

              {cover.subtitle && (
                <span className={styles.coverSubtitle}>
                  {cover.subtitle}
                </span>
              )}

              {cover.dedication && (
                <span className={styles.coverDedication}>
                  {cover.dedication}
                </span>
              )}

              {cover.author && (
                <span className={styles.coverAuthor}>
                  {cover.author}
                </span>
              )}
            </span>

            <span
              className={styles.seal}
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Instruções */}
      {bookState === "closed" && (
        <p className={styles.instruction}>
          Toque no livro para abrir
        </p>
      )}

      {bookState === "opening" && (
        <p className={styles.instruction}>
          Abrindo suas lembranças...
        </p>
      )}

      {bookState === "closing" && (
        <p className={styles.instruction}>
          Guardando suas lembranças...
        </p>
      )}

      {/* Controles de navegação */}
      {bookState === "open" && (
        <motion.div
          className={styles.bookControls}
          initial={{
            opacity: reduceMotion ? 1 : 0,
          }}
          animate={{ opacity: 1 }}
        >
          {totalChapters > 0 && (
            <>
              <nav
                className={styles.chapterNavigation}
                aria-label="Navegação entre capítulos"
              >
                <button
                  type="button"
                  className={styles.navigationButton}
                  onClick={previousChapter}
                  disabled={chapterIndex === 0}
                >
                  <ChevronLeft size={18} />
                  Anterior
                </button>

                <span
                  className={styles.chapterCounter}
                  aria-live="polite"
                >
                  {chapterIndex + 1} de {totalChapters}
                </span>

                <button
                  type="button"
                  className={styles.navigationButton}
                  onClick={nextChapter}
                  disabled={
                    chapterIndex === totalChapters - 1
                  }
                >
                  Próximo
                  <ChevronRight size={18} />
                </button>
              </nav>

              <div
                className={styles.chapterIndicators}
                aria-hidden="true"
              >
                {experience.chapters.map((item, index) => (
                  <span
                    key={item.id}
                    className={`${styles.indicator} ${
                      index === chapterIndex
                        ? styles.indicatorActive
                        : ""
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeBook}
          >
            <BookOpen size={16} />
            Fechar livro
          </button>
        </motion.div>
      )}
    </section>
  );
}