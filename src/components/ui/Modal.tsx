"use client";

import { useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import styles from "./Modal.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  titleLang?: string;
  children: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  titleLang,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (!isOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    const previousOverflow = document.body.style.overflow;

    if (!dialog.open) {
      dialog.showModal();
    }

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {isOpen && (
        <motion.div
          className={styles.panel}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 16, scale: 0.98 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            ease: "easeOut",
          }}
        >
          <header className={styles.header}>
            <h2 id={titleId} lang={titleLang}>
              {title}
            </h2>

            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Fechar janela"
            >
              <X size={24} aria-hidden="true" />
            </button>
          </header>

          <div className={styles.content}>
            {children}
          </div>
        </motion.div>
      )}
    </dialog>
  );
}