"use client";

/*
 * App download block copied from the habitline template's closing section (testing only: its clouds and
 * hand picture are in public/theme-test/habitline, with the Infi World app screen put on the phone).
 * Measured on the template at 1536px wide, in px like the template (not rem): the block is 1459px tall and
 * its 752px content is pinned 200px below the top of the screen. Counted from the moment the block's top
 * reaches the top of the screen: 0-230px the clouds part from the middle back to their places, 90-240px
 * the left words fade up 50px, 230-500px the hand rises 250px and fades in, 480-700px the right column
 * fades up 50px.
 * Text, QR codes, store links and the screen are the Infi World app's own; colours are ours.
 */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { apps } from "@/lib/content";

const H = "/theme-test/habitline/";

/* the block is 1459px tall; progress 0-1 runs over that many px of scrolling */
const TALL = 1459;
const at = (px: number) => px / TALL;

/* one cloud: final place and size in the 1200px content box, and where it starts (dx, dy) */
type Cloud = { src: string; w: number; h: number; x: number; y: number; dx: number; dy: number; front?: boolean };
const clouds: Cloud[] = [
  { src: "cloud-small.png", w: 572, h: 190, x: -185, y: 50, dx: 400, dy: 40 },
  { src: "cloud-left.png", w: 736, h: 440, x: -349, y: 150, dx: 400, dy: 40 },
  { src: "cloud-right.png", w: 813, h: 470, x: 622, y: 40, dx: -400, dy: -100, front: true },
  { src: "cloud-small.png", w: 572, h: 190, x: 1056, y: 150, dx: -400, dy: -100, front: true },
  { src: "cloud-bottom-1.png", w: 873, h: 290, x: -260, y: 412, dx: 0, dy: -250, front: true },
  { src: "cloud-bottom-2.png", w: 873, h: 290, x: 588, y: 462, dx: -220, dy: -250, front: true },
  { src: "cloud-floor.png", w: 2989, h: 588, x: -339, y: 484, dx: 0, dy: -400, front: true },
];

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(min-width: 64rem)");
    const set = () => setWide(q.matches);
    set();
    q.addEventListener("change", set);
    return () => q.removeEventListener("change", set);
  }, []);
  return wide;
}

function CloudImage({ c, p, still }: { c: Cloud; p: MotionValue<number>; still: boolean }) {
  const x = useTransform(p, [0, at(230)], [c.dx, 0]);
  const y = useTransform(p, [0, at(230)], [c.dy, 0]);
  const move = still ? {} : { x, y };
  return (
    <motion.div
      aria-hidden
      style={{ ...move, left: c.x, top: c.y, width: c.w, height: c.h }}
      className={`pointer-events-none absolute ${c.front ? "z-30" : "z-0"}`}
    >
      <Image src={H + c.src} alt="" fill sizes={`${c.w}px`} className={c.src === "cloud-floor.png" ? "object-cover" : "object-contain"} />
    </motion.div>
  );
}

function Apple() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
      <path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.35-.14-2.64.8-3.33.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.59 2.18-1.54 2.66-.39 6.59 1.1 8.75.73 1.05 1.6 2.24 2.73 2.2 1.1-.05 1.51-.71 2.84-.71 1.32 0 1.7.71 2.86.69 1.18-.02 1.93-1.07 2.65-2.13.84-1.22 1.18-2.4 1.2-2.46-.03-.01-2.3-.88-2.32-3.52ZM14.2 6.13c.6-.73 1.01-1.75.9-2.76-.87.04-1.92.58-2.54 1.31-.56.65-1.05 1.68-.92 2.68.97.08 1.96-.49 2.56-1.23Z" />
    </svg>
  );
}

function Android() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current">
      <path d="M6 18a1 1 0 0 0 1 1h1v3a1.5 1.5 0 0 0 3 0v-3h2v3a1.5 1.5 0 0 0 3 0v-3h1a1 1 0 0 0 1-1V8H6v10ZM3.5 8A1.5 1.5 0 0 0 2 9.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 3.5 8Zm17 0A1.5 1.5 0 0 0 19 9.5v7a1.5 1.5 0 0 0 3 0v-7A1.5 1.5 0 0 0 20.5 8Zm-5.03-5.84 1.3-1.3a.5.5 0 1 0-.7-.71l-1.48 1.48A5.94 5.94 0 0 0 12 1c-.96 0-1.86.23-2.66.63L7.85.15a.5.5 0 1 0-.7.7l1.31 1.31A5.97 5.97 0 0 0 6 7h12a5.97 5.97 0 0 0-2.53-4.84ZM10 5H9V4h1v1Zm5 0h-1V4h1v1Z" />
    </svg>
  );
}

export default function Download() {
  const block = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const wide = useWide();
  const still = !!reduce || !wide;
  const [os, setOs] = useState<"android" | "ios">("android");

  /* 0 when the block's top reaches the top of the screen, 1 when its bottom does */
  const { scrollYProgress: p } = useScroll({ target: block, offset: ["start start", "end start"] });
  const handY = useTransform(p, [at(230), at(500)], [250, 0]);
  const handOpacity = useTransform(p, [at(230), at(500)], [0, 1]);
  const leftY = useTransform(p, [at(90), at(240)], [50, 0]);
  const leftOpacity = useTransform(p, [at(90), at(240)], [0, 1]);
  const rightY = useTransform(p, [at(480), at(700)], [50, 0]);
  const rightOpacity = useTransform(p, [at(480), at(700)], [0, 1]);

  return (
    <section
      ref={block}
      className="relative mt-16 bg-[linear-gradient(180deg,#ffffff_0%,#eef3ff_25%,#e7eeff_70%,#ffffff_100%)] md:mt-20 lg:h-[1459px]"
    >
      <div className="overflow-hidden lg:sticky lg:top-[200px] lg:h-[752px]">
        <div className="relative mx-auto max-w-[1260px] px-5 md:px-[30px]">
          <div className="relative grid gap-12 pt-16 lg:block lg:h-[752px] lg:pt-0">
            {/* clouds, at their places in the 1200px box */}
            <div className="absolute inset-0 hidden lg:block">
              {clouds.map((c, i) => (
                <CloudImage key={i} c={c} p={p} still={still} />
              ))}
            </div>

            <motion.div style={still ? undefined : { y: leftY, opacity: leftOpacity }} className="relative z-40 lg:absolute lg:left-0 lg:top-0 lg:w-[344px] lg:pt-[100px]">
              <h2 className="text-[34px] font-medium leading-[1.2] tracking-[-0.02em]">Quick App Download</h2>
              <p className="mt-[13px] text-[18px] font-normal leading-[1.3] text-slate">Scan this QR code to download the Infi World app.</p>
              <div className="mt-[30px] flex flex-col items-start gap-5">
                <a
                  href={apps.ios}
                  className="inline-flex h-[56px] items-center gap-2.5 rounded-full bg-ink px-[34px] text-[18px] font-normal text-white shadow-[0_12px_24px_-8px_rgba(0,16,53,0.5)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <Apple />
                  Download for iPhone
                </a>
                <a
                  href={apps.play}
                  className="inline-flex h-[56px] items-center gap-2.5 rounded-full bg-[#e3e9fb] px-[34px] text-[18px] font-normal text-ink transition-colors duration-300 hover:bg-[#d3defd]"
                >
                  <Android />
                  Get it on Android
                </a>
              </div>
            </motion.div>

            <motion.div style={still ? undefined : { y: rightY, opacity: rightOpacity }} className="relative z-40 lg:absolute lg:right-0 lg:top-0 lg:w-[344px] lg:pt-[100px]">
              <h3 className="text-[34px] font-medium leading-[1.2] tracking-[-0.02em]">Scan to Download</h3>
              <div className="mt-6 w-[234px] rounded-[28px] bg-white p-3 shadow-[0_20px_40px_-24px_rgba(0,16,53,0.35)]">
                <div className="rounded-[1.25rem] bg-[#e3e9fb] p-3">
                  <Image
                    src={os === "android" ? "/img/app-qr.png" : "/img/app-qr-ios.jpeg"}
                    alt={`${os === "android" ? "Android" : "iOS"} QR Code`}
                    width={684}
                    height={684}
                    className="w-full rounded-xl bg-white p-2"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 rounded-full bg-mist p-1">
                  {(["android", "ios"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={os === v}
                      onClick={() => setOs(v)}
                      className={`rounded-full py-2 text-[0.875rem] font-semibold transition-colors ${os === v ? "bg-blue text-white" : "text-slate"}`}
                    >
                      {v === "android" ? "Android" : "iOS"}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* the hand with the phone, in the middle, rising out of the clouds */}
            <motion.div
              style={still ? undefined : { y: handY, opacity: handOpacity }}
              className="relative z-10 mx-auto -mb-28 w-[19rem] sm:w-[22rem] lg:absolute lg:left-[354px] lg:top-0 lg:mb-0 lg:w-[492px]"
            >
              <Image
                src={H + "hand-phone-infi.png"}
                alt="Infi World app on a phone"
                width={1046}
                height={1600}
                sizes="(min-width: 1024px) 492px, 352px"
                className="w-full"
              />
            </motion.div>

            {/* the bottom edge melts into white, so the block ends softly above the footer card */}
            <div aria-hidden className="pointer-events-none absolute inset-x-[-50vw] bottom-0 z-30 hidden h-28 bg-gradient-to-b from-white/0 to-white lg:block" />

            {/* small screens: one band of cloud over the bottom of the hand */}
            <div aria-hidden className="pointer-events-none absolute inset-x-[-40%] bottom-[-3rem] z-30 h-52 lg:hidden">
              <Image src={H + "cloud-floor.png"} alt="" fill sizes="200vw" className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
