"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface CinematicOpeningProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
}

export default function CinematicOpening({
  children,
  className,
  duration = 1.8,
  delay = 0,
}: CinematicOpeningProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion ? false : { opacity: 0, y: 15 }
      }
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}