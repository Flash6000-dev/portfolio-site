import { useState } from "react";
import { REACH_HUBS as HUBS, REACH_LANES as LANES, reachHub as hub } from "@/lib/geo";

// Equirectangular projection cropped to lon -20..140, lat -40..62
const W = 1000, H = 560;
const px = (lon: number) => ((lon + 20) / 160) * W;
const py = (lat: number) => ((62 - lat) / 102) * H;

function lanePath(a: string, b: string) {
  const A = hub(a), B = hub(b);
  const x1 = px(A.lon), y1 = py(A.lat), x2 = px(B.lon), y2 = py(B.lat);
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const d = Math.hypot(x2 - x1, y2 - y1);
  // Round so server (Node) and browser (e.g. Safari's JavaScriptCore) emit identical
  // strings; their Math.hypot can differ in the last float digits, causing a hydration mismatch.
  const r = (n: number) => Math.round(n * 100) / 100;
  return `M${r(x1)},${r(y1)} Q${r(mx)},${r(my - d * 0.35)} ${r(x2)},${r(y2)}`;
}

export const REGIONS = [
  { name: "Middle East", primary: true, note: "Dubai headquarters; UAE leadership.", lanes: LANES.map((l) => l.join("-")), hubs: ["dubai"] },
  { name: "Africa", primary: true, note: "Durban and Mombasa corridors; Africa–Asia cross-trade.", lanes: ["dubai-durban", "dubai-mombasa"], hubs: ["durban", "mombasa"] },
  { name: "Europe", primary: false, note: "Agency network.", lanes: ["dubai-europe"], hubs: ["europe"] },
  { name: "Asia", primary: false, note: "Indian Subcontinent (ISC) trade lanes.", lanes: ["dubai-isc"], hubs: ["isc"] },
  { name: "Far East", primary: false, note: "Far East trade lanes; Africa–Asia cross-trade managed through Dubai.", lanes: ["dubai-fareast"], hubs: ["fareast"] },
];

export function LanesSvg({ highlight, animated, labels }: { highlight?: string[] | undefined; animated?: boolean; labels?: boolean }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <defs>
        <pattern id="dotgrid" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill="var(--mist)" opacity="0.22" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#dotgrid)" />
      {LANES.map(([a, b], i) => {
        const id = `${a}-${b}`;
        const on = !highlight || highlight.includes(id);
        return (
          <path
            key={id}
            d={lanePath(a, b)}
            fill="none"
            stroke="var(--bronze)"
            strokeWidth={on ? 1.8 : 0.8}
            opacity={on ? 0.95 : 0.2}
            pathLength={1}
            className={animated ? "lane-draw" : "transition-all duration-700"}
            style={animated ? { animationDelay: `${i * 0.7}s` } : undefined}
          />
        );
      })}
      {HUBS.map((h) => {
        const on = !highlight || h.id === "dubai" || LANES.some(([a, b]) => highlight.includes(`${a}-${b}`) && b === h.id);
        return (
          <g key={h.id} className="transition-opacity duration-700" opacity={on ? 1 : 0.35}>
            <circle cx={px(h.lon)} cy={py(h.lat)} r={h.id === "dubai" ? 6 : 4} fill="var(--bronze)" />
            {h.id === "dubai" && <circle cx={px(h.lon)} cy={py(h.lat)} r={14} fill="none" stroke="var(--bronze)" opacity={0.5} className="hub-pulse" />}
            {labels && (
              <text x={px(h.lon) + 10} y={py(h.lat) - 10} fill="var(--ivory)" fontSize="15" letterSpacing="2" className="uppercase" opacity={0.8}>
                {h.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function ReachMap() {
  const [active, setActive] = useState<number | null>(null);
  const r = active === null ? null : REGIONS[active];
  return (
    <div>
      <div className="relative aspect-[1000/560] border border-ivory/10 bg-navy/60">
        <LanesSvg highlight={r?.lanes} labels />
      </div>
      <div className="mt-px grid grid-cols-2 gap-px bg-ivory/10 sm:grid-cols-5" onMouseLeave={() => setActive(null)}>
        {REGIONS.map((x, i) => (
          <button
            key={x.name}
            type="button"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-pressed={active === i}
            className={`p-5 text-left transition-colors duration-500 ${active === i ? "bg-navy" : "bg-charcoal hover:bg-navy"}`}
          >
            <span className={`text-[0.62rem] tracking-[0.25em] uppercase ${x.primary ? "text-bronze" : "text-mist"}`}>{x.primary ? "Primary expertise" : "Trade reach"}</span>
            <span className="mt-2 block font-serif text-2xl text-ivory">{x.name}</span>
          </button>
        ))}
      </div>
      <p className="mt-5 min-h-[1.5rem] text-sm text-ivory/75" aria-live="polite">
        {r ? <><span className="text-bronze">{r.name} — </span>{r.note}</> : "Hover or focus a region to trace its lanes."}
      </p>
    </div>
  );
}
