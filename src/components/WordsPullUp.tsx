import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Segment = { text: string; className?: string };

const ease = [0.16, 1, 0.3, 1] as const;

function splitSegment(text: string) {
  const hasCjk = /[\u3400-\u9fff]/.test(text);
  return hasCjk ? Array.from(text) : text.split(" ");
}

export function WordsPullUp({
  text,
  className = "",
  showAsterisk = false,
}: {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap overflow-hidden ${className}`}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="relative inline-block"
          initial={reduceMotion ? false : { y: "105%" }}
          animate={isInView ? { y: 0 } : undefined}
          transition={{ duration: 0.9, delay: index * 0.08, ease }}
        >
          {word}
          {showAsterisk && index === words.length - 1 ? (
            <sup className="absolute -right-[0.3em] top-[0.12em] text-[0.31em] leading-none">*</sup>
          ) : null}
        </motion.span>
      ))}
    </span>
  );
}

export function WordsPullUpMultiStyle({
  segments,
  className = "",
}: {
  segments: readonly Segment[];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const reduceMotion = useReducedMotion();
  let wordIndex = 0;

  return (
    <div ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {segments.flatMap((segment, segmentIndex) =>
        splitSegment(segment.text).map((word, index, words) => {
          const delay = wordIndex++ * 0.045;
          const isCharacter = words.length > 1 && !segment.text.includes(" ");
          return (
            <span key={`${segmentIndex}-${index}`} className="overflow-hidden">
              <motion.span
                className={`inline-block ${segment.className ?? ""}`}
                initial={reduceMotion ? false : { y: "110%" }}
                animate={isInView ? { y: 0 } : undefined}
                transition={{ duration: 0.8, delay, ease }}
              >
                {word}
                {!isCharacter && index < words.length - 1 ? "\u00a0" : ""}
              </motion.span>
            </span>
          );
        }),
      )}
    </div>
  );
}
