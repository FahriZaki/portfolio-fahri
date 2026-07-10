import { Mail, Phone, MapPin } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import SectionLabel from "./SectionLabel";
import { profile } from "@/lib/data";

function LinkedinIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.68H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Telepon", value: profile.phone, href: `tel:${profile.phone.replace(/[\s-]/g, "")}` },
  { icon: LinkedinIcon, label: "LinkedIn", value: profile.linkedin, href: profile.linkedinUrl },
  { icon: MapPin, label: "Lokasi", value: profile.location, href: undefined },
];

export default function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 sm:px-8 py-24">
      <SectionLabel index="05" title="Kontak" id="contact" />

      <ScrollReveal>
        <div className="rounded-2xl border border-line bg-surface/60 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 bg-accent/10 blur-[100px] rounded-full pointer-events-none" />

          <div className="relative">
            <p className="font-mono text-xs text-accent flex items-center gap-2">
              <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              siap terhubung
            </p>
            <h3 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight mt-4 max-w-2xl">
              Mari membangun sistem yang bisa dipantau, live, dan diandalkan.
            </h3>
            <p className="text-text-secondary mt-4 max-w-xl">
              Terbuka untuk peluang kolaborasi sebagai Full Stack Mobile
              Developer — dari aplikasi mobile, dashboard, hingga sistem
              monitoring.
            </p>

            <div className="mt-10 grid sm:grid-cols-2 gap-4">
              {channels.map((c) => {
                const Icon = c.icon;
                const content = (
                  <div className="flex items-center gap-3 rounded-xl border border-line-soft bg-bg-elevated/60 px-4 py-3.5 hover:border-accent/40 transition-colors">
                    <Icon size={16} className="text-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] text-text-muted font-mono">{c.label}</p>
                      <p className="text-sm text-text-primary truncate">{c.value}</p>
                    </div>
                  </div>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div key={c.label}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </ScrollReveal>

      <footer className="mt-16 pt-8 border-t border-line-soft flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-text-muted">
        <p>© {new Date().getFullYear()} {profile.name}. Dibangun dengan Next.js.</p>
        <p className="flex items-center gap-2">
          <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          status: available for work
        </p>
      </footer>
    </section>
  );
}
