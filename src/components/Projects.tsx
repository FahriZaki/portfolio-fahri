"use client";

import { motion } from "framer-motion";
import SectionLabel from "./SectionLabel";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
      <SectionLabel index="03" title="Proyek" id="projects" />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4 }}
            className="group rounded-2xl border border-line bg-surface/50 p-6 flex flex-col hover:border-accent/50 hover:bg-surface transition-colors"
          >
            <span className="font-mono text-[10px] tracking-wide text-accent uppercase">
              {p.kind}
            </span>
            <h3 className="font-display font-semibold text-lg text-text-primary mt-2">
              {p.name}
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed mt-2.5 flex-1">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-1.5 mt-5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] px-2 py-1 rounded-full border border-line-soft text-text-muted group-hover:border-accent/30 group-hover:text-accent transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
