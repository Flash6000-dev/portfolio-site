import { useEffect, useRef, useState } from "react";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    el.querySelectorAll(".reveal").forEach((n) => io.observe(n));
    if (el.classList.contains("reveal")) io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Hover-driven selection on mouse, tap-to-toggle on touch, focus for keyboard. One key at a time. */
export function useHoverSelect() {
  const [sel, setSel] = useState<string | null>(null);
  const touch = useRef(false);
  const bind = (key: string) => ({
    onPointerDown: (e: React.PointerEvent) => { touch.current = e.pointerType !== "mouse"; },
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setSel(key); },
    onPointerLeave: (e: React.PointerEvent) => { if (e.pointerType === "mouse") setSel(null); },
    onFocus: () => { if (!touch.current) setSel(key); },
    onBlur: () => { if (!touch.current) setSel(null); },
    onClick: () => { if (touch.current) setSel((s) => (s === key ? null : key)); },
  });
  return [sel, bind] as const;
}

export function useCountUp(target: number, start: boolean, duration = 1600) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return v;
}
