/*
 * InvestFlow "About our invest firm" block: title and button on one row over a rule, a wide picture,
 * then two short paragraphs beside two large figures. Text from https://www.infinityarthvishva.com/page/about,
 * figures from the home page. "Our Vision" follows in Approach.
 */
import Image from "next/image";
import { Fragment } from "react";
import { about, partnerStats } from "@/lib/content";
import LevelColumns from "./LevelColumns";
import { Count, Reveal } from "./motion";

const figures = partnerStats.slice(0, 2);

export default function About() {
  return (
    <section id="about" className="wrap scroll-mt-24 py-16 md:py-24">
      <Reveal y={16}>
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
          <h2 className="h2">{about.title}</h2>
          <a href="#contact" className="btn btn-blue">
            Contact Us
          </a>
        </div>
      </Reveal>

      <Reveal y={8} className="mt-10">
        <Image
          src="/theme-test/about-banner.jpg"
          alt=""
          width={1600}
          height={426}
          sizes="(min-width: 1160px) 1160px, 100vw"
          className="aspect-[1002/308] w-full rounded-[2rem] object-cover"
        />
      </Reveal>

      <Reveal y={8} className="mt-7 grid gap-8 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto]">
        {/* both paragraphs flow through two balanced columns, so the two sides end level, as in the theme */}
        <LevelColumns className="text-[1rem] leading-6 text-slate md:col-span-2 md:columns-2 md:gap-8">
          {about.intro.map((p, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              {p.before && (
                <>
                  {p.before}
                  <span className="font-semibold text-ink">{about.brand}</span>
                </>
              )}
              {p.after}
            </Fragment>
          ))}
        </LevelColumns>
        {figures.map((f) => (
          <div key={f.title}>
            <p className="text-[2.75rem] font-bold leading-[1.1] tracking-[-0.02em] md:text-[3.5rem]">
              <Count to={f.value} />
            </p>
            <p className="text-[1rem] leading-6 text-slate">{f.caption}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
