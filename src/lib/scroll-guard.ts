/* A click that lands right after a scroll is a touchpad tap during the scroll, not a choice: accordions ignore it. */
let last = 0;
if (typeof window !== "undefined") {
  window.addEventListener("scroll", () => (last = Date.now()), { passive: true, capture: true });
  window.addEventListener("wheel", () => (last = Date.now()), { passive: true, capture: true });
}
export const scrolledJustNow = () => Date.now() - last < 500;
