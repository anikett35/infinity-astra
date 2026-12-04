/*
 * InvestFlow "Investment highlights" cards (centred heading, white cards with a round picture, name,
 * text and a pill at the bottom), arranged as a family tree: the group company on top, a connector,
 * then its four companies. Names and registration details from https://www.infinityarthvishva.com/.
 * The companies appear one by one (CompanyTree). Hover as the theme: the card shrinks a little, its border goes and a soft light picture fades in.
 */
import Image from "next/image";
import { companies, groupCompany } from "@/lib/content";
import CompanyTree from "./CompanyTree";
import { Reveal } from "./motion";

/* advisory, mutual fund, finance, wealth */
const art = ["mile-person-cut.png", "news-thumb-1-cut.png", "approach-2-cut.png", "value-3-cut.png"];

/* Label above value. With `rows`, a shorter list keeps a blank row before its last line, so every company card
   starts on the same line and ends with GST status on the same line. */
function Details({ items, rows = 0 }: { items: readonly { label: string; value: string }[]; rows?: number }) {
  const list: ({ label: string; value: string } | null)[] = [...items];
  while (list.length < rows) list.splice(-1, 0, null);
  return (
    <dl className="mt-4 grid gap-y-3 text-[0.9375rem] leading-5">
      {list.map((d, i) =>
        d ? (
          <div key={d.label}>
            <dt className="text-[0.75rem] font-semibold tracking-[0.04em] text-muted">{d.label}</dt>
            <dd className="break-all text-[0.875rem] font-semibold text-ink">{d.value}</dd>
          </div>
        ) : (
          <div key={i} aria-hidden className="hidden h-10 lg:block" />
        ),
      )}
    </dl>
  );
}

const pill = "inline-flex rounded-full px-4 py-3 text-[1rem] leading-5";
const title = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export default function Companies() {
  return (
    <section className="wrap py-16 md:py-24">
      <Reveal y={16} className="mx-auto max-w-[31.25rem] text-center">
        <h2 className="h2">Group of Companies</h2>
        <p className="mt-3 text-[1rem] leading-6 text-slate">Infinity Arthvishva Group Network</p>
      </Reveal>

      {/* the group company */}
      <Reveal y={48} className="mx-auto mt-12 max-w-[34rem]">
        <article className="card group relative flex flex-col gap-6 overflow-hidden rounded-[2rem] px-6 py-8 transition duration-500 hover:scale-[0.96] hover:border-transparent sm:flex-row sm:items-center md:px-8">
          <div aria-hidden className="absolute inset-0 scale-[1.4] bg-[url('/theme-test/highlight-bg.jpg')] bg-cover bg-center opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100" />
          <Image src="/theme-test/value-1-cut.png" alt="" width={912} height={756} sizes="96px" className="relative size-24 shrink-0 object-contain" />
          <div className="relative min-w-0 flex-1">
            <h3 className="text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em]">{groupCompany.name}</h3>
            <Details items={groupCompany.details} />
          </div>
        </article>
      </Reveal>

      <CompanyTree
        cards={companies.map((c, i) => ({
          key: c.name,
          card: (
              <article className="card group relative flex h-full flex-col overflow-hidden rounded-[2rem] px-6 py-10 transition duration-500 hover:scale-[0.96] hover:border-transparent">
                <div aria-hidden className="absolute inset-0 scale-[1.4] bg-[url('/theme-test/highlight-bg.jpg')] bg-cover bg-center opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100" />
                <Image src={`/theme-test/${art[i]}`} alt="" width={498} height={498} sizes="64px" className="relative size-16 object-contain" />
                <h3 className="relative mt-6 text-[1.25rem] lg:min-h-[4.875rem] font-semibold leading-[1.3] tracking-[-0.02em]">{c.name}</h3>
                <div className="relative">
                  <Details items={c.details} rows={3} />
                </div>
                <div className="relative mt-auto flex items-center gap-3 pt-10">
                  <span className={`${pill} bg-mist text-blue transition-colors duration-500 group-hover:bg-white`}>{title(c.tag)}</span>
                </div>
              </article>
          ),
        }))}
      />
    </section>
  );
}
