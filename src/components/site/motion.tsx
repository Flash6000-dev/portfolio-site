import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let dead = false;
    import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      lenis = new Lenis({ duration: 1.15, anchors: { offset: -64 } });
      const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    });
    return () => { dead = true; cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  return null;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX: x }} className="no-print fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-bronze" />;
}

export function Cursor() {
  const [on, setOn] = useState(false);
  const [big, setBig] = useState(false);
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 });
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    const mv = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      setBig(!!(e.target as Element)?.closest?.("a,button,[data-cursor]"));
    };
    window.addEventListener("pointermove", mv, { passive: true });
    return () => window.removeEventListener("pointermove", mv);
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="no-print pointer-events-none fixed left-0 top-0 z-[70] -ml-4 -mt-4 hidden md:block"
    >
      <div className={`h-8 w-8 rounded-full border border-bronze transition-transform duration-300 ${big ? "scale-150 bg-bronze/10" : "scale-50"}`} />
    </motion.div>
  );
}

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 }), sy = useSpring(y, { stiffness: 200, damping: 15 });
  return (
    <motion.span
      ref={ref}
      style={{ x: sx, y: sy }}
      className={`inline-block ${className}`}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

/** Pure-CSS intro overlay: renders on the server, plays once, never blocks interaction. */
export function Intro() {
  return (
    <div aria-hidden className="intro no-print pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-navy">
      <svg viewBox="0 0 200 120" className="w-40 sm:w-52">
        <text x="100" y="86" textAnchor="middle" className="intro-mark" fontFamily="Playfair Display, Georgia, serif" fontSize="92">HK</text>
      </svg>
    </div>
  );
}

export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [ids]);
  return active;
}
