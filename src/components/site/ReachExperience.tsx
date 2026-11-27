import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { industries, projects, roles } from "@/lib/profile-data";
import { useHoverSelect } from "./hooks";
import { LanesSvg, REGIONS } from "./ReachMap";
import type { GlobeFocus } from "./ReachGlobe";

const ReachGlobe = lazy(() => import("./ReachGlobe"));

const FOCUS: Record<string, GlobeFocus> = {
  "Middle East": { lat: 25, lon: 52 },
  Africa: { lat: -10, lon: 33 },
  Europe: { lat: 42, lon: 18 },
  Asia: { lat: 24, lon: 76 },
  "Far East": { lat: 30, lon: 118 },
};

/** Industry notes use only documented facts; otherwise a plain exposure statement. */
const military = projects.find(([t]) => t.startsWith("Military"));
const oilGas = roles[0]?.points.find((p) => p.toLowerCase().includes("oil and gas"));
const INDUSTRY: Record<string, { note: string; region?: string }> = {
  "Military & Defense": military ? { note: `${military[0]}: ${military[1]}`, region: "Middle East" } : { note: "" },
  "Oil & Gas": oilGas ? { note: `C.H. Robinson: ${oilGas}`, region: "Middle East" } : { note: "" },
};
const industryNote = (x: string) => INDUSTRY[x]?.note || `Professional exposure across ${x} logistics.`;

const STATEMENT = "Building and leading logistics operations across international markets, with extensive experience spanning the Middle East and Africa.";

function canWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function ReachExperience() {
  const [mode, setMode] = useState<"static" | "globe">("static");
  const [active, setActive] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const [ind, bindInd] = useHoverSelect();
  const [reg, bindReg] = useHoverSelect();
  const [globeReg, setGlobeReg] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if ((navigator.hardwareConcurrency ?? 8) <= 2 || !canWebGL()) return;
    setMode("globe");
  }, []);
  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setActive(!!e?.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // Chips/industries rotate the globe; hovering land on the globe only highlights (no rotation under the cursor).
  const picked = REGIONS.find((r) => r.name === (reg ?? (ind ? INDUSTRY[ind]?.region : undefined)));
  const region = picked ?? (ind ? undefined : REGIONS.find((r) => r.name === globeReg));
  const focus = picked ? FOCUS[picked.name]! : null;

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-[15rem_1fr_17rem] lg:items-center lg:gap-8">
      {/* Globe */}
      <div className="reveal lg:order-2">
        <div ref={wrap} className="relative mx-auto aspect-square w-full max-w-[34rem]">
          <div aria-hidden className={`pointer-events-none absolute inset-[8%] rounded-full transition-opacity duration-700 ${ind ? "opacity-100" : "opacity-50"}`} style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--bronze) 14%, transparent), transparent 70%)" }} />
          {mode === "globe" ? (
            <Suspense fallback={null}>
              <ReachGlobe active={active} focus={focus} lanes={region?.lanes} glow={!!ind} highlight={region?.name ?? null} onHover={setGlobeReg} />
            </Suspense>
          ) : (
            <div className="absolute inset-0 flex items-center overflow-hidden rounded-full border border-ivory/10 bg-navy/70">
              <LanesSvg highlight={region?.lanes} labels />
            </div>
          )}
        </div>
        <div className="mx-auto mt-6 grid max-w-[40rem] grid-cols-2 gap-px bg-ivory/10 sm:grid-cols-5">
          {REGIONS.map((x, i) => (
            <button key={x.name} type="button" aria-pressed={reg === x.name} {...bindReg(x.name)}
              className={`${i === REGIONS.length - 1 ? "col-span-2 sm:col-span-1" : ""} px-3 py-4 text-center transition-colors duration-300 ${region?.name === x.name ? "bg-navy" : "bg-charcoal hover:bg-navy"}`}>
              <span className={`block whitespace-nowrap text-[0.58rem] tracking-[0.2em] uppercase ${x.primary ? "text-bronze" : "text-mist"}`}>{x.primary ? "Primary" : "Trade reach"}</span>
              <span className="mt-1 block font-serif text-lg leading-tight text-ivory">{x.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Industries */}
      <div className="reveal lg:order-1">
        <p className="eyebrow text-mist">Industries</p>
        <ul className="mt-4 flex flex-wrap gap-2 lg:block">
          {industries.map((x) => (
            <li key={x}>
              <button type="button" aria-pressed={ind === x} {...bindInd(x)}
                className={`group flex w-full items-center gap-3 border px-4 py-2.5 text-left font-serif text-lg transition-colors duration-300 lg:border-0 lg:border-b lg:border-ivory/10 lg:px-0 lg:py-3 lg:text-xl ${ind === x ? "border-bronze text-bronze" : "border-ivory/15 text-ivory/85"}`}>
                <span className={`hidden h-px bg-bronze transition-all duration-500 lg:block ${ind === x ? "w-6" : "w-0"}`} />
                {x}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Info panel */}
      <div className="reveal lg:order-3" aria-live="polite">
        <div className="relative min-h-[12rem] border-l border-bronze/50 pl-6">
          {ind ? (
            <div key={ind} className="hero-in" style={{ animationDuration: ".5s" }}>
              <p className="eyebrow">Industry</p>
              <h3 className="mt-3 text-3xl text-ivory">{ind}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75">{industryNote(ind)}</p>
            </div>
          ) : region ? (
            <div key={region.name} className="hero-in" style={{ animationDuration: ".5s" }}>
              <p className="eyebrow">{region.primary ? "Primary expertise" : "Trade reach"}</p>
              <h3 className="mt-3 text-3xl text-ivory">{region.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-ivory/75">{region.note}</p>
            </div>
          ) : (
            <div>
              <p className="eyebrow">Global reach</p>
              <p className="mt-4 font-serif text-2xl leading-snug text-ivory">{STATEMENT}</p>
              <p className="mt-5 text-xs tracking-[0.15em] uppercase text-mist">Hover the globe, an industry or a region</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
