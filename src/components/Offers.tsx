"use client";

/*
 * InvestFlow news cards: a large glass picture on top, then the text, two side by side.
 * Each card drops down the "Available Offers" list from https://www.infinityarthvishva.com/, in the
 * theme's accordion style (chevron circle, rows that slide open).
 */
import Image from "next/image";
import { useState } from "react";
import { offers } from "@/lib/content";
import Heading from "./Heading";
import Icon from "./Icon";
import { Reveal } from "./motion";

export default function Offers() {
  /* every list is open when the page loads; the button closes and reopens it */
  const [closed, setClosed] = useState<number[]>([]);

  return (
    <section id="services" className="wrap py-16 md:py-24">
      <Heading title="Our Offers" note="Exclusive financial offers tailored to your unique needs" />

      <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2">
        {offers.map((offer, i) => {
          const on = !closed.includes(i);
          return (
            <Reveal key={offer.title} delay={i * 0.1} y={24} className="h-full">
              <article className="card group flex h-full flex-col rounded-[2rem] p-3 md:p-4">
                <div className="relative aspect-[3/2] overflow-hidden rounded-3xl bg-[#f5f8ff] shadow-[0_10px_24px_-16px_rgba(35,101,255,0.35)]">
                  <Image
                    src={offer.icon === "shield" ? "/theme-test/mile-coins.jpg" : "/theme-test/mile-bars.jpg"}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="object-contain py-3 mix-blend-darken transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="px-3 pt-6 md:px-5">
                  <p className="text-[1rem] text-slate">{offer.title}</p>
                  <h3 className="mt-3 text-balance text-[1.5rem] font-semibold leading-[1.3] tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue md:text-[1.75rem]">
                    {offer.description}
                  </h3>
                </div>

                <div className="mx-3 mt-6 border-t border-line md:mx-5">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`offers-${i}`}
                    onClick={() => setClosed((c) => (on ? [...c, i] : c.filter((k) => k !== i)))}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left md:py-5"
                  >
                    <span className="text-[1.0625rem] font-semibold">Available Offers</span>
                    <span
                      className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
                        on ? "bg-ink text-white" : "bg-mist text-ink"
                      }`}
                    >
                      <Icon name="chevron" className={`size-4 transition-transform duration-300 ${on ? "-rotate-90" : "rotate-90"}`} />
                    </span>
                  </button>
                  <div
                    id={`offers-${i}`}
                    inert={!on}
                    className={`grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none ${
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <ul className="grid gap-x-4 overflow-hidden sm:grid-cols-2">
                      {offer.items.map((item, k) => (
                        <li key={item.label} className={k === offer.items.length - 1 ? "pb-4" : ""}>
                          <a
                            href={item.href}
                            className="flex items-center justify-between gap-3 rounded-full px-4 py-2.5 text-[1rem] text-slate transition-colors hover:bg-mist hover:text-blue"
                          >
                            {item.label}
                            <Icon name="chevron" className="size-3.5 shrink-0" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
