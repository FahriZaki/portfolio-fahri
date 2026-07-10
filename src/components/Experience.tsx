import SectionLabel from "./SectionLabel";
import ScrollReveal from "./ScrollReveal";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
      <SectionLabel index="02" title="Pengalaman Bekerja" id="experience" />

      <div className="relative pl-8 sm:pl-10">
        <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-line" />

        <div className="space-y-14">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.company} delay={i * 0.05}>
              <div className="relative">
                <span
                  className={`absolute -left-8 sm:-left-10 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                    exp.status === "active"
                      ? "border-accent bg-accent/30"
                      : "border-line bg-bg"
                  }`}
                >
                  {exp.status === "active" && (
                    <span className="pulse-dot absolute inset-0 rounded-full bg-accent" />
                  )}
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-text-primary">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {exp.period}
                  </span>
                </div>
                <p className="text-text-muted text-sm mt-1">{exp.company}</p>

                <ul className="mt-4 space-y-2.5">
                  {exp.points.map((p) => (
                    <li
                      key={p}
                      className="text-sm text-text-secondary leading-relaxed flex gap-3"
                    >
                      <span className="text-accent font-mono text-xs mt-1 shrink-0">
                        ›
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
