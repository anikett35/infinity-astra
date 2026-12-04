/*
 * InvestFlow "Industries we invest in" block: centred text over a soft glow with faint squares, and
 * white cards with a glass picture on top and centred text under it. The title turns blue on hover.
 * Content and order as on the current website.
 */
import Image from "next/image";
import { partnerStats, SITE } from "@/lib/content";
import Heading from "./Heading";
import { Count, Reveal } from "./motion";

/* Faint squares in the glow: position and size. */
const squares = [
  "left-[6%] top-[9%] size-24",
  "left-[22%] top-[3%] size-14",
  "right-[18%] top-[6%] size-28",
  "right-[5%] top-[24%] size-16",
  "left-[30%] bottom-[5%] size-20",
  "right-[27%] bottom-[3%] size-16",
];


export default function Partner() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(52%_60%_at_50%_45%,#e6edff_0%,#f1f5ff_55%,transparent_100%)]">
        {squares.map((place) => (
          <span key={place} className={`absolute hidden rounded-3xl bg-white/80 md:block ${place}`} />
        ))}
      </div>

      <div className="wrap relative">
        <Heading
          title="Become Our Partner"
          note="Join our growing network and unlock success with powerful tools, expert support, and a nationwide platform."
        />

        <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {partnerStats.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08} y={24} className="h-full">
                <div className="card group flex h-full flex-col items-center rounded-[2rem] px-5 pb-9 pt-2 text-center">
                  <div className="relative aspect-square w-full max-w-[14rem] [mask-image:radial-gradient(closest-side,black_55%,transparent)]">
                    <Image src={s.art} alt="" fill sizes="224px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <h3 className="-mt-4 text-[1.375rem] font-semibold tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue">{s.title}</h3>
                  <p className="mt-3 text-[3.5rem] font-semibold leading-none tracking-[-0.04em]">
                    <Count to={s.value} />
                  </p>
                  <p className="mt-3 text-[1rem] text-slate">{s.caption}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 text-center">
          <a href={SITE} className="btn btn-blue">
            Partner With Us Today
          </a>
        </div>
      </div>
    </section>
  );
}
