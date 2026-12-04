/*
 * InvestFlow "What they say about us" block, at the theme's sizes: a light panel, heading left and note
 * right, then a tall card on the left and four cards on the right. It holds the real Board Team Members
 * from the About Us page with their own descriptions and photos. The figures are the years each
 * description states. No quotation marks: these are descriptions, not quotes.
 */
import Image from "next/image";
import { board } from "@/lib/content";
import { Reveal } from "./motion";

type Member = (typeof board.members)[number];

function Person({ m }: { m: Member }) {
  return (
    <div className="flex items-center gap-4">
      <Image src={m.photo} alt={m.name} width={240} height={240} sizes="40px" className="size-10 shrink-0 rounded-full object-cover" />
      <div className="min-w-0 leading-5">
        <p className="font-semibold">{m.name}</p>
        <p className="text-slate">{m.role}</p>
      </div>
    </div>
  );
}

/* "22+ years of experience..." gives 22+ */
const years = (m: Member) => m.text.match(/\d+\+/)?.[0];

export default function Board() {
  const [lead, ...rest] = board.members;

  return (
    <section className="px-3 py-8 md:px-7 md:py-10">
      <div className="mx-auto max-w-[72.5rem] rounded-[2rem] bg-mist py-16 md:py-[6.25rem]">
        <div className="wrap">
          <Reveal y={16} className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center md:gap-8">
            <h2 className="h2">{board.title}</h2>
            <p className="max-w-[24rem] text-[1rem] leading-6 text-slate">{board.note}</p>
          </Reveal>

          <Reveal y={10} className="mt-8 grid gap-4 lg:grid-cols-[445fr_535fr] lg:gap-[1.375rem]">
            {/* tall card: photo, description and name, centred so the height is shared evenly. The photo stays near
                its file size (240px) so it does not blur. */}
            <article className="flex flex-col items-center justify-center rounded-3xl bg-white px-6 py-10 text-center md:px-10">
              <Image src={lead.photo} alt={lead.name} width={240} height={240} sizes="208px" className="size-52 rounded-full object-cover ring-8 ring-mist" />
              <p className="mt-10 max-w-[22rem] text-balance text-[1.625rem] font-semibold leading-[1.35] tracking-[-0.02em]">{lead.text}</p>
              <div className="mt-8 w-full max-w-[22rem] border-t border-line pt-6 leading-6">
                <p className="text-[1.25rem] font-semibold">{lead.name}</p>
                <p className="mt-1 text-balance text-slate">{lead.role}</p>
              </div>
            </article>

            {/* the other four, each with the years it states */}
            <div className="grid gap-4 sm:grid-cols-2">
              {rest.map((m) => (
                <article key={m.name} className="flex flex-col rounded-3xl bg-white px-6 py-10">
                  <p className="text-[2.375rem] font-semibold leading-none tracking-[-0.02em]">{years(m)}</p>
                  <p className="mt-2 text-slate">Years of experience</p>
                  <p className="mt-4 leading-6 text-slate">{m.text}</p>
                  <div className="mt-auto pt-8">
                    <Person m={m} />
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
