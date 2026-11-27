import { lazy, Suspense, useEffect, useRef, useState } from "react";
import hero from "@/assets/hero-skyline.jpg";
import { LanesSvg } from "./ReachMap";

const Globe = lazy(() => import("./Globe"));

function canWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Skyline photo always present (SSR + fallback); globe or light 2D lanes layered on the client. */
export function HeroBackdrop() {
  const [mode, setMode] = useState<"static" | "lite" | "globe">("static");
  const [active, setActive] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const pointer = useRef<[number, number]>([0, 0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = window.innerWidth < 900;
    const lowPower = (navigator.hardwareConcurrency ?? 8) <= 4;
    setMode(!small && !lowPower && canWebGL() ? "globe" : "lite");
  }, []);

  useEffect(() => {
    if (mode !== "globe" || !wrap.current) return;
    const io = new IntersectionObserver(([e]) => setActive(!!e?.isIntersecting && !document.hidden));
    io.observe(wrap.current);
    const vis = () => setActive(!document.hidden);
    const mv = (e: PointerEvent) => {
      pointer.current = [e.clientX / window.innerWidth - 0.5, e.clientY / window.innerHeight - 0.5];
    };
    document.addEventListener("visibilitychange", vis);
    window.addEventListener("pointermove", mv, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      window.removeEventListener("pointermove", mv);
    };
  }, [mode]);

  return (
    <div ref={wrap} className="absolute inset-0" aria-hidden>
      <img
        src={hero}
        alt=""
        width={1920}
        height={1088}
        fetchPriority="high"
        className={`absolute inset-0 h-full w-full object-cover object-[70%_center] transition-opacity duration-[2000ms] ${mode === "globe" ? "opacity-25 mix-blend-luminosity" : "opacity-100"}`}
      />
      <div className="absolute inset-0 hero-overlay" />
      {mode === "globe" && (
        <div className="globe-in absolute inset-y-0 right-[-12%] w-[78%] xl:right-[-6%] xl:w-[70%]">
          <Suspense fallback={null}>
            <Globe active={active} pointer={pointer} />
          </Suspense>
        </div>
      )}
      {mode === "lite" && (
        <div className="absolute inset-x-0 bottom-0 h-1/2 opacity-60">
          <LanesSvg animated />
        </div>
      )}
    </div>
  );
}
