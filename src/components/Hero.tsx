"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, MapPin } from "lucide-react";
import { profile, stats } from "@/lib/data";

const BASE_LAT = -6.1751;
const BASE_LNG = 106.865;

function useUptime() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function useCoords() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1400);
    return () => clearInterval(id);
  }, []);
  const lat = (BASE_LAT + Math.sin(tick / 3) * 0.0021).toFixed(5);
  const lng = (BASE_LNG + Math.cos(tick / 4) * 0.0021).toFixed(5);
  return { lat, lng };
}

const boot = [
  "$ init fahri.dev --mode=fullstack",
  "$ connecting to Flutter · Kotlin · Next.js · Golang",
  "$ status: ONLINE",
];

export default function Hero() {
  const uptime = useUptime();
  const { lat, lng } = useCoords();
  const [signal, setSignal] = useState(3);

  useEffect(() => {
    const id = setInterval(() => setSignal((s) => (s % 4) + 1), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden"
    >
      <div className="absolute inset-0 grid-backdrop [mask-image:radial-gradient(ellipse_60%_50%_at_50%_20%,black,transparent)]" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[720px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-xs text-accent mb-6 space-y-1"
          >
            {boot.map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 * i, duration: 0.4 }}
                className={i === boot.length - 1 ? "text-text-muted" : undefined}
              >
                {i === boot.length - 1 ? (
                  <>
                    <span className="text-text-muted">$ status: </span>
                    <span className="text-accent">ONLINE</span>
                    <span className="pulse-dot relative inline-flex ml-2 h-1.5 w-1.5 rounded-full bg-accent align-middle" />
                  </>
                ) : (
                  line
                )}
              </motion.p>
            ))}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.05] text-glow"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 font-mono text-accent text-sm sm:text-base tracking-wide"
          >
            {profile.role} · Flutter · Kotlin · Next.js · Golang
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.6 }}
            className="mt-6 max-w-xl text-text-secondary leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-accent text-[#06120a] font-medium px-6 py-3 rounded-full text-sm hover:bg-accent-dim transition-colors"
            >
              Lihat Proyek
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-line px-6 py-3 rounded-full text-sm text-text-primary hover:border-accent hover:text-accent transition-colors"
            >
              Hubungi Saya
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-14 grid grid-cols-3 max-w-md gap-6 border-t border-line-soft pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-text-primary">
                  {s.value}
                  <span className="text-accent">{s.suffix}</span>
                </p>
                <p className="text-xs text-text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="rounded-2xl border border-line bg-surface/80 backdrop-blur-sm shadow-[0_0_60px_-15px_rgba(62,224,140,0.15)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-line-soft">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-mono text-[10px] text-text-muted">
                live_tracker.session
              </span>
            </div>

            <div className="p-5 font-mono text-xs space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-muted">status</span>
                <span className="flex items-center gap-1.5 text-accent">
                  <span className="pulse-dot relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  active
                </span>
              </div>

              {/* <div className="flex items-center justify-between">
                <span className="text-text-muted">coordinates</span>
                <span className="flex items-center gap-1 text-text-primary">
                  <MapPin size={12} className="text-accent" />
                  {lat}, {lng}
                </span>
              </div> */}

              {/* <div className="flex items-center justify-between">
                <span className="text-text-muted">uptime</span>
                <span className="text-text-primary">{uptime}</span>
              </div> */}

              <div className="flex items-center justify-between">
                <span className="text-text-muted">signal</span>
                <span className="flex items-end gap-0.5 h-3">
                  {[1, 2, 3, 4].map((bar) => (
                    <span
                      key={bar}
                      className="w-1 rounded-sm transition-colors duration-300"
                      style={{
                        height: `${bar * 3 + 2}px`,
                        background: bar <= signal ? "var(--accent)" : "var(--line)",
                      }}
                    />
                  ))}
                </span>
              </div>

              <div className="pt-3 border-t border-line-soft space-y-2">
                <p className="text-text-muted">recent_activity</p>
                <p className="text-text-secondary">
                  → dashboard performance <span className="text-accent">synced</span>
                </p>
                <p className="text-text-secondary">
                  → sales route <span className="text-accent">updated</span>
                </p>
                <p className="text-text-secondary">
                  → network signal <span className="text-accent">optimal</span>
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-xl border border-line bg-surface px-4 py-2.5 font-mono text-[11px] text-text-secondary shadow-lg hidden sm:block">
            IPK <span className="text-accent">3.88</span>/4.00
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-accent transition-colors"
        aria-label="Gulir ke bawah"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block"
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  );
}
