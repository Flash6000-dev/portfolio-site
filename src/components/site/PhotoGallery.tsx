import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { photos } from "@/lib/profile-data";

const frame = "relative block w-full overflow-hidden rounded-[2px] bg-navy/[0.06]";
const itemBase =
  "reveal w-[78%] max-w-[20rem] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink-0";

/** Photo interlude: warm-toned grid on desktop/tablet, swipeable strip on phones, lightbox on click. */
export function PhotoGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchX = useRef(0);

  const show = useCallback((i: number) => setOpen((i + photos.length) % photos.length), []);
  const close = useCallback(() => {
    setOpen(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  const isOpen = open !== null;

  /* Freeze the page behind the lightbox without shifting the layout. */
  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const prev = { overflow: html.style.overflow, pad: html.style.paddingRight };
    const gap = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gap > 0) html.style.paddingRight = `${gap}px`;
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.pad;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) dialogRef.current?.focus();
  }, [isOpen]);

  /* Escape closes, arrows move, Tab stays inside the dialog. */
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); show(open + 1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(open - 1); return; }
      if (e.key !== "Tab") return;
      const d = dialogRef.current;
      if (!d) return;
      const f = Array.from(d.querySelectorAll<HTMLElement>("button"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (!first || !last) return;
      const at = document.activeElement;
      if (e.shiftKey && (at === first || at === d)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && at === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, show, close]);

  const cur = open === null ? null : photos[open];

  return (
    <section id="moments" className="section-seam bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="reveal max-w-3xl">
          <span aria-hidden className="rule-bronze block" />
          <h2 className="mt-6 text-4xl leading-[1.08] text-navy sm:text-5xl lg:text-[3.5rem]">
            Three Decades on the Ground
          </h2>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            Moments from a career built across Dubai, Africa and beyond.
          </p>
        </div>

        <ul className="no-scrollbar -mx-6 mt-12 flex snap-x snap-mandatory scroll-px-6 items-start gap-4 overflow-x-auto px-6 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-12 lg:gap-7">
          {photos.map((p, i) => (
            <li key={p.src} className={`${itemBase} ${"lg:col-span-3"}`}
              style={{ transitionDelay: `${(i % 4) * 90}ms` }}>
              <figure className="group">
                <button
                  type="button"
                  onClick={(e) => { triggerRef.current = e.currentTarget; setOpen(i); }}
                  aria-label={`Open photo: ${p.company}`}
                  className={`${frame} aspect-square ${p.ratio === "portrait" ? "sm:aspect-[3/4]" : "sm:aspect-[4/3]"} transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:-translate-y-1`}
                >
                  <span className="photo-kb block h-full w-full">
                    <img
                      src={p.src}
                      alt={p.alt}
                      width={p.w}
                      height={p.h}
                      loading="lazy"
                      decoding="async"
                      style={p.pos ? { objectPosition: p.pos } : undefined}
                      className={`photo-warm h-full w-full object-cover ${p.pos || p.ratio !== "portrait" ? "" : "object-[center_28%] sm:object-center"} transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.045]`}
                    />
                  </span>
                  <span aria-hidden className="photo-tint pointer-events-none absolute inset-0" />
                  <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-bronze transition-transform duration-500 ease-out group-hover:scale-x-100" />
                </button>
                <figcaption className="mt-3 text-[0.7rem] uppercase tracking-[0.22em] text-muted-foreground transition-[transform,color] duration-500 group-hover:translate-x-1 group-hover:text-navy">
                  {p.company}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {cur && (
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={`${cur.company} photo`}
            className="no-print fixed inset-0 z-[90] flex items-center justify-center bg-navy px-4 py-16 outline-none"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onTouchStart={(e) => { const t = e.touches[0]; if (t) touchX.current = t.clientX; }}
            onTouchEnd={(e) => {
              const t = e.changedTouches[0];
              if (!t) return;
              const dx = t.clientX - touchX.current;
              if (Math.abs(dx) > 45 && open !== null) show(open + (dx < 0 ? 1 : -1));
            }}
          >
            <div aria-hidden className="absolute inset-0" onClick={close} />

            <motion.figure
              key={cur.src}
              initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative flex flex-col items-center gap-4"
            >
              <div className="relative">
                <img
                  src={cur.src}
                  alt={cur.alt}
                  loading="eager"
                  decoding="async"
                  className="photo-warm max-h-[62vh] w-auto max-w-full rounded-[2px] object-contain sm:max-h-[68vh]"
                />
                <span aria-hidden className="photo-tint pointer-events-none absolute inset-0 rounded-[2px]" />
              </div>
              <figcaption className="flex items-center gap-3 text-[0.72rem] uppercase tracking-[0.22em] text-mist">
                {cur.company}
                <span className="text-mist/60">· {(open ?? 0) + 1} / {photos.length}</span>
              </figcaption>
              <div className="flex items-center gap-5 sm:hidden">
                <button type="button" onClick={() => show(open! - 1)} aria-label="Previous photo"
                  className="grid h-11 w-11 place-items-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-bronze hover:text-bronze">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => show(open! + 1)} aria-label="Next photo"
                  className="grid h-11 w-11 place-items-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-bronze hover:text-bronze">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </motion.figure>

            <button type="button" onClick={close} aria-label="Close photo"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-bronze hover:text-bronze">
              <X className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => show(open! - 1)} aria-label="Previous photo"
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-bronze hover:text-bronze sm:grid sm:left-6">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => show(open! + 1)} aria-label="Next photo"
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 place-items-center border border-ivory/25 text-ivory transition-colors duration-300 hover:border-bronze hover:text-bronze sm:grid sm:right-6">
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
