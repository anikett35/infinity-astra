"use client";

/*
 * A paragraph in two columns that always end on the same line. With an odd number of lines one column would be
 * a line short, so the text is narrowed a little, step by step, until both columns end level.
 */
import { useEffect, useRef, type ReactNode } from "react";

function level(p: HTMLParagraphElement) {
  p.style.paddingRight = "";
  if (getComputedStyle(p).columnCount !== "2") return;
  const range = document.createRange();
  range.selectNodeContents(p);
  for (let pad = 0; pad <= 96; pad += 2) {
    p.style.paddingRight = pad ? `${pad}px` : "";
    const box = p.getBoundingClientRect();
    const middle = box.left + (box.width - pad) / 2;
    let left = 0;
    let right = 0;
    for (const r of range.getClientRects()) {
      if (r.left < middle) left = Math.max(left, r.bottom);
      else right = Math.max(right, r.bottom);
    }
    if (Math.abs(left - right) < 4) return;
  }
  p.style.paddingRight = "";
}

export default function LevelColumns({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const p = ref.current;
    if (!p?.parentElement) return;
    /* the parent's width is watched, because the paragraph's own width changes while it is being levelled */
    const watch = new ResizeObserver(() => level(p));
    watch.observe(p.parentElement);
    document.fonts.ready.then(() => level(p));
    return () => watch.disconnect();
  }, []);

  return (
    <p ref={ref} className={className}>
      {children}
    </p>
  );
}
