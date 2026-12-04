"use client";

import Image from "next/image";
import { Fragment, useState, type FocusEvent, type KeyboardEvent } from "react";
import { calculators, menu, productMenu, SITE } from "@/lib/content";
import Icon from "./Icon";

const item =
  "flex items-center gap-1.5 whitespace-nowrap rounded-full py-2 text-[1rem] font-medium tracking-[-0.02em] transition-opacity hover:opacity-70";

/* Like the reference, the bar shows a few links. Every other entry of the current website sits under "Pages". */
const shown = ["Home", "About Us", "Product", "Contact Us"];

function Badge({ text }: { text: string }) {
  return <span className="rounded-full bg-[#e5484d] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">{text}</span>;
}

/* InvestFlow "Pages" dropdown: a wide white panel under the bar, bold column headings and plain text links
   in columns, no icons. It is placed against the bar (the nav is `relative`), so both menus open in one spot. */
type Entry = { label: string; href: string; badge?: string };
type Group = { title: string; columns: Entry[][]; end?: boolean };

const split = (links: Entry[], size: number) =>
  Array.from({ length: Math.ceil(links.length / size) }, (_, i) => links.slice(i * size, (i + 1) * size));

function Panel({ id, open, groups }: { id: string; open: boolean; groups: Group[] }) {
  return (
    <div
      id={id}
      className={`absolute right-5 top-full w-max max-w-[calc(100%-2.5rem)] pt-1 transition-[opacity,visibility,translate] duration-200 md:right-6 ${
        open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
      }`}
    >
      <div className="card flex gap-x-12 rounded-3xl px-10 pb-9 pt-10 text-ink">
        {groups.map((g) => (
          <div key={g.title} className={g.end ? "ml-6" : ""}>
            <p className="whitespace-nowrap text-[1rem] font-semibold leading-5">{g.title}</p>
            <div className="mt-6 flex items-start gap-x-8">
              {g.columns.map((column) => (
                <ul key={column[0].label} className="space-y-4">
                  {column.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="flex items-center gap-2 whitespace-nowrap text-[1rem] leading-6 text-slate transition-colors hover:text-blue">
                        {l.label}
                        {l.badge && <Badge text={l.badge} />}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* opens on hover or click; closes when the pointer or the focus leaves, or on Escape */
function useMenu() {
  const [open, setOpen] = useState(false);
  return {
    open,
    show: () => setOpen(true),
    events: {
      onMouseEnter: () => setOpen(true),
      onMouseLeave: () => setOpen(false),
      onKeyDown: (e: KeyboardEvent) => e.key === "Escape" && setOpen(false),
      onBlur: (e: FocusEvent) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false),
    },
  };
}

const products = (title: string) => productMenu.find((g) => g.title === title)!.links;

const productGroups: Group[] = [
  { title: "Loans", columns: split(products("Loans"), 5) },
  { title: "Investments", columns: [products("Investments")] },
  { title: "More", columns: [["Mutual Fund", "Real Estate", "Unlisted"].flatMap(products)], end: true },
];

function ProductMenu() {
  const { open, show, events } = useMenu();

  return (
    <li className="flex items-center self-stretch" {...events}>
      <button type="button" className={`${item} ${open ? "text-blue" : ""}`} aria-expanded={open} aria-controls="menu-product" onClick={show}>
        Product
        <Icon name="down" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <Panel id="menu-product" open={open} groups={productGroups} />
    </li>
  );
}

const pages: Entry[] = menu.filter((m) => m.label !== "Product" && m.label !== "Calculator");

const moreGroups: Group[] = [
  { title: "Main pages", columns: split(pages, 4) },
  { title: "Calculators", columns: split(calculators, 5) },
  { title: "Account", columns: [[{ label: "Login", href: SITE }, { label: "Signup", href: SITE }]], end: true },
];

function PagesMenu() {
  const { open, show, events } = useMenu();

  return (
    <li className="flex items-center self-stretch" {...events}>
      <button type="button" className={`${item} ${open ? "text-blue" : ""}`} aria-expanded={open} aria-controls="menu-pages" onClick={show}>
        Pages
        <Icon name="down" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <Panel id="menu-pages" open={open} groups={moreGroups} />
    </li>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const close = () => {
    setOpen(false);
    setSection(null);
  };

  return (
    <header
      className={`absolute inset-x-0 top-0 z-50 ${open ? "bg-white text-ink shadow-xl" : "pt-3 text-white md:pt-8"}`}
    >
      <nav className="wrap relative flex h-[4.5rem] items-center justify-between gap-3 min-[1024px]:max-xl:px-14">
        <a href="#home" className="mr-auto shrink-0" aria-label="Infinity Arthvishva home">
          <Image
            src={open ? "/img/logo.png" : "/img/logo-white.png"}
            alt="Infinity Arthvishva"
            width={1484}
            height={661}
            className="h-14 w-auto"
            preload
          />
        </a>

        <ul className="ml-auto mr-5 hidden items-center gap-5 self-stretch min-[1024px]:flex">
          {menu.filter((m) => shown.includes(m.label)).map((m) =>
            m.label === "Product" ? (
              <Fragment key={m.label}>
                <ProductMenu />
                <PagesMenu />
              </Fragment>
            ) : (
              <li key={m.label}>
                <a href={m.href} className={item}>
                  {m.label}
                  {m.badge && <Badge text={m.badge} />}
                </a>
              </li>
            ),
          )}
        </ul>

        <a href={SITE} className="btn btn-blue hidden shrink-0 whitespace-nowrap min-[1024px]:inline-flex">
          Become A Partner
        </a>

        <button
          type="button"
          className="relative grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink min-[1024px]:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => (open ? close() : setOpen(true))}
        >
          <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
          <span className={`absolute h-[1.5px] w-5 bg-ink transition-transform ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" data-lenis-prevent className="min-[1024px]:hidden">
          <ul className="mx-auto max-h-[calc(100svh-4.5rem)] max-w-[40rem] overflow-y-auto px-6 pb-6 text-ink">
            {menu.map((m) => {
              const groups =
                m.label === "Product" ? productMenu : m.label === "Calculator" ? [{ title: "", links: calculators }] : null;
              return (
                <li key={m.label}>
                  {groups ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-3 text-lg"
                        aria-expanded={section === m.label}
                        onClick={() => setSection((v) => (v === m.label ? null : m.label))}
                      >
                        {m.label}
                        <Icon name="down" className={`size-4 ${section === m.label ? "rotate-180" : ""}`} />
                      </button>
                      {section === m.label && (
                        <div className="rounded-3xl bg-mist px-4 py-3">
                          {groups.map((g) => (
                            <div key={g.title} className="py-1.5">
                              {g.title && <p className="font-semibold">{g.title}</p>}
                              <ul className="grid grid-cols-2 gap-x-4">
                                {g.links.map((l) => (
                                  <li key={l.label}>
                                    <a href={l.href} onClick={close} className="block py-1.5 text-[14px] text-slate">
                                      {l.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a href={m.href} onClick={close} className="flex items-center gap-2 py-3 text-lg">
                      {m.label}
                      {m.badge && <Badge text={m.badge} />}
                    </a>
                  )}
                </li>
              );
            })}
            <li className="grid grid-cols-2 gap-3 pt-4">
              <a href={SITE} className="rounded-full border border-line py-3 text-center">
                Login
              </a>
              <a href={SITE} className="rounded-full border border-line py-3 text-center">
                Signup
              </a>
              <a href={SITE} className="col-span-2 rounded-full bg-blue py-3 text-center text-white">
                Become A Partner
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
