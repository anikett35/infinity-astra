/*
 * InvestFlow home closing panel, at the theme's measured sizes: one rounded panel, dark at the top with
 * the call to action centred, light at the bottom (its picture) where the footer sits.
 */
import Image from "next/image";
import { apps, contact, footer, socials } from "@/lib/content";
import Icon from "./Icon";
import { Reveal } from "./motion";

const heading = "text-[1rem] font-semibold leading-5";
const link = "text-slate transition-colors hover:text-blue";
const list = "mt-[1.625rem] space-y-[1.125rem] text-[1rem] leading-5";

export default function Closing() {
  return (
    <div className="px-3 pb-3 pt-12 md:px-7 md:pb-5 md:pt-20">
      <div className="glow-sweep relative mx-auto max-w-[72.5rem] overflow-hidden rounded-[2rem]">
        <Reveal y={16} className="wrap relative pt-16 text-center text-white md:pt-[6.25rem]">
          <h2 className="mx-auto max-w-[45rem] text-balance text-[clamp(2rem,4vw,3.125rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
            Ready to Secure Your Financial Future?
          </h2>
          <p className="mx-auto mt-3 max-w-[45rem] text-[1rem] leading-6 text-[#cbd2ea]">
            Don&apos;t wait to achieve your dreams. Whether it is your home, growing your assets, or protecting your family,
            we support are here to guide you. Get started on your financial success today.
          </p>
          <a href="#contact" className="btn btn-blue mt-4">
            Get a Consultation
          </a>
        </Reveal>

        <footer className="wrap relative pb-11 pt-40 text-ink md:pt-[12.5rem]">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
            <div>
              <h2 className={heading}>About</h2>
              <p className="mt-[1.625rem] max-w-[18rem] text-[1rem] leading-6 text-slate">{footer.about}</p>
            </div>
            <nav aria-label="Quick Links">
              <h2 className={heading}>Quick Links</h2>
              <ul className={list}>
                {footer.quickLinks.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={link}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className={heading}>Our Services</h2>
              <ul className={`${list} text-slate`}>
                {footer.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <address className="not-italic">
              <h2 className={heading}>Contact Info</h2>
              <ul className={`${list} text-slate`}>
                <li>{contact.address}</li>
                <li>
                  <a href={contact.phoneHref} className={link}>
                    {contact.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className={`${link} break-all`}>
                    {contact.email}
                  </a>
                </li>
              </ul>
            </address>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
            <ul className="flex gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-full bg-white text-ink transition-colors hover:bg-blue hover:text-white"
                  >
                    <Icon name={s.icon} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <a href={apps.play} aria-label="Get it on Google Play">
                <Image src="/img/google-play.svg" alt="" width={162} height={48} className="h-11 w-auto" unoptimized />
              </a>
              <a href={apps.ios} aria-label="Download on the App Store">
                <Image src="/img/app-store.png" alt="" width={162} height={48} className="h-11 w-auto" />
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-4 text-[1rem] leading-5 text-slate">
            <p>
              Copyright © 2026 <span className="font-semibold text-ink">Infinity Arthvishva</span>. All Rights Reserved. |
              Designed by <span className="font-semibold text-ink">Spedrix</span>
            </p>
            <p className="flex gap-3">
              <a href={footer.privacy} className={link}>
                Privacy Policy
              </a>
              <span aria-hidden>|</span>
              <a href={footer.terms} className={link}>
                Terms &amp; Conditions
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
