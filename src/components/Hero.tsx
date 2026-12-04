"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { hero, offers } from "@/lib/content";
import Icon, { type IconName } from "./Icon";

/* The headline types itself, as on the current website. The full text keeps the space while it types. */
function Typed({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [length, setLength] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => {
      setLength((n) => {
        if (n >= text.length) clearInterval(timer);
        return Math.min(n + 1, text.length);
      });
    }, 40);
    return () => clearInterval(timer);
  }, [text, reduce]);

  const shown = reduce ? text.length : length;

  return (
    <h1
      aria-label={text}
      className="max-w-[16ch] text-[clamp(2.4rem,5.4vw,3.125rem)] font-semibold leading-[1.15] tracking-[-0.02em] md:max-w-[18ch]"
    >
      <span aria-hidden>
        {text.slice(0, shown)}
        <span className="invisible">{text.slice(shown)}</span>
      </span>
    </h1>
  );
}

/* every product on offer, each with its own mark */
const marks: Record<string, IconName> = {
  "Home Loan": "house",
  "Personal Loan": "user",
  "Business Loan": "briefcase",
  "SME Loan": "store",
  "Mortgage Loan": "key",
  "Education Loan": "cap",
  "Vehicle Loan": "car",
  "Credit Card": "card",
  "Loan Against Securities": "file",
  "Loan Against Mutual Funds": "pie",
  "Mutual Funds": "columns",
  Unlisted: "layers",
  PMS: "target",
  AIF: "gem",
  MLD: "pulse",
  "NCD Bonds": "scroll",
  "Fixed Deposits": "piggy",
  "Real Estate": "building",
  Bonds: "landmark",
};
const strip = offers.flatMap((o) => o.items.map((item) => ({ label: item.label, icon: marks[item.label] ?? "rupee" })));

export default function Hero() {
  return (
    <section id="home" className="px-3 pt-3 md:px-7 md:pt-5">
      <div className="hero-sweep relative mx-auto max-w-[72.5rem] overflow-hidden rounded-[2rem] text-white md:min-h-[38.125rem]">
        <div aria-hidden className="grid-lines absolute inset-0" />
        <div className="wrap relative pb-32 pt-28 md:pb-24 md:pt-[9.0625rem]">
          <Typed text={hero.title} />
          <p className="mt-3 max-w-[35.625rem] text-[1rem] leading-6 text-[#cbd2ea]">
            {hero.before}
            <strong className="font-semibold text-white">{hero.brand}</strong>
            {hero.after}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#services" className="btn btn-blue">
              Our Services
            </a>
            <a href="#contact" className="btn border border-white/50 text-white hover:bg-white hover:text-ink">
              Contact Us <span aria-hidden className="ml-2">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* The theme's logo strip under the panel, scrolling without end: our product names in its quiet grey. */}
      <div className="marquee-mask mt-10 overflow-hidden md:mb-16 md:mt-16">
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-8 pr-8">
              {strip.map((s) => (
                <li key={s.label} className="flex h-[2.125rem] items-center gap-2 whitespace-nowrap text-[1.375rem] font-semibold tracking-[-0.02em] text-muted">
                  <Icon name={s.icon} className="size-6" />
                  {s.label}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
