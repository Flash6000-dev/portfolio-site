import { useEffect, useRef, useState } from "react";

/**
 * One continuous, centred panoramic Dubai skyline behind the capability grid.
 * Rendered twice at identical geometry: a faint grey base layer, and a bronze
 * copy clipped to the hovered tile's rectangle — so exactly the part of the
 * skyline crossing that tile lights up, drawn above the tile's navy surface
 * and below its text. Natural proportions only (viewBox 1600×900, ground y=880).
 */
const G = 880;
const rect = (x: number, top: number, w: number) => `M${x} ${G} V${top} H${x + w} V${G}`;

/** Burj Khalifa — symmetric stepped setbacks tapering into a spire. */
const khalifa = (cx: number, top: number, hw: number) => {
  const h = G - top;
  const tiers: [number, number][] = [[1, 0.16], [0.8, 0.3], [0.63, 0.43], [0.49, 0.55], [0.37, 0.65], [0.27, 0.74], [0.19, 0.81], [0.12, 0.87], [0.07, 0.91]];
  let l = `M${cx - hw} ${G}`, r = `M${cx + hw} ${G}`;
  tiers.forEach(([w, f], i) => {
    const y = G - h * f;
    l += ` V${y}`; r += ` V${y}`;
    const nw = tiers[i + 1]?.[0];
    if (nw !== undefined) { l += ` H${cx - hw * nw}`; r += ` H${cx + hw * nw}`; }
    void w;
  });
  l += ` L${cx} ${top}`; r += ` L${cx} ${top}`;
  return [l, r, `M${cx} ${G - h * 0.3} V${G}`, `M${cx - hw * 0.4} ${G - h * 0.43} V${G} M${cx + hw * 0.4} ${G - h * 0.43} V${G}`];
};
const emirates = (x: number) => [
  `M${x} ${G} V300 L${x + 46} 230 V${G}`, `M${x + 23} 265 V${G}`,
  `M${x + 64} ${G} V370 L${x + 100} 320 V${G}`,
];
const twist = (x: number, top: number) => {
  const m = (G + top) / 2;
  return [`M${x} ${G} C${x - 12} ${m + 110} ${x + 36} ${m - 70} ${x + 8} ${top}`, `M${x + 40} ${G} C${x + 52} ${m + 110} ${x + 4} ${m - 70} ${x + 32} ${top}`, `M${x + 8} ${top} H${x + 32}`];
};
const sail = (x: number, top: number) => {
  const h = G - top;
  return [
    `M${x} ${G} V${top}`,
    `M${x} ${top + 10} Q${x + h * 0.42} ${top + h * 0.42} ${x + h * 0.3} ${G}`,
    `M${x} ${top + h * 0.35} L${x + h * 0.27} ${top + h * 0.38} M${x} ${top + h * 0.62} L${x + h * 0.31} ${top + h * 0.65}`,
    `M${x - 26} ${top + h * 0.22} L${x} ${top + h * 0.18}`,
    `M${x - 40} ${G} Q${x + h * 0.15} ${G - 14} ${x + h * 0.42} ${G}`,
  ];
};
const almas = (x: number, top: number, w = 44) => [`M${x} ${G} V${top + 30} L${x + 16} ${top} H${x + w} V${G}`, `M${x + 16} ${top} V${G}`];
const crown = (x: number, top: number, w = 50) => [`M${x} ${G} V${top + 50} Q${x + w / 2} ${top - 10} ${x + w} ${top + 50} V${G}`, `M${x + w / 2} ${top + 20} V${top - 30}`];
const stepped = (x: number, top: number, w = 56) => [`M${x} ${G} V${top + 80} H${x + 8} V${top + 36} H${x + 16} V${top} H${x + w - 16} V${top + 36} H${x + w - 8} V${top + 80} H${x + w} V${G}`];
const frame = (x: number, top: number) => [`M${x} ${G} V${top} H${x + 110} V${G}`, `M${x + 16} ${G} V${top + 16} H${x + 94} V${G}`];

const NEAR: string[][] = [
  // left of centre
  twist(180, 420),
  [rect(232, 520, 30), rect(266, 470, 28), rect(298, 540, 32)],
  almas(342, 400, 40),
  frame(394, 560),
  [rect(514, 600, 24), rect(542, 560, 22)],
  emirates(576),
  crown(688, 430, 40),
  // centre
  khalifa(800, 30, 66),
  // right of centre
  stepped(876, 420, 54),
  crown(940, 380, 42),
  [rect(992, 500, 30), rect(1026, 560, 26), rect(1056, 470, 30)],
  almas(1096, 520, 38),
  [rect(1144, 600, 26), rect(1174, 640, 30)],
  sail(1250, 300),
  [`M1210 ${G} H1600`, `M1440 ${G - 4} H1510 L1500 ${G - 16} H1450 Z`, `M1462 ${G - 16} V${G - 28} H1480 V${G - 16}`],
];
const FAR = [
  `M0 ${G} V820 H60 V790 H110 V810 H150 V760 H190 V800 H330 V780 H370 V820 H470 V770 H500 V800 H540 V${G}`,
  `M600 ${G} V780 H630 V810 H670 V790 H740 V${G}`,
  `M860 ${G} V800 H890 V770 H950 V790 H1030 V760 H1060 V800 H1140 V780 H1190 V810 H1210 V${G}`,
  `M0 ${G} H1210`,
];

function Art({ className, svgRef }: { className: string; svgRef?: React.Ref<SVGSVGElement> }) {
  const p = (d: string, i: number) => <path key={i} d={d} pathLength={1} />;
  return (
    <svg ref={svgRef} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet"
      className={`sky absolute left-1/2 top-[58%] h-auto w-[min(max(125%,900px),2100px)] max-w-none -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <g className="sky-far">{FAR.map(p)}</g>
      {NEAR.map((g, i) => <g key={i} id={className.includes("sky-hl") ? undefined : `skyline-${i + 1}`}>{g.map(p)}</g>)}
    </svg>
  );
}

export type SkyClip = { top: number; left: number; width: number; height: number } | null;

export function Skyline({ clip }: { clip: SkyClip }) {
  const ref = useRef<SVGSVGElement>(null);
  const [draw, setDraw] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const last = useRef<SkyClip>(null);
  if (clip) last.current = clip;
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !ref.current) return;
    setDraw(true);
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setDrawn(true); io.disconnect(); }
    }, { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  const c = last.current;
  return (
    <div aria-hidden className="sky-fade pointer-events-none absolute inset-0 z-[1] overflow-hidden">
      <Art svgRef={ref} className={`sky-base ${draw ? "draw" : ""} ${drawn ? "drawn" : ""}`} />
      <div data-sky-hl={clip ? "on" : "off"} className="absolute inset-0 transition-opacity duration-300 ease-out"
        style={{ opacity: clip ? 1 : 0, clipPath: c ? `polygon(${c.left}px ${c.top}px, ${c.left + c.width}px ${c.top}px, ${c.left + c.width}px ${c.top + c.height}px, ${c.left}px ${c.top + c.height}px)` : "inset(100%)" }}>
        <Art className="sky-hl" />
      </div>
    </div>
  );
}
