import { ExperienceStack } from "@/components/site/ExperienceStack";
import { ProjectArt } from "@/components/site/ProjectArt";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Download, Linkedin, Mail, MapPin, Menu, Phone, Plus, X } from "lucide-react";
import hero from "@/assets/hero-skyline.jpg";
import pressClip from "@/assets/press-gulf-news.webp";
import shipModel from "@/assets/contact-ship-model.webp";
import { useCountUp, useHoverSelect, useReveal } from "@/components/site/hooks";
import { Skyline, type SkyClip } from "@/components/site/Skyline";
import { HeroBackdrop } from "@/components/site/HeroBackdrop";
import { HkMark } from "@/components/site/HkMark";
import { InsightsArt } from "@/components/site/InsightsArt";
import { PhotoGallery } from "@/components/site/PhotoGallery";
import { ReachExperience } from "@/components/site/ReachExperience";
import eduCumbria from "@/assets/edu-cumbria.jpg.asset.json";
import eduXlri from "@/assets/edu-xlri.jpg.asset.json";
import eduCalicut from "@/assets/edu-calicut.jpg.asset.json";
import { Cursor, Intro, Magnetic, ScrollProgress, SmoothScroll, useActiveSection } from "@/components/site/motion";
import { portraitSrc } from "@/lib/portrait";
import { projectProgress, projectTravel } from "@/lib/project-scroll";
import {
  capabilities, certifications, contact, education, projects, stats, voice,
} from "@/lib/profile-data";

const TITLE = "Harish Kumar | Global Logistics & Supply Chain Executive";
// Final public address. Social crawlers need absolute https URLs for the preview image.
const SITE = "https://harishkumarexec.in";
const DESC =
  "Harish Kumar is a logistics and supply chain executive with three decades of experience in global freight forwarding, 3PL, regional P&L management and business expansion across the Middle East and Africa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { property: "og:url", content: SITE },
      { property: "og:image", content: `${SITE}/og-portrait.jpg` },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Harish Kumar, Global Logistics & Supply Chain Executive, Dubai" },
      { name: "twitter:image", content: `${SITE}/og-portrait.jpg` },
      { name: "twitter:image:alt", content: "Harish Kumar, Global Logistics & Supply Chain Executive, Dubai" },
    ],
    links: [{ rel: "canonical", href: SITE }],
  }),
  component: Index,
});

const NAV = [
  ["Home", "home"], ["About", "about"], ["Leadership", "leadership"], ["Experience", "experience"],
  ["Projects", "projects"], ["Insights", "insights"], ["Contact", "contact"],
] as const;
const IDS = NAV.map(([, id]) => id);

const btnSolid = "inline-flex items-center gap-3 bg-bronze px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-navy transition-colors duration-500 hover:bg-ivory";
const btnLine = "inline-flex items-center gap-3 border border-ivory/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-bronze hover:text-bronze";

function Index() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="grain overflow-x-clip">
      <Intro />
      <SmoothScroll />
      <ScrollProgress />
      <Cursor />
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:bg-bronze focus:px-4 focus:py-2 focus:text-navy">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <Snapshot />
        <About />
        <PhotoGallery />
        <Capabilities />
        <Experience />
        <Projects />
        <Reach />
        <Credentials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(IDS);
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-700 ${solid || open ? "bg-navy/90 backdrop-blur-md border-b border-ivory/10 py-3" : "py-6"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 text-ivory">
        <a href="#home" aria-label="Harish Kumar, home" className="brand-mark inline-flex items-center gap-3 text-sm"><HkMark className="h-[1.45em] w-auto shrink-0 text-bronze" /><span>HARISH KUMAR</span></a>
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {NAV.map(([l, id]) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`relative py-1 text-[0.8rem] tracking-wide transition-colors duration-500 hover:text-bronze ${active === id ? "text-ivory" : "text-ivory/65"}`}>
              {l}
              <span className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-bronze transition-transform duration-500 ${active === id ? "scale-x-100" : "scale-x-0"}`} />
            </a>
          ))}
          <Link to="/profile" className="border border-bronze/60 px-4 py-2 text-[0.75rem] tracking-[0.15em] uppercase text-ivory transition-colors hover:bg-bronze hover:text-navy">Download Profile</Link>
        </nav>
        <button className="lg:hidden p-2" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden px-6 pt-4 pb-6 flex flex-col gap-1 text-ivory" aria-label="Mobile">
          {NAV.map(([l, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={`py-3 border-b border-ivory/10 font-serif text-xl ${active === id ? "text-bronze" : ""}`}>{l}</a>
          ))}
          <Link to="/profile" className="mt-4 border border-bronze px-4 py-3 text-center text-xs tracking-[0.2em] uppercase">Download Profile</Link>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] on-dark flex items-center overflow-hidden">
      <HeroBackdrop />
      <div className="relative mx-auto grid w-full max-w-7xl gap-14 px-6 pt-32 pb-24 lg:grid-cols-[1.4fr_1fr] lg:px-10 items-center">
        <div>
          <p className="eyebrow hero-eyebrow hero-in" style={{ animationDelay: "1.5s" }}>Director, Global Forwarding &nbsp;|&nbsp; UAE</p>
          <h1 className="hero-headline mt-8 text-[1.95rem] text-ivory sm:text-5xl lg:text-[2.6rem] xl:text-[3.25rem] 2xl:text-[3.5rem]">
            <span className="line-mask"><span style={{ animationDelay: "1.6s" }}>Building Businesses.</span></span>
            <span className="line-mask"><span className="text-bronze" style={{ animationDelay: "1.75s" }}>Leading Transformation.</span></span>
            <span className="line-mask"><span style={{ animationDelay: "1.9s" }}>Connecting Markets.</span></span>
          </h1>
          <p className="hero-intro hero-in mt-8 max-w-xl text-base text-ivory/80 sm:text-lg" style={{ animationDelay: "2.1s" }}>
            Harish Kumar is a logistics and supply chain executive with three decades of leadership experience across the Middle East and Africa, specialising in freight forwarding, 3PL, regional expansion and business transformation.
          </p>
          <div className="hero-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "2.25s" }}>
            <Magnetic><a href="#experience" className={`group ${btnSolid} hero-btn`}>Explore My Journey <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" /></a></Magnetic>
            <Magnetic><Link to="/profile" className={`${btnLine} hero-btn`}>Download Executive Profile <Download size={14} /></Link></Magnetic>
          </div>
        </div>
        <Portrait />
      </div>
      <a href="#snapshot" aria-label="Scroll to next section" className="no-print absolute bottom-6 right-8 hidden p-2 lg:block [@media(max-height:780px)]:hidden">
        <span className="scroll-cue relative block h-12 w-px overflow-hidden bg-ivory/20" />
      </a>
    </section>
  );
}

/* Portrait frame — swap in a real photograph via src/lib/portrait.ts. */
function Portrait() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
  /* Gentle mouse-follow tilt: mouse only, and never with reduced motion. */
  const rx = useSpring(0, { stiffness: 120, damping: 18 });
  const ry = useSpring(0, { stiffness: 120, damping: 18 });
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const flat = () => { rx.set(0); ry.set(0); };
  return (
    <figure ref={ref} onPointerMove={tilt} onPointerLeave={flat} className="hero-in relative mx-auto w-full max-w-[19rem] sm:max-w-sm" style={{ animationDelay: "2s" }}>
      <motion.div style={{ y, rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="group relative">
        <div className="absolute inset-0 border border-bronze/40 translate-x-4 translate-y-4 transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2" aria-hidden />
        <div className="relative aspect-[4/5] overflow-hidden bg-charcoal/90 border border-ivory/10 flex flex-col items-center justify-center">
          {portraitSrc ? (
            <>
              <img src={portraitSrc} alt="Portrait of Harish Kumar" width={784} height={1024} loading="eager" decoding="async"
                style={{ objectPosition: "center top" }}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]" />
              <span className="portrait-seat pointer-events-none absolute inset-0" aria-hidden />
            </>
          ) : (
            <>
              <span className="font-serif text-8xl text-bronze/90 transition-colors duration-700 group-hover:text-bronze">HK</span>
              <span className="rule-bronze mt-6" />
              <span className="mt-6 text-[0.65rem] tracking-[0.3em] uppercase text-mist">Dubai · UAE</span>
            </>
          )}
        </div>
      </motion.div>
      <figcaption className="mt-8 text-sm text-ivory/70">
        <span className="font-serif text-lg text-ivory">Harish Kumar</span><br />
        Director, Global Forwarding – UAE, C.H. Robinson
      </figcaption>
    </figure>
  );
}

function Stat({ s, start }: { s: (typeof stats)[number]; start: boolean }) {
  const n = useCountUp(s.value, start, 2200);
  return (
    <div className="reveal flex flex-col border-t border-ivory/15 py-8 sm:px-8 sm:py-6 sm:[&:nth-child(odd)]:pl-0 sm:[&:nth-child(even)]:border-l lg:border-t-0 lg:border-l lg:py-2 lg:first:border-l-0 lg:[&:nth-child(odd)]:pl-8 lg:first:!pl-0">
      <p className="flex h-[3.5rem] items-baseline whitespace-nowrap font-serif text-[3.25rem] leading-none text-ivory tabular-nums lg:h-[4.25rem] lg:text-[3.9rem] xl:text-[4.4rem]">
        {/^[A-Z]/.test(s.prefix) ? <span className="mr-[0.22em] font-sans text-[0.34em] font-semibold tracking-[0.14em] text-bronze">{s.prefix.trim()}</span>
          : s.prefix && <span className="text-bronze">{s.prefix}</span>}
        <span>{n}</span>
        {s.suffix && <span className="text-bronze">{s.suffix}</span>}
      </p>
      <p className={`mt-5 h-4 ${s.unit ? "" : "hidden sm:block"} text-xs tracking-[0.3em] uppercase text-mist`}>{s.unit || "\u00a0"}</p>
      <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-ivory/70">{s.label}</p>
    </div>
  );
}

function Snapshot() {
  const ref = useRef<HTMLElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e?.isIntersecting && setStart(true), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="snapshot" ref={ref} className="bg-charcoal text-ivory py-20 lg:py-24 border-t border-bronze/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow reveal">Executive Snapshot</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-y-0">
          {stats.map((s) => <Stat key={s.label} s={s} start={start} />)}
        </div>
      </div>
    </section>
  );
}

function SectionHead({ eyebrow, title, light }: { eyebrow: string; title: React.ReactNode; light?: boolean }) {
  return (
    <div className="reveal relative max-w-3xl">
      <span aria-hidden className="seam-line" />
      <p className="eyebrow relative flex items-center gap-4"><span className="rule-bronze" />{eyebrow}</p>
      <h2 className={`relative mt-6 text-4xl leading-[1.08] sm:text-5xl lg:text-[3.5rem] ${light ? "text-ivory" : "text-navy"}`}>{title}</h2>
    </div>
  );
}

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  return (
    <section id="about" className="section-seam bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <div className="reveal">
          <div className="lg:sticky lg:top-28">
            <div ref={ref} className="aspect-[4/5] max-h-[32rem] w-full overflow-hidden bg-navy">
              <motion.img style={{ y, scale: 1.18 }} src={hero} alt="Dubai skyline at dusk" loading="lazy" decoding="async" width={1920} height={1088} className="h-full w-full object-cover object-[65%_center] opacity-85" />
            </div>
          </div>
        </div>
        <div>
          <SectionHead eyebrow="About — The Executive" title={<>Leadership Built on Experience. <span className="italic text-bronze">Driven by Impact.</span></>} />
          <figure className="reveal mt-12 border-l-2 border-bronze pl-6 sm:pl-8">
            <blockquote className="font-serif text-[1.85rem] leading-[1.22] text-navy sm:text-[2.35rem] lg:text-[2.6rem]">
              “Every setback was <span className="italic text-bronze">a lesson</span> I carried into the next role.”
            </blockquote>
          </figure>
          <div className="mt-12 space-y-6 text-pretty text-[1.05rem] leading-[1.85] text-charcoal/90">
            <p className="reveal text-[1.15rem] text-navy">My career started with no roadmap and no network, just a willingness to learn that never stopped.</p>
            <p className="reveal">Across three decades in Dubai&apos;s logistics sector, I have made a career of building from zero, and each build has taught me something different about leadership.</p>
            <p className="reveal">At <strong className="font-semibold text-navy">Agility</strong>, I established the Dubai ocean freight and CFS unit from the ground up, and learned that credibility comes from understanding the work as deeply as the people doing it. At <strong className="font-semibold text-navy">XPO</strong>, I built a Middle East &amp; Africa presence that became part of the company, and learned that true leadership is creating something that thrives without you. At <strong className="font-semibold text-navy">Seagull Global Logistics</strong>, I established the regional footprint across Dubai and South, East and West Africa, and learned that leading across cultures begins with listening before directing.</p>
            <p className="reveal">Today, as Director of Global Forwarding for the UAE at <strong className="font-semibold text-navy">C.H. Robinson</strong>, I put those lessons to work every day: leading the management team, developing talent and opening new markets across the Middle East and Africa. My earlier consulting work, guiding e‑commerce startups through formation and advising investors entering the region&apos;s logistics market, reinforced the stage I know best: starting from nothing.</p>
            <p className="reveal border-t border-border pt-6 font-serif text-[1.3rem] leading-[1.5] text-navy">My conviction is simple: leadership is the discipline of making room. Room for a team to grow, for a market to open, and for an idea to become a business.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const [hot, setHot] = useState<number | null>(null);
  const [clip, setClip] = useState<SkyClip>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const tiles = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const measure = () => {
      const s = sectionRef.current, t = hot === null ? null : tiles.current[hot];
      if (!s || !t) return setClip(null);
      const a = s.getBoundingClientRect(), b = t.getBoundingClientRect();
      setClip({ top: b.top - a.top, left: b.left - a.left, width: b.width, height: b.height });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [hot]);
  return (
    // `isolate` scopes the layering: tile navy surface (auto) < skyline (z-1) < text (z-2).
    <section id="leadership" ref={sectionRef} className="relative isolate overflow-hidden bg-paper py-20 lg:py-28">
      <Skyline clip={clip} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative z-[2]"><SectionHead eyebrow="Core Leadership Capabilities" title="Where strategy meets execution." /></div>
        <div className="mt-14 grid auto-rows-fr border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.slice(0, 12).map(([t, d], i) => (
            <div key={t} ref={(el) => { tiles.current[i] = el; }} tabIndex={0} style={{ transitionDelay: `${(i % 3) * 90}ms` }}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}
              onPointerLeave={() => setHot((h) => (h === i ? null : h))}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && setHot(i)} onBlur={() => setHot((h) => (h === i ? null : h))}
              className={`reveal group relative overflow-hidden border-b border-border p-7 lg:p-8 ${i % 2 === 0 ? "sm:max-lg:border-r" : ""} ${i % 3 !== 2 ? "lg:border-r" : ""} focus:outline-none focus-visible:outline-2 focus-visible:outline-bronze focus-visible:-outline-offset-2`}>
              {/* Tailwind v4 `hover` only applies on hover-capable pointers; no focus/active background. */}
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-300 ease-out group-hover:scale-y-100" />
              <span aria-hidden className="absolute bottom-0 left-0 z-[2] h-px w-0 bg-bronze transition-[width] duration-500 ease-out group-hover:w-full" />
              <div className="relative z-[2]">
                <ArrowUpRight size={16} aria-hidden className="absolute right-0 top-0 text-bronze opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0" />
                <h3 className="pr-6 text-[1.4rem] leading-snug text-navy transition-colors duration-300 group-hover:text-ivory">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-ivory/75">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-seam-dark on-dark relative overflow-hidden py-20 lg:py-28">
      <div className="relative mx-auto max-w-6xl px-6 lg:px-10">
        <SectionHead light eyebrow="Professional Experience" title={<>A career journey across <span className="italic text-bronze">three decades.</span></>} />
        <ExperienceStack />
      </div>
    </section>
  );
}

function ProjectCard({ t, d, i, onFocus }: { t: string; d: string; i: number; onFocus?: (el: HTMLElement) => void }) {
  const [seen, setSeen] = useState(false);
  return (
    <motion.article
      tabIndex={0}
      data-seen={seen || undefined}
      onViewportEnter={() => setSeen(true)}
      onFocus={(e) => onFocus?.(e.currentTarget)}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      className="proj-card group relative flex w-[82vw] max-w-[24rem] shrink-0 snap-start flex-col overflow-hidden border border-border bg-paper p-6 transition-[transform,background-color,border-color,box-shadow] duration-700 ease-[cubic-bezier(.2,.7,.2,1)] hover:-translate-y-2 hover:border-navy border-t-bronze/60 hover:bg-navy hover:shadow-[0_30px_60px_-30px_color-mix(in_oklab,var(--navy)_60%,transparent)] focus-visible:outline-bronze sm:w-[22rem] lg:w-[26rem] lg:max-w-none"
    >
      <span aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 transition-opacity duration-1000 group-hover:opacity-100" style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--bronze) 22%, transparent), transparent 70%)" }} />
      <ProjectArt index={i} />
      <div className="proj-copy relative pt-5">
        <span aria-hidden className="mb-4 block h-px w-12 bg-bronze transition-all duration-700 group-hover:w-24" />
        <h3 className="font-serif text-[1.85rem] leading-[1.1] text-navy transition-colors duration-500 group-hover:text-ivory lg:text-[2.2rem]">{t}</h3>
        <p className="mt-4 text-[0.98rem] leading-[1.75] text-charcoal/80 transition-colors duration-700 group-hover:text-ivory/80">{d}</p>
      </div>
    </motion.article>
  );
}

const railPad = "px-6 lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]";

/* Desktop: pinned section, vertical scroll drives the cards sideways. Mobile / reduced motion: native swipe row. */
function Projects() {
  const [pin, setPin] = useState(false);
  const [layout, setLayout] = useState({ travel: 0, navHeight: 64, headingHeight: 160 });
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const pinnedProgress = useMotionValue(0);
  const rowProgress = useMotionValue(0);

  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    const nav = document.querySelector("header");
    const measure = () => {
      const rail = track.current;
      const viewport = windowRef.current;
      const panel = stage.current;
      const head = heading.current;
      if (!rail || !viewport || !panel || !head) return;
      const navHeight = Math.ceil(nav?.getBoundingClientRect().height ?? 64);
      const headingHeight = head.offsetHeight;
      const travel = projectTravel(rail.scrollWidth, viewport.clientWidth);
      setLayout((prev) => prev.travel === travel && prev.navHeight === navHeight && prev.headingHeight === headingHeight
        ? prev : { travel, navHeight, headingHeight });
      setPin(m.matches);
    };
    measure();
    const ro = new ResizeObserver(measure);
    for (const el of [track.current, heading.current, windowRef.current, nav]) if (el) ro.observe(el, { box: "border-box" });
    m.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); m.removeEventListener("change", measure); window.removeEventListener("resize", measure); };
  }, []);

  useEffect(() => {
    // Nodes swapped after hydration miss the page-level reveal observer.
    outer.current?.querySelectorAll(".reveal").forEach((n) => n.classList.add("is-visible"));
  }, [pin]);

  useEffect(() => {
    if (!pin) return;
    if (track.current) track.current.scrollLeft = 0;
    const update = () => {
      const section = outer.current;
      if (!section) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      pinnedProgress.set(projectProgress(window.scrollY, sectionTop, layout.navHeight, layout.travel));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [pin, layout, pinnedProgress]);

  const x = useTransform(pinnedProgress, (v) => -v * layout.travel);
  const progress = pin ? pinnedProgress : rowProgress;
  const onRowScroll = () => {
    const r = track.current;
    if (r) rowProgress.set(r.scrollWidth > r.clientWidth ? r.scrollLeft / (r.scrollWidth - r.clientWidth) : 0);
  };

  const bringIntoView = (el: HTMLElement) => {
    if (!pin || !outer.current || !track.current) return;
    const pad = parseFloat(getComputedStyle(track.current).paddingLeft) || 0;
    const shift = Math.min(layout.travel, Math.max(0, el.offsetLeft - pad));
    const top = outer.current.getBoundingClientRect().top + window.scrollY - layout.navHeight + shift;
    window.scrollTo({ top, behavior: "instant" });
  };

  const head = (
    <div ref={heading} className="proj-heading mx-auto w-full max-w-7xl px-6 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead eyebrow="Selected Projects & Business Impact" title={<>Complex Challenges. <span className="italic text-bronze">Meaningful Outcomes.</span></>} />
        <div className="reveal flex w-40 items-center gap-3" aria-hidden>
          <span className="text-[0.65rem] tracking-[0.2em] text-muted-foreground tabular-nums">01</span>
          <span className="relative h-px flex-1 bg-border"><motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-bronze" /></span>
          <span className="text-[0.65rem] tracking-[0.2em] text-muted-foreground tabular-nums">{String(projects.length).padStart(2, "0")}</span>
        </div>
      </div>
    </div>
  );
  const cards = projects.map(([t, d], i) => <ProjectCard key={t} t={t} d={d} i={i} onFocus={bringIntoView} />);

  // One DOM for both modes: CSS (.proj-*) pins on desktop from first paint, so hydration causes no jump.
  return (
    <section id="projects" className="section-seam bg-ivory">
      <div ref={outer} className="proj-outer relative" style={{ "--travel": `${layout.travel}px`, "--nav-height": `${layout.navHeight}px`, "--project-heading-height": `${layout.headingHeight}px` } as React.CSSProperties}>
        <div ref={stage} className="proj-stage py-20">
          {head}
          <div ref={windowRef} className="proj-window">
          <motion.div ref={track} style={pin ? { x } : { x: 0 }} onScroll={onRowScroll} role="region" aria-label="Selected projects"
            className={`proj-track no-scrollbar mt-12 flex scroll-px-6 snap-x snap-mandatory gap-5 overflow-x-auto pb-6 pt-2 ${railPad}`}>
            {cards}
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Reach() {
  return (
    <section className="bg-charcoal text-ivory py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead light eyebrow="Industry Expertise & Regional Reach" title={<>Experience Across Industries. <span className="italic text-bronze">Expertise Across Markets.</span></>} />
        <ReachExperience />
      </div>
    </section>
  );
}

/* Monochrome Wikimedia Commons campus photos, credited per CC BY-SA. */
const CAMPUS: Record<string, { src: string; credit: string }> = {
  "MBA, Leadership & Sustainability": { src: eduCumbria.url, credit: "University of Cumbria campus — Graham Horn, CC BY-SA 2.0, via Wikimedia Commons" },
  "Post-Graduation, Logistics & Supply Chain Management": { src: eduXlri.url, credit: "XLRI campus, Jamshedpur — Shahbaz26, CC BY-SA 4.0, via Wikimedia Commons" },
  "Bachelor of Commerce": { src: eduCalicut.url, credit: "Administrative block, University of Calicut — Tmppn, CC BY-SA 4.0, via Wikimedia Commons" },
};

/* Education and Industry Voice merged into one credentials block. */
function Credentials() {
  const [sel, bind] = useHoverSelect();
  const cur = sel ? CAMPUS[sel] : undefined;
  return (
    <section id="insights" data-dark={cur ? "" : undefined} className="group/edu section-seam relative overflow-hidden bg-paper py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {Object.entries(CAMPUS).map(([k, v]) => (
          <img key={k} src={v.src} alt="" loading="eager" fetchPriority="low" decoding="async"
            className={`absolute inset-0 h-full w-full object-cover grayscale brightness-[0.7] contrast-[0.9] transition-[opacity,transform] duration-[1200ms] ease-out ${sel === k ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"}`} />
        ))}
        <span className={`absolute inset-0 bg-paper transition-opacity duration-700 ${cur ? "opacity-0" : "opacity-100"}`} />
        <span className={`absolute inset-0 bg-navy transition-opacity duration-700 ${cur ? "opacity-[0.86]" : "opacity-0"}`} />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHead light={!!cur} eyebrow="Education, Development & Industry Voice" title={<>Grounded in continuous learning. <span className="italic text-bronze">Contributing to Industry Dialogue.</span></>} />
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <ul>
              {education.map(([d, s, y], i) => (
                <li key={d} className="reveal" style={{ transitionDelay: `${i * 90}ms` }}>
                  <button type="button" aria-pressed={sel === d} {...bind(d)}
                    className="group relative grid w-full grid-cols-[5.5rem_1fr] gap-5 border-b border-border py-6 transition-colors duration-700 group-data-[dark]/edu:border-ivory/15 text-left focus-visible:outline-bronze">
                    <span aria-hidden className={`absolute -bottom-px left-0 h-px bg-bronze transition-all duration-700 ${sel === d ? "w-full" : "w-0"}`} />
                    <span className="pt-1 text-xs tracking-[0.15em] text-bronze">{y}</span>
                    <span>
                      <span className={`block font-serif text-xl sm:text-2xl text-navy transition-[transform,color] duration-500 group-data-[dark]/edu:text-ivory ${sel === d ? "translate-x-2" : ""}`}>{d}</span>
                      <span className="mt-1 block text-sm text-muted-foreground transition-colors duration-700 group-data-[dark]/edu:text-ivory/70">{s}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-3 min-h-[1rem] text-[0.65rem] tracking-[0.05em] text-muted-foreground group-data-[dark]/edu:text-ivory/60" aria-live="polite">{cur ? `Photo: ${cur.credit}` : ""}</p>
            <div className="reveal mt-6">
              <p className="eyebrow">Certifications</p>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/90 transition-colors duration-700 group-data-[dark]/edu:text-ivory/80">{certifications.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
            <InsightsArt />
          </div>
          <div>
            <div className="grid gap-px bg-border transition-colors duration-700 sm:grid-cols-2 group-data-[dark]/edu:bg-ivory/15">
              {voice.map(([t, d], i) => (
                <div key={t} className="reveal group bg-paper p-6 transition-colors duration-500 hover:bg-ivory group-data-[dark]/edu:bg-navy/60" style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="mb-4 block h-0.5 w-8 bg-navy transition-all duration-500 group-hover:w-14 group-hover:bg-bronze" />
                  <h3 className="text-xl text-navy transition-colors duration-700 group-data-[dark]/edu:text-ivory">{t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground transition-colors duration-700 group-data-[dark]/edu:text-ivory/70">{d}</p>
                </div>
              ))}
              <figure className="reveal group bg-paper p-6 transition-colors duration-500 hover:bg-ivory group-data-[dark]/edu:bg-navy/60 sm:col-span-2">
                <span className="mb-4 block h-0.5 w-8 bg-navy transition-all duration-500 group-hover:w-14 group-hover:bg-bronze" />
                <h3 className="text-xl text-navy transition-colors duration-700 group-data-[dark]/edu:text-ivory">In the Press</h3>
                <figcaption className="mt-2 text-sm text-muted-foreground transition-colors duration-700 group-data-[dark]/edu:text-ivory/70">As quoted in Gulf News</figcaption>
                <div className="mx-auto mt-5 w-full overflow-hidden border border-border bg-white sm:w-[85%] transition-colors duration-700 group-data-[dark]/edu:border-ivory/20">
                  <img src={pressClip} alt="Gulf News clipping, headline “Cargo shipments tu…”: “Whatever the corresponding cost increase is, it will definitely get passed on to the customer,” said Harish Kumar, General Manager at Allcargo Logistics. The operator hiked its freight charges by 5-10 cents per kilogram and that could go up to 15-20 cents if high oil prices are to stay. Pull quote: “Unless and until the turmoil subsides, this is not going to change.” Harish Kumar, General Manager at Allcargo Logistics." width={540} height={941} loading="lazy" decoding="async" className="block h-auto w-full transition-[filter] duration-700 group-data-[dark]/edu:brightness-[0.88]" />
                </div>
              </figure>
            </div>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="reveal relative mt-10 inline-flex items-center gap-3 border-b border-bronze pb-1 after:absolute after:inset-x-0 after:-inset-y-3 text-sm font-semibold uppercase tracking-[0.2em] text-navy hover:text-bronze group-data-[dark]/edu:text-ivory">
              Read on LinkedIn <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const items = [
    [MapPin, "Location", contact.location, undefined],
    [Mail, "Email", contact.email, `mailto:${contact.email}`],
    [Phone, "Phone", contact.phone, contact.phoneHref],
    [Linkedin, "LinkedIn", "linkedin.com/in/hary007", contact.linkedin],
  ] as const;
  return (
    <section id="contact" className="section-seam-dark on-dark relative isolate overflow-hidden py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full lg:w-[62%]" style={{ WebkitMaskImage: "linear-gradient(to right, #000 25%, transparent 92%)", maskImage: "linear-gradient(to right, #000 25%, transparent 92%)" }}>
        <img src={shipModel} alt="" width={1000} height={1436} loading="lazy" decoding="async" className="h-full w-full object-cover object-[28%_16%] opacity-[0.11] grayscale lg:object-[center_22%] lg:opacity-[0.17]" />
        <span className="absolute inset-0 bg-navy/45" />
      </div>
      <div aria-hidden className="marquee mb-14 whitespace-nowrap font-serif text-[5rem] leading-none text-ivory/[0.05] sm:text-[8rem]">
        <span>Let's Connect. · Let's Connect. · Let's Connect. · Let's Connect. · </span>
        <span>Let's Connect. · Let's Connect. · Let's Connect. · Let's Connect. · </span>
      </div>
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.2fr_1fr] lg:px-10">
        <div>
          <p className="eyebrow reveal flex items-center gap-4"><span className="rule-bronze" />Contact</p>
          <h2 className="reveal group mt-6 text-6xl sm:text-7xl lg:text-[7.5rem] leading-[0.95]">
            Let's <span className="relative inline-block italic text-bronze">Connect.<span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-bronze transition-transform duration-700 group-hover:scale-x-100" /></span>
          </h2>
          <p className="reveal mt-8 max-w-lg leading-relaxed text-ivory/75">
            Open to meaningful conversations, professional connections and discussions around logistics, supply chain transformation, regional business development and industry opportunities.
          </p>
          <div className="reveal mt-10 flex flex-wrap gap-4">
            <Magnetic><a href={`mailto:${contact.email}`} className={btnSolid}><Mail size={14} /> Send an Email</a></Magnetic>
            <Magnetic><a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className={btnLine}><Linkedin size={14} /> Connect on LinkedIn</a></Magnetic>
            <Magnetic><Link to="/profile" className={btnLine}><Download size={14} /> Executive Profile</Link></Magnetic>
          </div>
        </div>
        <ul className="reveal self-end">
          {items.map(([Icon, l, v, href]) => (
            <li key={l} className="flex items-start gap-5 border-b border-ivory/10 py-5">
              <Icon size={18} className="mt-1 text-bronze" />
              <div className="min-w-0">
                <p className="text-[0.65rem] tracking-[0.25em] uppercase text-mist">{l}</p>
                {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="-mt-1.5 -mb-2.5 block min-h-11 break-words py-2.5 text-ivory hover:text-bronze">{v}</a> : <p className="mt-1 text-ivory">{v}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-ivory/70 py-10 text-sm">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between lg:px-10">
        <div>
          <p className="font-serif text-xl text-ivory">Harish Kumar</p>
          <p className="mt-1">Director, Global Forwarding – UAE</p>
          <p>Dubai, United Arab Emirates</p>
        </div>
      </div>
    </footer>
  );
}
