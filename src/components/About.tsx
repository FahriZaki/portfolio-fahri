import SectionLabel from "./SectionLabel";
import ScrollReveal from "./ScrollReveal";
import { profile, education, certificates } from "@/lib/data";
import { GraduationCap, BadgeCheck } from "lucide-react";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
      <SectionLabel index="01" title="Tentang Saya" id="about" />

      <div className="grid md:grid-cols-[1.3fr_1fr] gap-12">
        <ScrollReveal>
          <p className="text-text-secondary leading-relaxed text-base sm:text-lg">
            {profile.summary}
          </p>
          <p className="mt-6 text-text-secondary leading-relaxed">
            Berpengalaman membangun aplikasi mobile dan web dari perancangan
            UI/UX, frontend, backend, hingga deployment sistem — dengan fokus
            khusus pada aplikasi monitoring, dashboard performa, dan live
            tracker untuk kebutuhan operasional perusahaan.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="rounded-2xl border border-line bg-surface/60 p-6">
            <div className="flex items-start gap-3">
              <GraduationCap size={20} className="text-accent mt-0.5 shrink-0" />
              <div>
                <p className="font-display font-semibold text-text-primary">
                  {education.school}
                </p>
                <p className="text-sm text-text-muted font-mono mt-0.5">
                  {education.period}
                </p>
                <p className="text-sm text-text-secondary mt-2">
                  {education.degree}
                </p>
                <p className="text-sm text-text-secondary mt-2">
                  {education.note}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-line-soft">
              <div className="flex items-center gap-2 mb-3">
                <BadgeCheck size={18} className="text-accent" />
                <p className="font-display font-semibold text-sm text-text-primary">
                  Sertifikat
                </p>
              </div>
              <ul className="space-y-2">
                {certificates.map((c) => (
                  <li
                    key={c}
                    className="text-sm text-text-secondary flex gap-2 before:content-['—'] before:text-accent before:shrink-0"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
