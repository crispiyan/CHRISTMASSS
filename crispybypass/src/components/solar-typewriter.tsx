"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

type TypewriterSequence = {
  text: string;
  deleteAfter?: boolean;
  pauseAfter?: number;
};

type SolarTypewriterProps = {
  sequences: TypewriterSequence[];
  prefix?: string;
  typingSpeed?: number;
  startDelay?: number;
  autoLoop?: boolean;
  loopDelay?: number;
  deleteSpeed?: number;
  pauseBeforeDelete?: number;
  naturalVariance?: boolean;
  className?: string;
};

/**
 * Pure monochrome typewriter. Renders:  [prefix] [typed-text|cursor]
 */
export default function SolarTypewriter({
  sequences,
  prefix,
  typingSpeed = 65,
  startDelay = 250,
  autoLoop = true,
  loopDelay = 1600,
  deleteSpeed = 28,
  pauseBeforeDelete = 1400,
  naturalVariance = true,
  className,
}: SolarTypewriterProps) {
  const [displayText, setDisplayText] = useState("");
  const sequenceIndexRef = useRef(0);
  const charIndexRef = useRef(0);
  const isDeletingRef = useRef(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const sequencesRef = useRef(sequences);

  useEffect(() => {
    sequencesRef.current = sequences;
  }, [sequences]);

  useEffect(() => {
    const getTypingDelay = () => {
      if (!naturalVariance) return typingSpeed;
      const r = Math.random();
      if (r < 0.1) return typingSpeed * 2.1;
      if (r > 0.9) return typingSpeed * 0.45;
      const variance = 0.4;
      const min = typingSpeed * (1 - variance);
      const max = typingSpeed * (1 + variance);
      return Math.random() * (max - min) + min;
    };

    const run = () => {
      const current = sequencesRef.current[sequenceIndexRef.current];
      if (!current) return;

      if (isDeletingRef.current) {
        if (charIndexRef.current > 0) {
          charIndexRef.current -= 1;
          setDisplayText(current.text.slice(0, charIndexRef.current));
          timeoutRef.current = setTimeout(run, deleteSpeed);
        } else {
          isDeletingRef.current = false;
          const isLast = sequenceIndexRef.current === sequencesRef.current.length - 1;
          if (isLast && autoLoop) {
            timeoutRef.current = setTimeout(() => {
              sequenceIndexRef.current = 0;
              run();
            }, loopDelay);
          } else if (!isLast) {
            timeoutRef.current = setTimeout(() => {
              sequenceIndexRef.current += 1;
              run();
            }, 120);
          }
        }
      } else if (charIndexRef.current < current.text.length) {
        charIndexRef.current += 1;
        setDisplayText(current.text.slice(0, charIndexRef.current));
        timeoutRef.current = setTimeout(run, getTypingDelay());
      } else {
        const pauseDuration = current.pauseAfter ?? pauseBeforeDelete;
        if (current.deleteAfter) {
          timeoutRef.current = setTimeout(() => {
            isDeletingRef.current = true;
            run();
          }, pauseDuration);
        } else {
          const isLast = sequenceIndexRef.current === sequencesRef.current.length - 1;
          if (isLast && autoLoop) {
            timeoutRef.current = setTimeout(() => {
              sequenceIndexRef.current = 0;
              charIndexRef.current = 0;
              setDisplayText("");
              run();
            }, loopDelay);
          } else if (!isLast) {
            timeoutRef.current = setTimeout(() => {
              sequenceIndexRef.current += 1;
              charIndexRef.current = 0;
              setDisplayText("");
              run();
            }, pauseDuration);
          }
        }
      }
    };

    timeoutRef.current = setTimeout(run, startDelay);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [
    typingSpeed,
    deleteSpeed,
    pauseBeforeDelete,
    autoLoop,
    loopDelay,
    startDelay,
    naturalVariance,
  ]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-balance font-sans text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl ${className ?? ""}`}
    >
      {prefix ? (
        <span className="text-foreground/60">{prefix}</span>
      ) : null}
      <span className="text-foreground min-h-[1.1em] inline-block">
        {displayText}
      </span>
      <motion.span
        animate={{ opacity: [1, 1, 0, 0] }}
        transition={{
          duration: 1,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "loop",
          ease: "linear",
        }}
        className="inline-block h-[0.9em] w-[3px] rounded-full bg-foreground align-middle"
        aria-hidden
      />
    </motion.div>
  );
}
