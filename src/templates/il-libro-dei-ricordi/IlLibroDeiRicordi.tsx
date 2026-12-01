"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import styles from "./IlLibroDeiRicordi.module.css";
import {
  motion,
  useReducedMotion,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Volume2,
  VolumeX,
} from "lucide-react";
import type {
  RicordiExperience,
  RicordiChapter,
} from "@/types/il-libro-dei-ricordi";

type BookState = "closed" | "opening" | "open" | "closing";

interface IlLibroDeiRicordiProps {
  experience: RicordiExperience;
}

function LeftPage({ chapter }: { chapter: RicordiChapter }) {
  return (
    <article className={styles.leftPage}>
     {(chapter.titlePlacement !== "photo" || !chapter.photo) && (
  <>
    <h2 className={styles.chapterTitle}>
      {chapter.title}
    </h2>

    {chapter.subtitle && (
      <h3 className={styles.chapterSubtitle}>
        {chapter.subtitle}
      </h3>
    )}

    <div className={styles.ornamentalLine} />
  </>
)}

      <div className={styles.chapterText}>
        {chapter.paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}

function RightPage({ chapter }: { chapter: RicordiChapter }) {
  const photo = chapter.photo;
 if (chapter.inscription) {
  return (
    <div className={styles.rightPage}>
      <div className={styles.inscription}>

        <span className={styles.inscriptionTitle}>
          {chapter.inscription.title}
        </span>

        <span className={styles.inscriptionSubtitle}>
          {chapter.inscription.subtitle}
        </span>

        <div className={styles.ornamentalLine} />

        <span className={styles.inscriptionInstitution}>
          {chapter.inscription.institution}
        </span>

        <span className={styles.inscriptionYear}>
          {chapter.inscription.year}
        </span>

      </div>
    </div>
  );
}

if (chapter.hidePhoto) {
  return <div className={styles.rightPage} />;
}

  return (
  <div className={styles.rightPage}>

    {chapter.titlePlacement === "photo" && photo && (
      <>
        <h2 className={styles.chapterTitle}>
          {chapter.title}
        </h2>

        {chapter.subtitle && (
          <h3 className={styles.chapterSubtitle}>
            {chapter.subtitle}
          </h3>
        )}
      </>
    )}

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
  );
}

type PageTurnDirection = "forward" | "backward";
interface PageTurn {
  direction: PageTurnDirection;
  targetIndex: number;
}

interface TurningPageProps {
  currentChapter: RicordiChapter;
  targetChapter: RicordiChapter;
  direction: PageTurnDirection;
  onComplete: () => void;
}

function TurningPage({
  currentChapter,
  targetChapter,
  direction,
  onComplete,
}: TurningPageProps) {
  const isForward = direction === "forward";

  return (
    <motion.div
      className={styles.turningPage}
      data-direction={direction}
      initial={{ rotateY: 0 }}
      animate={{
        rotateY: isForward ? -180 : 180,
      }}
      transition={{
        duration: 1.2,
        ease: "easeInOut",
      }}
      onAnimationComplete={onComplete}
      aria-hidden="true"
    >
      {/* Frente da folha */}
      <div
        className={`${styles.pageFace} ${styles.pageFront} ${
          isForward ? styles.paperRight : styles.paperLeft
        }`}
      >
        {isForward ? (
          <RightPage chapter={currentChapter} />
        ) : (
          <LeftPage chapter={currentChapter} />
        )}
      </div>

      {/* Verso da folha */}
      <div
        className={`${styles.pageFace} ${styles.pageBack} ${
          isForward ? styles.paperLeft : styles.paperRight
        }`}
      >
        {isForward ? (
          <LeftPage chapter={targetChapter} />
        ) : (
          <RightPage chapter={targetChapter} />
        )}
      </div>
    </motion.div>
  );
}

export default function IlLibroDeiRicordi({
  experience,
}: IlLibroDeiRicordiProps) {
  const [bookState, setBookState] =
    useState<BookState>("closed");

  const [chapterIndex, setChapterIndex] = useState(0);

  const [pageTurn, setPageTurn] =
  useState<PageTurn | null>(null);

  const reduceMotion = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const { cover } = experience;
  const totalChapters = experience.chapters.length;
  const chapter = experience.chapters[chapterIndex];

  const targetChapter = pageTurn
  ? experience.chapters[pageTurn.targetIndex]
  : undefined;
  

  const isExpanded =
    bookState === "opening" || bookState === "open";

 function startPageTurn(direction: PageTurnDirection) {
  if (pageTurn || bookState !== "open") return;

  const targetIndex =
    direction === "forward"
      ? chapterIndex + 1
      : chapterIndex - 1;

  if (targetIndex < 0 || targetIndex >= totalChapters) {
    return;
  }

  if (reduceMotion) {
    setChapterIndex(targetIndex);
    return;
  }

  setPageTurn({
    direction,
    targetIndex,
  });
}

function nextChapter() {
  startPageTurn("forward");
}

function previousChapter() {
  startPageTurn("backward");
}

function finishPageTurn() {
  if (!pageTurn) return;

  setChapterIndex(pageTurn.targetIndex);
  setPageTurn(null);
}

 function openBook() {
  if (bookState !== "closed") return;

  setChapterIndex(0);
  setBookState(reduceMotion ? "open" : "opening");

  audioRef.current?.play().catch((error) => {
    console.warn("Não foi possível reproduzir a música:", error);
  });
}
  function closeBook() {
  if (bookState !== "open") return;

  audioRef.current?.pause();

  setBookState(reduceMotion ? "closed" : "closing");
}
function toggleMusic() {
  const audio = audioRef.current;

  if (!audio) return;

  if (audio.paused) {
    audio.play().catch((error) => {
      console.warn("Erro ao reproduzir a música:", error);
    });
  } else {
    audio.pause();
  }
}
  return (
    <section
      className={styles.experience}
      aria-label={cover.title}
    >
      {experience.music && (
  <audio
    ref={audioRef}
    src={experience.music}
    loop
    preload="none"
    onPlay={() => setIsPlaying(true)}
    onPause={() => setIsPlaying(false)}
  />
)}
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
{bookState === "open" && chapter && (
  <>
    <div className={styles.chapterSpread}>
      <LeftPage
        chapter={
          pageTurn?.direction === "backward" && targetChapter
            ? targetChapter
            : chapter
        }
      />

      <RightPage
        chapter={
          pageTurn?.direction === "forward" && targetChapter
            ? targetChapter
            : chapter
        }
      />
    </div>

    {/* Folha tridimensional */}
    {pageTurn && targetChapter && (
      <TurningPage
        currentChapter={chapter}
        targetChapter={targetChapter}
        direction={pageTurn.direction}
        onComplete={finishPageTurn}
      />
    )}
  </>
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
                  disabled={chapterIndex === 0 || pageTurn !== null}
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
    chapterIndex === totalChapters - 1 ||
    pageTurn !== null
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
          {experience.music && (
  <button
    type="button"
    className={styles.closeButton}
    onClick={toggleMusic}
  >
    {isPlaying ? (
      <Volume2 size={16} />
    ) : (
      <VolumeX size={16} />
    )}

    {isPlaying ? "Desativar som" : "Ativar som"}
  </button>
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