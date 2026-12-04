/*
 * InvestFlow "Our latest news" block, at the theme's measured sizes (theme px / 16 = rem here):
 * centred heading; on the left a tall card (picture on a soft background, a white card at the bottom
 * with the title, category pill and date); on the right two wide cards with a square picture, then a
 * dark card. Hover: the picture grows a little and the title turns blue.
 * Content: the Business Events on https://www.infinityarthvishva.com/page/event (Media Center). The
 * theme's dark card holds a newsletter form; we have no newsletter, so it links to the Media Center.
 */
import Image from "next/image";
import { news } from "@/lib/content";
import { Reveal } from "./motion";

const thumbs = ["/theme-test/news-thumb-1.jpg", "/theme-test/news-thumb-2.jpg"];

function Meta({ date }: { date: string }) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-[0.8125rem] text-[1rem] font-medium leading-5">
      <span className="rounded-full bg-mist px-4 py-3 text-blue">{news.category}</span>
      <span className="text-slate">{date}</span>
    </div>
  );
}

const shadow = "shadow-[0_1px_1px_rgba(5,17,45,0.06),0_4px_4px_rgba(154,196,255,0.06)]";

export default function News() {
  const [lead, ...rest] = news.items;

  return (
    <section className="wrap py-16 md:py-[6.25rem]">
      <Reveal y={16} className="mx-auto max-w-[34.125rem] text-center">
        <h2 className="h2">{news.title}</h2>
        <p className="mt-3 text-[1rem] leading-6 text-slate">{news.note}</p>
      </Reveal>

      <div className="mt-[1.875rem] grid gap-5 lg:grid-cols-[495fr_487fr]">
        {/* tall card; the two columns stretch to one height, so their bottoms line up */}
        <Reveal y={48} className="h-full">
          <a
            href={news.link}
            className={`group relative flex h-[36.625rem] flex-col lg:h-full lg:min-h-[36.625rem] overflow-hidden rounded-[2rem] bg-[url('/theme-test/news-card-bg.jpg')] bg-cover bg-center ${shadow}`}
          >
            <div className="relative h-[23.5625rem] overflow-hidden">
              <Image
                src={lead.art}
                alt=""
                fill
                sizes="(min-width: 1024px) 495px, 100vw"
                className="object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-x-[1.875rem] bottom-[1.875rem] rounded-3xl bg-white px-6 py-[2.125rem]">
              <h3 className="text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue">
                {lead.title}
              </h3>
              <Meta date={lead.date} />
            </div>
          </a>
        </Reveal>

        <div className="flex flex-col gap-6">
          {rest.map((item, i) => (
            <Reveal key={item.title} y={48} delay={(i + 1) * 0.08}>
              <a href={news.link} className="group flex items-center gap-5">
                <div className="relative size-[10.0625rem] shrink-0 overflow-hidden rounded-3xl">
                  <Image
                    src={thumbs[i]}
                    alt=""
                    fill
                    sizes="161px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[1.25rem] font-semibold leading-[1.25] tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue">
                    {item.title}
                  </h3>
                  <Meta date={item.date} />
                </div>
              </a>
            </Reveal>
          ))}

          {/* the theme's dark card, linking to every event */}
          <Reveal y={48} delay={0.24} className="flex flex-1 flex-col">
            <div className="flex flex-1 flex-col justify-center rounded-3xl bg-[#001035] bg-[url('/theme-test/newsletter-bg.jpg')] bg-cover bg-center px-6 py-10 text-white">
              <h3 className="max-w-[12.5rem] text-[1.375rem] font-semibold leading-[1.25] tracking-[-0.02em]">{news.category}</h3>
              <div className="mt-[1.875rem] flex h-[4.125rem] items-center justify-between gap-4 rounded-full bg-white pl-6 pr-2">
                <span className="truncate text-[1rem] font-medium text-[#00143f]">{news.label}</span>
                <a href={news.link} className="btn btn-blue h-[3.25rem]">
                  View All
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
