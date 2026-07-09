import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

function AnimatedLetter({
  children,
  progress,
  start,
  end,
}: {
  children: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [Math.max(0, start), Math.min(1, end)], [0.2, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
}

export function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });
  const characters = Array.from(text);

  return (
    <p ref={ref} className="mx-auto max-w-2xl text-xs leading-relaxed text-primary sm:text-sm md:text-base">
      {characters.map((character, index) => {
        const charProgress = index / Math.max(1, characters.length - 1);
        return (
          <AnimatedLetter
            key={`${character}-${index}`}
            progress={scrollYProgress}
            start={charProgress - 0.1}
            end={charProgress + 0.05}
          >
            {character}
          </AnimatedLetter>
        );
      })}
    </p>
  );
}
