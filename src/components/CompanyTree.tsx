"use client";

/*
 * The connector and the four companies under the group company. When the row scrolls into view the line
 * draws down from the group, spreads across, and then each company drops in, one after another from the left.
 * On narrow screens the cards are stacked, so each one simply appears as it scrolls in.
 */
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const SPRING = { type: "spring", bounce: 0.25, duration: 0.7 } as const;
const WIDE = "(min-width: 64rem)";

const watchWide = (changed: () => void) => {
  const query = matchMedia(WIDE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
};

export default function CompanyTree({ cards }: { cards: { key: string; card: ReactNode }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const wide = useSyncExternalStore(watchWide, () => matchMedia(WIDE).matches, () => true);
  const reduce = useReducedMotion();
  const shown = seen || reduce;
  const when = (delay: number) => (reduce ? { duration: 0 } : { delay, duration: 0.35, ease: "easeOut" as const });
  /* card i starts after the lines have reached it */
  const turn = (i: number) => 0.7 + i * 0.4;

  return (
    <div ref={ref}>
      <div aria-hidden className="relative mx-auto hidden h-12 max-w-[calc(100%-25%)] lg:block">
        <motion.span className="absolute left-1/2 top-0 h-6 w-px origin-top bg-[#c9d6fb]" initial={{ scaleY: 0 }} animate={{ scaleY: shown ? 1 : 0 }} transition={when(0)} />
        <motion.span className="absolute inset-x-0 top-6 h-px bg-[#c9d6fb]" initial={{ scaleX: 0 }} animate={{ scaleX: shown ? 1 : 0 }} transition={when(0.3)} />
        {cards.map((c, i) => (
          <motion.span
            key={c.key}
            className="absolute top-6 h-6 w-px origin-top bg-[#c9d6fb]"
            style={{ left: `${(i * 100) / (cards.length - 1)}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: shown ? 1 : 0 }}
            transition={when(turn(i) - 0.15)}
          />
        ))}
      </div>
      <div aria-hidden className="mx-auto h-8 w-px bg-[#c9d6fb] lg:hidden" />

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <li key={c.key}>
            <motion.div
              className="h-full"
              initial={reduce ? false : { opacity: 0, y: 48, scale: 0.92 }}
              {...(wide
                ? { animate: shown ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 48, scale: 0.92 } }
                : { whileInView: { opacity: 1, y: 0, scale: 1 }, viewport: { once: true, margin: "0px 0px -12% 0px" } })}
              transition={{ ...SPRING, delay: wide ? turn(i) : 0 }}
            >
              {c.card}
            </motion.div>
          </li>
        ))}
      </ul>
    </div>
  );
}
