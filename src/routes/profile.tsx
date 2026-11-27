import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Printer } from "lucide-react";
import { capabilities, certifications, contact, earlier, education, roles } from "@/lib/profile-data";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Executive Profile — Harish Kumar" },
      { name: "description", content: "Printable executive profile of Harish Kumar, Director, Global Forwarding – UAE." },
      { property: "og:title", content: "Executive Profile — Harish Kumar" },
      { property: "og:description", content: "Printable executive profile of Harish Kumar, logistics and supply chain executive." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Profile,
});

function Profile() {
  return (
    <div className="bg-paper min-h-screen">
      <div className="no-print sticky top-0 z-10 flex items-center justify-between bg-navy px-6 py-4 text-ivory">
        <Link to="/" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-bronze"><ArrowLeft size={14} /> Back</Link>
        <button onClick={() => window.print()} className="inline-flex items-center gap-2 bg-bronze px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-navy hover:bg-ivory">
          <Printer size={14} /> Save as PDF
        </button>
      </div>
      <article className="mx-auto max-w-3xl px-8 py-14 text-charcoal">
        <header className="border-b-2 border-navy pb-6">
          <h1 className="text-5xl text-navy">Harish Kumar</h1>
          <p className="eyebrow mt-3">Director, Global Forwarding – UAE · C.H. Robinson</p>
          <p className="mt-4 text-sm">{contact.location} · {contact.email} · {contact.phone} · linkedin.com/in/hary007</p>
        </header>
        <p className="mt-6 text-sm leading-relaxed">
          Logistics and supply chain executive with three decades of leadership experience across the Middle East and Africa, specialising in freight forwarding, 3PL, regional expansion and business transformation.
        </p>
        <h2 className="mt-10 text-2xl text-navy">Core Capabilities</h2>
        <p className="mt-3 text-sm leading-relaxed">{capabilities.map(([t]) => t).join(" · ")}</p>
        <h2 className="mt-10 text-2xl text-navy">Experience</h2>
        {[...roles, ...earlier].map((r) => (
          <section key={r.org} className="mt-6 break-inside-avoid">
            <div className="flex flex-wrap justify-between gap-2">
              <h3 className="text-lg text-navy">{r.title} — {r.org}</h3>
              <span className="text-xs text-muted-foreground">{r.period}</span>
            </div>
            {r.context && <p className="text-xs italic text-muted-foreground">{r.context}</p>}
            <ul className="mt-2 list-disc pl-5 text-sm space-y-1">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
        ))}
        <h2 className="mt-10 text-2xl text-navy">Education</h2>
        <ul className="mt-3 text-sm space-y-1">{education.map(([d, s, y]) => <li key={d}><strong>{d}</strong>, {s} ({y})</li>)}</ul>
        <h2 className="mt-8 text-2xl text-navy">Certifications & Membership</h2>
        <ul className="mt-3 text-sm space-y-1">
          {certifications.map((c) => <li key={c}>{c}</li>)}
          <li>Chartered Member, The Institute of Logistics and Transport</li>
        </ul>
      </article>
    </div>
  );
}
