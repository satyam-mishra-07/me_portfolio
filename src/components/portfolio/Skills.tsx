import { motion } from "framer-motion";
import { Section } from "./Section";

const AI = [
  "Machine Learning", "NLP", "Neural Networks", "Transformer Architecture",
  "Prompt Engineering", "Advanced RAG", "Reranking", "Embedding Retrieval",
  "Context Construction", "Structured Output Validation", "Hugging Face",
  "LangChain", "Stateful Agents", "Tool-Calling", "Execution Guardrails",
];

const STACK = [
  "Python", "JavaScript", "C/C++", "React.js", "React Native", "Node.js",
  "ExpressJS", "FastAPI", "Socket.io", "MongoDB", "AWS (EC2/S3/IAM/RDS)",
  "Docker", "Git", "GitHub", "Pydantic", "Structured Logging", "DSA",
];

const COMP = [
  { label: "Backend / API Design", val: 85 },
  { label: "Agentic AI / RAG", val: 80 },
  { label: "Frontend (React)", val: 70 },
  { label: "System Design & Debugging", val: 80 },
];

function PillCluster({ items, accent }: { items: string[]; accent: "neon" | "violet" }) {
  const color = accent === "neon" ? "var(--neon)" : "var(--violet)";
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((s, i) => (
        <motion.span
          key={s}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.03, duration: 0.3 }}
          whileHover={{ y: -2 }}
          className="px-3 py-1.5 text-xs font-mono border bg-surface transition-all cursor-default"
          style={{
            borderColor: `${color}55`,
            color: color,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 12px ${color}66`)}
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          {s}
        </motion.span>
      ))}
    </div>
  );
}

export function Skills() {
  return (
    <Section id="skills" label="02 / Skills">
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <h3 className="font-display text-2xl uppercase mb-6 text-neon">AI / ML & GenAI Stack</h3>
          <PillCluster items={AI} accent="neon" />
        </div>
        <div>
          <h3 className="font-display text-2xl uppercase mb-6 text-violet">Full-Stack & Dev Tools</h3>
          <PillCluster items={STACK} accent="violet" />
        </div>
      </div>

      <div className="mt-16 grid sm:grid-cols-2 gap-x-8 gap-y-6">
        {COMP.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex justify-between mb-2 font-mono text-xs uppercase tracking-wider">
              <span className="text-foreground/80">{c.label}</span>
              <span className="text-neon">{c.val}%</span>
            </div>
            <div className="h-1.5 bg-surface border border-border overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${c.val}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: i * 0.1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-neon to-violet"
                style={{ boxShadow: "0 0 10px rgba(0,245,196,0.6)" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}