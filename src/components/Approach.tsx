"use client";

/*
 * InvestFlow "Our process" block, copied at the theme's measured sizes (theme px / 16 = rem here):
 * a light panel with 100px padding; on the left the heading, text and button (sticky); on the right
 * an accordion. The open step is a white card: title, text, "Learn more", a large faint number at the
 * bottom and a glass picture that runs off the card's right and bottom edges. Closed steps are pill
 * shaped light cards with a white chevron circle.
 * On desktop the panel stays pinned on the screen while the page scrolls, and the steps open one by one inside
 * it, so nothing jumps. The open card is shorter on low windows. Phones and very low windows use clicks only.
 * Steps from https://www.infinityarthvishva.com/page/about. The left text and "Get started" are the theme's wording.
 */
import Image from "next/image";
import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { about } from "@/lib/content";
import Icon from "./Icon";
import { Reveal } from "./motion";

const art = ["/theme-test/approach-open.jpg", "/theme-test/approach-3.jpg", "/theme-test/approach-2.jpg"];
/* the same condition as the `pin:` variant in globals.css */
const PINNED = "(min-width: 64rem) and (min-height: 35rem)";
const shadow = "shadow-[0_1px_1px_rgba(5,17,45,0.06),0_4px_12px_rgba(154,196,255,0.06)]";

export default function Approach() {
  const [open, setOpen] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const reached = useRef(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  /* open the next step only when the scroll crosses into it, so a click stays until then */
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const step = Math.max(0, Math.min(about.steps.length - 1, Math.floor(p * about.steps.length)));
    if (step === reached.current || !matchMedia(PINNED).matches) return;
    reached.current = step;
    setOpen(step);
  });

  return (
    <section className="px-3 md:px-7">
      <div ref={track} className="pin:h-[250svh]">
        <div className="mx-auto max-w-[72.5rem] rounded-[2rem] bg-mist py-16 pin:sticky pin:top-3 pin:flex pin:h-[calc(100svh-1.5rem)] pin:flex-col pin:justify-center pin:py-0 md:py-[6.25rem]">
        <div className="wrap grid gap-10 lg:grid-cols-[393fr_577fr] lg:gap-8">
          <Reveal y={16} className="lg:self-start">
            <p className="text-[1rem] leading-6 text-muted">Our process</p>
            <h2 className="h2 mt-3">Our approach</h2>
            <p className="mt-3 max-w-[24rem] text-[1rem] leading-6 text-slate">
              We believe in a collaborative partnership with our portfolio companies to foster growth and success.
            </p>
            <a href="#contact" className="btn btn-blue mt-6">
              Get started
            </a>
          </Reveal>

          <Reveal y={10}>
            <ul className="space-y-4">
              {about.steps.map((step, i) => {
                const on = open === i;
                return (
                  <li
                    key={step.title}
                    className={`relative overflow-hidden transition-[background-color,border-radius] duration-500 ${shadow} ${
                      on ? "rounded-[2rem] bg-white" : "rounded-[5rem] bg-mist hover:bg-white"
                    }`}
                  >
                    <Image
                      src={art[i]}
                      alt=""
                      width={1332}
                      height={1200}
                      sizes="390px"
                      className={`pointer-events-none absolute right-[-1.8rem] top-[2.25rem] hidden aspect-[387/383] h-[calc(100%-2.25rem)] max-h-[23.9375rem] w-auto object-cover [@media(max-height:44rem)]:top-[3.75rem] [@media(max-height:44rem)]:h-[calc(100%-3.75rem)] transition-opacity duration-500 sm:block ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <h3>
                      <button
                        type="button"
                        aria-expanded={on}
                        aria-controls={`step-${i}`}
                        onClick={() => setOpen(i)}
                        className={`relative z-10 flex w-full items-start justify-between gap-4 pl-6 pr-4 pt-6 text-left transition-[padding] duration-500 md:pl-8 ${on ? "pb-2.5" : "pb-6"}`}
                      >
                        <span className="text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em]">{step.title}</span>
                        <span
                          className={`-my-2 grid size-[2.8125rem] shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                            on ? "bg-ink text-white" : "bg-white text-ink shadow-[0_1px_1px_rgba(35,101,255,0.1),0_4px_12px_rgba(45,178,255,0.1)]"
                          }`}
                        >
                          <Icon name="chevron" className={`size-4 transition-transform duration-300 ${on ? "rotate-90" : ""}`} />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`step-${i}`}
                      inert={!on}
                      className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                        on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        {/* the open card is 411px: 63px header, then this */}
                        <div className="relative flex min-h-[21.75rem] flex-col px-6 pb-[1.5625rem] pin:min-h-[clamp(13rem,100svh-24rem,21.75rem)] md:px-8">
                          <p className="relative z-10 max-w-[18.875rem] text-[1rem] leading-6 text-slate">{step.text}</p>
                          <a
                            href={about.visionLink}
                            className="relative z-10 mt-3.5 inline-flex w-fit items-center gap-2 text-[1rem] font-medium leading-5 text-[#00143f] hover:text-blue"
                          >
                            Learn more
                            <Icon name="chevron" className="size-4" />
                          </a>
                          <span
                            aria-hidden
                            className="relative z-10 mt-auto pt-8 text-[3.75rem] font-semibold leading-[1.15] tracking-[-0.02em] text-[#cbd2ea]"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  );
}
