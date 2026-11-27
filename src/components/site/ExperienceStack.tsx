import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { roles, earlier, type Role } from "@/lib/profile-data";

export const experienceRoles = [...roles, ...earlier];

/** Select original, unedited achievements; the printable profile retains every point. */
export function keyContributions(role: Role) {
  const selections: Record<string, number[]> = {
    "C.H. Robinson": [0, 1, 2, 5],
    "Jacobson Global Logistics (JGL)": [0, 2, 3, 4],
    "Seagull Global Logistics": [0, 1, 2, 3],
    "Agility Logistics": [0, 1, 2, 4],
  };
  const indices = selections[role.org];
  return indices
    ? role.points.filter((_, index) => indices.includes(index))
    : role.points.slice(0, 4);
}

export function containerCode(role: Role) {
  const company = role.org.replace(/[^a-z0-9]/gi, "").slice(0, 4).toUpperCase();
  const years = role.period.match(/\b\d{4}\b|Present/g) ?? [];
  return `${company} ${years.join("–")}`.trim();
}

export function ExperienceStack() {
  const ref = useRef<HTMLOListElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const cancel = () => clearTimeout(timer.current);
  const schedule = (index: number, opening: boolean) => {
    cancel();
    timer.current = setTimeout(() => {
      setOpen((current) => opening ? index : current === index ? null : current);
    }, 150);
  };
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { threshold: 0.05 });
    observer.observe(element);
    return () => { observer.disconnect(); clearTimeout(timer.current); };
  }, []);

  return (
    <ol ref={ref} className="container-yard" data-seen={seen || undefined}>
      {experienceRoles.map((role, index) => {
        const expanded = open === index;
        const panelId = `container-interior-${index}`;
        return (
          <li key={`${role.org}-${role.period}`} className="yard-slot"
            style={{ "--drop-delay": `${(experienceRoles.length - index - 1) * 90}ms` } as CSSProperties}>
            {index === 0 && <p className="eyebrow mb-6 text-mist">Executive Leadership</p>}
            {index === roles.length && <p className="eyebrow mb-6 mt-6 text-mist">Earlier Career</p>}
            <article className={`shipping-container container-tone-${index % 5}`} data-open={expanded}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse" && window.matchMedia("(hover: hover)").matches) schedule(index, true);
              }}
              onPointerLeave={(event) => { if (event.pointerType === "mouse") schedule(index, false); }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                  cancel(); setOpen((current) => current === index ? null : current);
                }
              }}>
              <Button variant="ghost" className="container-face" aria-expanded={expanded} aria-controls={panelId}
                onClick={() => { cancel(); setOpen((current) => current === index ? null : index); }}>
                <span className="container-copy">
                  <span className="container-topline">
                    <span className="container-code">{containerCode(role)}</span>
                    {index === 0 && <span className="container-tag">CURRENT</span>}
                    {index === experienceRoles.length - 1 && <span className="container-tag">ORIGIN</span>}
                  </span>
                  <span className="container-company">{role.org}</span>
                  <span className="container-title">{role.title}</span>
                  <span className="container-details">
                    {role.location && <span>{role.location}</span>}
                    <span>{role.period}</span>
                  </span>
                </span>
                <span className="container-doors" aria-hidden="true">
                  <span className="container-door container-door-left"><i /><i /></span>
                  <span className="container-door container-door-right"><i /><i /></span>
                </span>
                <ChevronDown aria-hidden="true" className="container-chevron" />
                <span className="corner-fitting corner-tl" aria-hidden="true" />
                <span className="corner-fitting corner-tr" aria-hidden="true" />
                <span className="corner-fitting corner-bl" aria-hidden="true" />
                <span className="corner-fitting corner-br" aria-hidden="true" />
              </Button>
              <div id={panelId} className="container-expansion" inert={!expanded} aria-hidden={!expanded}>
                <div className="container-clip">
                  <div className="container-interior">
                    {role.context && <p className="mb-5 text-sm leading-relaxed">{role.context}</p>}
                    <ul className="space-y-3">
                      {keyContributions(role).map((point) => <li key={point} className="container-point">{point}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ol>
  );
}