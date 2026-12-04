"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { animate, motion, useInView, useReducedMotion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;
/* InvestFlow's reveal: about 0.6s with a slight overshoot */
const SPRING = { type: "spring", bounce: 0.2, duration: 0.6 } as const;

/**
 * InvestFlow reveal: opacity 0 and 16px down, springs into place when it scrolls in.
 */
export function Reveal({
  children,
  delay = 0,
  y = 16,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "p" | "span";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ ...SPRING, delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Splits a heading into words that blur up one after another.
 */
export function SplitWords({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.055,
  onLoad = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  onLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = onLoad || inView;
  const Tag = as;
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block whitespace-pre">
          <motion.span
            className="inline-block"
            initial={reduce ? false : { opacity: 0, y: "0.3em" }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/**
 * Odometer counter: every digit is a 0–9 column that rolls into place.
 */
export function DigitCounter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const chars = value.split("");
  let digitIndex = 0;

  return (
    <span ref={ref} className={`inline-flex overflow-hidden leading-none ${className ?? ""}`} aria-label={value}>
      {chars.map((c, i) => {
        if (!/\d/.test(c)) {
          return (
            <span key={i} aria-hidden className="inline-block">
              {c}
            </span>
          );
        }
        const d = Number(c);
        const order = digitIndex++;
        return (
          <span key={i} aria-hidden className="relative inline-block h-[1em] overflow-hidden">
            {/* Sizes the column to the final digit, so a narrow 1 leaves no gap. */}
            <span className="invisible">{d}</span>
            <motion.span
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={reduce ? false : { y: "0em" }}
              animate={inView || reduce ? { y: `-${d}em` } : undefined}
              transition={{ duration: 1.6, ease: EASE, delay: 0.1 + order * 0.12 }}
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n} className="block h-[1em]">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/** Tracks whether the page is scrolled past a threshold. */
export function useScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

/** Counts a figure up from 0 when it scrolls into view, then shows it with a plus. */
export function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen || reduce) return;
    const run = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (v) => setValue(Math.round(v)) });
    return () => run.stop();
  }, [seen, reduce, to]);

  return (
    /* the hidden final number holds the width, so nothing beside the figure moves while it counts */
    <span ref={ref} aria-label={`${to}+`} className="inline-grid tabular-nums">
      <span aria-hidden className="invisible col-start-1 row-start-1">
        {to}+
      </span>
      <span aria-hidden className="figure col-start-1 row-start-1">
        {reduce ? to : value}+
      </span>
    </span>
  );
}
