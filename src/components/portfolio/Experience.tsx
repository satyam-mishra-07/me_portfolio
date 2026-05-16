import { Section } from "./Section";
import { motion } from "framer-motion";

const TAGS = ["MongoDB", "Express", "React", "Node.js", "React Native", "TypeScript", "AWS S3", "JWT", "Zustand"];
const POINTS = [
  "Built and enhanced SaaS apps using MERN stack with cross-functional team collaboration",
  "Implemented JWT authentication and Zustand for global state management",
  "Built mobile CRUD interface using React Native CLI + TypeScript connected to existing MERN backend",
  "Integrated AWS S3 for media storage: presigned URLs, secure image upload and retrieval",
];

export function Experience() {
  return (
    <Section id="experience" label="03 / Experience">
      <div className="relative pl-8 md:pl-12">
        <div className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-neon via-neon/40 to-transparent" />
        <div className="absolute left-[-6px] top-2 w-3 h-3 rounded-full bg-neon glow-neon-strong" />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-surface border border-border border-l-2 border-l-neon p-6 md:p-8 hover:border-l-violet transition-colors"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-display text-2xl md:text-3xl uppercase">
              Techtok4U <span className="text-muted-foreground text-base">/ MERN SDE Intern</span>
            </h3>
            <span className="font-mono text-xs text-neon tracking-wider">FEB 2025 — APR 2025 · REMOTE</span>
          </div>

          <ul className="space-y-2 mb-6">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                <span className="text-neon mt-1">▸</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <span key={t} className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider border border-border text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </Section>
  );
}