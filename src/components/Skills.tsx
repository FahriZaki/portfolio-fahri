"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import ScrollReveal from "./ScrollReveal";
import { skillGroups, softSkills } from "@/lib/data";

export default function Skills() {
  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
      <SectionLabel index="04" title="Keahlian" id="skills" />

      <div className="grid lg:grid-cols-3 gap-8">
        {skillGroups.map((group, gi) => (
          <ScrollReveal key={group.label} delay={gi * 0.1}>
            <div className="rounded-2xl border border-line bg-surface/50 p-6 h-full">
              <p className="font-mono text-xs text-accent uppercase tracking-wide mb-6">
                {group.label}
              </p>
              <div className="space-y-5">
                {group.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-text-primary">{s.name}</span>
                      <span className="font-mono text-[10px] text-text-muted">
                        {s.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-line-soft overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-accent-dim to-accent"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal delay={0.2} className="mt-8">
        <div className="rounded-2xl border border-line bg-surface/50 p-6">
          <p className="font-mono text-xs text-accent uppercase tracking-wide mb-4">
            Soft Skill
          </p>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((s) => (
              <span
                key={s}
                className="text-xs px-3 py-1.5 rounded-full border border-line-soft text-text-secondary"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
