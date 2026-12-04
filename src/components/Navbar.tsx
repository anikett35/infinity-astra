"use client";

import Image from "next/image";
import { useState } from "react";
import { calculators, menu, productMenu, SITE } from "@/lib/content";
import Icon from "./Icon";

const item =
  "flex items-center gap-1.5 whitespace-nowrap rounded-full py-2 text-[1rem] font-medium tracking-[-0.02em] transition-opacity hover:opacity-70";

/* Like the reference, the bar shows four links. Every other entry of the current website sits behind the menu button. */
const shown = ["Home", "About Us", "Product", "Contact Us"];

function Badge({ text }: { text: string }) {
  return <span className="rounded-full bg-[#e5484d] px-1.5 py-0.5 text-[10px] font-semibold leading-none text-white">{text}</span>;
}

/* Product menu: the five groups on the left, the links of the chosen group on the right. */
function ProductMenu() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState(0);

  return (
    <li
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button type="button" className={item} aria-expanded={open} aria-controls="menu-product" onClick={() => setOpen(true)}>
        Product
        <Icon name="down" className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      <div
        id="menu-product"
        className={`absolute -left-6 top-full pt-3 transition-[opacity,visibility,translate] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
        }`}
      >
        <div className="card flex w-[480px] gap-2 rounded-3xl p-3 text-ink">
          <ul className="w-[180px] shrink-0">
            {productMenu.map((g, i) => (
              <li key={g.title}>
                <button
                  type="button"
                  aria-expanded={group === i}
                  onMouseEnter={() => setGroup(i)}
                  onFocus={() => setGroup(i)}
                  onClick={() => setGroup(i)}
                  className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-[14px] font-medium ${
                    group === i ? "bg-mist text-blue" : ""
                  }`}
                >
                  {g.title}
                  <Icon name="chevron" className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
          <ul className="grid flex-1 content-start">
            {productMenu[group].links.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="block rounded-full px-4 py-2 text-[14px] text-slate hover:bg-mist hover:text-blue">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

function MoreMenu() {
  const [open, setOpen] = useState(false);
  const rest = [...menu.filter((m) => !shown.includes(m.label)), { label: "Login", href: SITE }, { label: "Signup", href: SITE }];

  return (
    <div
      className="relative hidden min-[1024px]:block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu-more"
        onClick={() => setOpen(true)}
        className="grid size-[3.125rem] place-items-center rounded-full border border-white/30 transition-colors hover:bg-white/10"
      >
        <span className="h-[1.5px] w-5 -translate-y-[3px] bg-current" />
        <span className="absolute h-[1.5px] w-5 translate-y-[3px] bg-current" />
      </button>
      <div
        id="menu-more"
        className={`absolute right-0 top-full pt-3 transition-[opacity,visibility,translate] duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0"
        }`}
      >
        <ul className="card w-[13rem] rounded-3xl p-2 text-ink">
          {rest.map((m) => (
            <li key={m.label}>
              <a
                href={m.href}
                className="flex items-center gap-2 rounded-full px-4 py-2 text-[0.875rem] font-medium hover:bg-mist hover:text-blue"
              >
                {m.label}
                {"badge" in m && m.badge && <Badge text={m.badge} />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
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
      <nav className="wrap flex h-[4.5rem] items-center justify-between gap-3">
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

        <ul className="ml-auto mr-5 hidden items-center gap-5 min-[1024px]:flex">
          {menu.filter((m) => shown.includes(m.label)).map((m) =>
            m.label === "Product" ? (
              <ProductMenu key={m.label} />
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
        <MoreMenu />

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
