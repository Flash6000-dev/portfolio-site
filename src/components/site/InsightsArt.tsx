import { motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";

/**
 * Editorial visual for the Education / Industry Voice section, sitting in the empty space beside the
 * press clipping. It carries the About section's closing idea, "leadership is the discipline of making
 * room": three oversized serif words (Team, Market, Idea) drawn in outline that fill with bronze one
 * after another as the section scrolls into view, over slow drifting bronze contour lines.
 *
 * Interactive (mouse only): a bronze glow follows the cursor and brightens the contour lines beneath it,
 * words and lines drift a few pixels at different depths, and hovering a word lifts it, dims the others
 * and lights its caption. Pointer position goes straight to CSS variables (no React re-renders).
 * Decorative only (aria-hidden): the sentence itself lives in the About section as real text.
 * Colour comes from CSS vars so it flips to ivory when the section darkens. All motion is CSS and stops
 * for reduced motion; the contour lines only animate once seen, so they cost nothing off-screen.
 */
const ROWS = [
  ["Team", "to grow"],
  ["Market", "to open"],
  ["Idea", "to become a business"],
] as const;

const W = 640; // one full drift cycle; every wave period divides it, so the loop is seamless
const H = 600;
const LINES = 15;

function wave(y: number, amp: number, k: number, phase: number) {
  const p = W / k;
  const half = p / 2;
  const reps = Math.ceil((W * 2 + p) / half);
  let d = `M${-phase * p} ${y} q${half / 2} ${-amp} ${half} 0`;
  for (let i = 1; i < reps; i++) d += ` t${half} 0`;
  return d;
}

export function InsightsArt() {
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const lines = useMemo(
    () =>
      Array.from({ length: LINES }, (_, i) => {
        const k = [1, 2, 1, 3, 2][i % 5] as number;
        return {
          d: wave(30 + i * ((H - 60) / (LINES - 1)), 14 + ((i * 7) % 5) * 7, k, ((i * 37) % 100) / 100),
          dur: 46 + ((i * 11) % 9) * 6,
          rev: i % 2 === 1,
          strong: i % 4 === 0,
        };
      }),
    [],
  );

  /* Pointer values ease toward the mouse every frame (a small lerp loop), so the glow and the lit lines
     glide instead of jumping between raw positions. The loop sleeps once everything has settled. */
  const cur = useRef({ mx: 0, my: 0, px: 0, py: 0, on: 0 });
  const tgt = useRef({ mx: 0, my: 0, px: 0, py: 0, on: 0 });
  const tick = () => {
    const el = root.current;
    if (!el) return;
    const c = cur.current, t = tgt.current;
    // the glow position follows quickly but softly; the fade and the parallax drift ease slower
    const kPos = 0.14, kSlow = 0.07;
    c.mx += (t.mx - c.mx) * kPos;
    c.my += (t.my - c.my) * kPos;
    c.px += (t.px - c.px) * kSlow;
    c.py += (t.py - c.py) * kSlow;
    c.on += (t.on - c.on) * kSlow;
    el.style.setProperty("--mx", `${c.mx.toFixed(1)}px`);
    el.style.setProperty("--my", `${c.my.toFixed(1)}px`);
    el.style.setProperty("--px", c.px.toFixed(4));
    el.style.setProperty("--py", c.py.toFixed(4));
    el.style.setProperty("--on", c.on.toFixed(4));
    const settled = Math.abs(t.mx - c.mx) < 0.3 && Math.abs(t.my - c.my) < 0.3 && Math.abs(t.px - c.px) < 0.001 && Math.abs(t.py - c.py) < 0.001 && Math.abs(t.on - c.on) < 0.002;
    raf.current = settled ? 0 : requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf.current) raf.current = requestAnimationFrame(tick); };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const t = tgt.current;
    if (t.on === 0) { cur.current.mx = e.clientX - r.left; cur.current.my = e.clientY - r.top; } // first entry: start under the cursor
    t.mx = e.clientX - r.left;
    t.my = e.clientY - r.top;
    t.px = (t.mx / r.width - 0.5) * 2;
    t.py = (t.my / r.height - 0.5) * 2;
    t.on = 1;
    wake();
  };
  const leave = () => {
    const t = tgt.current;
    t.on = 0; t.px = 0; t.py = 0;
    wake();
  };

  const waves = (strongPass: boolean) =>
    lines.map((l, i) => (
      <path
        key={i}
        d={l.d}
        fill="none"
        stroke="var(--bronze)"
        strokeWidth={strongPass ? 1.3 : 1}
        vectorEffect="non-scaling-stroke"
        opacity={strongPass ? 0.8 : l.strong ? 0.42 : 0.2}
        className="ins-wave"
        style={{ animationDuration: `${l.dur}s`, animationDirection: l.rev ? "reverse" : "normal" }}
      />
    ));

  return (
    <motion.div
      ref={root}
      aria-hidden
      data-seen={seen || undefined}
      onViewportEnter={() => setSeen(true)}
      onPointerMove={move}
      onPointerLeave={leave}
      viewport={{ once: true, amount: 0.25 }}
      className="ins-art relative mt-12 hidden aspect-[11/10] w-full overflow-hidden lg:block"
    >
      <div className="ins-glow pointer-events-none absolute inset-0" />
      <div className="ins-lines pointer-events-none absolute -inset-4">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          {waves(false)}
        </svg>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="ins-lines-lit absolute inset-0 h-full w-full">
          {waves(true)}
        </svg>
      </div>

      <div className="ins-words relative flex h-full flex-col justify-center px-1">
        <p className="ins-eyebrow mb-7 flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-bronze">
          <span className="rule-bronze" />
          Making room
        </p>
        {ROWS.map(([word, tail], i) => (
          <div key={word} className="ins-row flex items-baseline justify-between gap-6 border-b pb-4 pt-3" style={{ ["--i" as string]: i }}>
            <span className="ins-word font-serif uppercase leading-[0.95]">{word}</span>
            <span className="ins-tail shrink-0 text-right text-[0.7rem] uppercase tracking-[0.28em]">{tail}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
