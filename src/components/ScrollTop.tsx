"use client";

import Icon from "./Icon";
import { useScrolled } from "./motion";

export default function ScrollTop() {
  const show = useScrolled(600);

  return (
    <a
      href="#home"
      aria-label="Scroll to top"
      tabIndex={show ? 0 : -1}
      className={`fixed bottom-5 right-5 z-40 grid size-11 place-items-center rounded-full bg-blue text-white shadow-lg transition-[opacity,visibility] ${
        show ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      <Icon name="up" className="size-5" />
    </a>
  );
}
