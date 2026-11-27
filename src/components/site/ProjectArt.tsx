/**
 * Line-art vignettes for the project cards, one per project subject (index-matched to `projects`).
 * Strokes use currentColor (navy at rest, ivory on the card's navy hover); bronze marks accents.
 * Animations are CSS only (.pa-*), drawn once when the card is first seen, and off for reduced motion.
 */
const B = "var(--bronze)";
const S = { fill: "none", stroke: "currentColor", strokeWidth: 1, vectorEffect: "non-scaling-stroke" } as const;
const D = { ...S, pathLength: 1, className: "pa-draw" } as const;

function Metro() {
  // Elevated viaduct receding in perspective, with a train and a light travelling the rail.
  const piers = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 20 + i * 44 - i * i * 1.6; const s = 1 - i * 0.09; return { x, top: 92 - i * 3, h: 52 * s }; });
  return (
    <g>
      <path {...D} d="M6 90 L310 72 M6 98 L310 78" />
      {piers.map((p, i) => <path key={i} {...D} d={`M${p.x} ${p.top + 6} V${p.top + 6 + p.h} M${p.x + 8 - i} ${p.top + 6} V${p.top + 6 + p.h}`} opacity={0.7} />)}
      <g className="pa-float">
        <path {...D} d="M40 86 L60 70 H200 L214 76 V83 L40 88 Z" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} {...S} d={`M${72 + i * 18} 74 h11 v6 h-11 Z`} opacity={0.75} />)}
        <path {...S} d="M40 86 L60 70" stroke={B} strokeWidth={1.4} />
      </g>
      <path {...S} d="M6 94 L310 75" stroke={B} strokeWidth={1.4} className="pa-flow" />
      <path {...S} d="M0 150 H320" opacity={0.35} />
    </g>
  );
}

function Cemex() {
  return (
    <g>
      {[0, 1, 2].map((i) => <path key={i} {...D} d={`M${28 + i * 30} 150 V62 Q${40 + i * 30} 52 ${52 + i * 30} 62 V150`} />)}
      <path {...D} d="M140 150 V40 H172 V150 M140 70 H172 M140 100 H172 M148 40 V22 H164 V40" />
      <path {...D} d="M150 22 V8" opacity={0.6} />
      <g className="pa-spin-wrap">
        <path {...D} d="M176 120 L292 92 L296 106 L180 134 Z" />
        {[0, 1, 2, 3].map((i) => <path key={i} {...S} d={`M${198 + i * 26} ${117 - i * 6.3} l3 13`} stroke={B} strokeWidth={1.3} />)}
      </g>
      <path {...D} d="M196 134 V150 M270 116 V150" />
      <path {...S} d="M58 150 L140 76" stroke={B} strokeWidth={1.2} className="pa-flow" />
      <circle cx="157" cy="4" r="3" fill="currentColor" opacity={0.15} className="pa-float" />
      <path {...S} d="M0 150 H320" opacity={0.35} />
    </g>
  );
}

function Humanitarian() {
  return (
    <g>
      <circle {...D} cx="160" cy="84" r="64" />
      <ellipse {...S} cx="160" cy="84" rx="28" ry="64" opacity={0.45} />
      <ellipse {...S} cx="160" cy="84" rx="54" ry="64" opacity={0.3} />
      <path {...S} d="M98 64 H222 M96 84 H224 M98 104 H222" opacity={0.3} />
      <path {...S} d="M70 120 Q120 10 186 62 Q230 30 268 92" stroke={B} strokeWidth={1.4} className="pa-flow" />
      <circle cx="186" cy="62" r="3" fill={B} />
      <circle cx="268" cy="92" r="3" fill={B} />
      <circle cx="186" cy="62" r="7" {...S} stroke={B} className="pa-pulse" />
      <g className="pa-float" transform="translate(112 34) rotate(-28)">
        <path {...S} d="M0 0 H30 M18 -9 L22 0 L18 9 M3 -4 L6 0 L3 4" stroke={B} strokeWidth={1.3} />
      </g>
      <path {...D} d="M26 150 V132 H58 V150 M26 132 L42 124 L58 132" opacity={0.8} />
      <path {...S} d="M0 150 H320" opacity={0.35} />
    </g>
  );
}

function Defense() {
  // Heavy-lift transport aircraft with rear ramp lowered and a covered vehicle being loaded.
  return (
    <g>
      <g className="pa-float">
        <path {...D} d="M30 90 Q36 74 70 72 H222 L262 60 H276 L268 82 Q240 94 210 96 H52 Q34 96 30 90 Z" />
        <path {...D} d="M262 60 L276 38 H290 L280 62" />
        <path {...D} d="M110 72 L160 52 H176 L150 72" />
        <path {...S} d="M150 84 H210" opacity={0.5} />
        <path {...S} d="M210 96 L246 116" stroke={B} strokeWidth={1.4} />
      </g>
      <path {...D} d="M250 132 V118 H272 L282 126 V132 Z M254 132 a4 4 0 1 0 8 0 M270 132 a4 4 0 1 0 8 0" />
      <path {...S} d="M0 140 H320" opacity={0.35} />
      <path {...S} d="M10 150 H310" stroke={B} strokeDasharray="10 14" className="pa-flow" opacity={0.8} />
    </g>
  );
}

function Infrastructure() {
  // Charter vessel carrying lattice transmission-tower sections, a full tower ashore.
  const lattice = (x: number, y: number, w: number, h: number) => `M${x} ${y + h} L${x + w / 2 - 3} ${y} M${x + w} ${y + h} L${x + w / 2 + 3} ${y} ` +
    [0.25, 0.5, 0.75].map((f) => { const yy = y + h * f; const off = (w / 2 - 3) * (1 - f); return `M${x + off} ${yy} L${x + w - off} ${yy - h * 0.25}`; }).join(" ");
  return (
    <g>
      <path {...D} d={lattice(250, 18, 44, 112)} />
      <path {...D} d="M236 46 H308 M242 70 H302" />
      <path {...S} d="M236 46 l-4 8 M308 46 l4 8" stroke={B} strokeWidth={1.3} />
      <g className="pa-bob">
        <path {...D} d="M14 118 L28 136 H196 L214 112 Z" />
        <path {...D} d="M30 112 V88 H58 V112 M38 88 V78 H50 V88" />
        <path {...D} d={`M70 112 L80 92 H180 L190 112 ${lattice(92, 96, 22, 16)} ${lattice(130, 96, 22, 16)}`} opacity={0.85} />
        <path {...S} d="M70 112 H190" stroke={B} strokeWidth={1.3} />
      </g>
      <path {...S} d="M0 142 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0" opacity={0.4} className="pa-wave" />
      <path {...S} d="M0 152 q20 -6 40 0 t40 0 t40 0 t40 0 t40 0" opacity={0.25} className="pa-wave" />
    </g>
  );
}

function CrossTrade() {
  // Dubai control tower at the centre, container stacks, lanes reaching west (Africa) and east (Asia).
  const box = (x: number, y: number) => `M${x} ${y} h20 v10 h-20 Z`;
  return (
    <g>
      <path {...D} d="M154 150 V58 H166 V150 M146 58 L150 40 H170 L174 58 Z M160 40 V24" />
      <circle cx="160" cy="22" r="2.5" fill={B} className="pa-pulse" />
      <path {...D} d={[box(70, 140), box(92, 140), box(81, 130), box(198, 140), box(220, 140), box(242, 140), box(209, 130), box(231, 130), box(220, 120)].join(" ")} />
      <path {...S} d="M150 50 Q90 30 20 104" stroke={B} strokeWidth={1.4} className="pa-flow" />
      <path {...S} d="M170 50 Q230 30 300 104" stroke={B} strokeWidth={1.4} className="pa-flow pa-flow-rev" />
      <circle cx="20" cy="104" r="3" fill={B} /><circle cx="300" cy="104" r="3" fill={B} />
      <path {...S} d="M0 150 H320" opacity={0.35} />
    </g>
  );
}

const ART = [Metro, Cemex, Humanitarian, Defense, Infrastructure, CrossTrade];

export function ProjectArt({ index }: { index: number }) {
  const Art = ART[index];
  if (!Art) return null;
  return (
    <div aria-hidden className="pa-stage relative min-h-40 flex-1 text-navy/45 transition-[color,transform] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:text-ivory/55 lg:min-h-44">
      <svg viewBox="0 0 320 160" className="h-full w-full overflow-visible" preserveAspectRatio="xMidYMid meet">
        <Art />
      </svg>
    </div>
  );
}
