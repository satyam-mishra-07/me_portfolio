import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Section } from "./Section";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const dur = 1400;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      setN(Math.floor(start + (to - start) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const STATS = [
  { n: 1, suffix: "", label: "Internship at Techtok4U" },
  { n: 2, suffix: "", label: "Core Projects" },
  { n: 8, suffix: "+", label: "Technologies in daily use" },
];

export function About() {
  return (
    <Section id="about" label="01 / About">
      <div className="relative grid lg:grid-cols-2 gap-12 items-start">
        <div
          aria-hidden
          className="absolute -top-16 -left-4 font-display font-bold text-[14rem] md:text-[20rem] leading-none text-neon/[0.04] pointer-events-none select-none"
        >
          01
        </div>

        <div className="relative">
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-6 leading-tight">
            Wandered from <span className="text-neon">circuits</span> into <span className="text-violet">code</span>.
          </h2>
          <div className="border-l-2 border-neon glow-neon pl-6 py-2 bg-surface/40">
            <p className="text-foreground/80 leading-relaxed">
              Final-year ECE student who wandered from circuits into code — and stayed. I specialize in
              backend APIs, retrieval-augmented generation, and stateful agent architectures. I build systems
              end-to-end: from data pipelines to agentic loops that reason, retry, and terminate intelligently.
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface border border-border p-6 hover:border-neon/60 transition-colors"
            >
              <div className="font-display text-5xl md:text-6xl text-neon text-glow-neon mb-2">
                <Counter to={s.n} suffix={s.suffix} />
              </div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-mono">
                {s.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}