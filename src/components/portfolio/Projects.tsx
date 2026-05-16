import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, ExternalLink } from "lucide-react";
import { Section } from "./Section";

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5", JavaScript: "#f1e05a", TypeScript: "#3178c6",
  HTML: "#e34c26", CSS: "#563d7c", Jupyter: "#DA5B0B", "Jupyter Notebook": "#DA5B0B",
  C: "#555555", "C++": "#f34b7d",
};

function PinnedCard({
  tag, title, description, badges, stack, repo, accent = "neon",
}: {
  tag: string; title: string; description: string;
  badges: string[]; stack: string[]; repo?: string; accent?: "neon" | "violet";
}) {
  const color = accent === "neon" ? "var(--neon)" : "var(--violet)";
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="relative bg-surface border border-border p-6 md:p-8 group transition-all"
      style={{ boxShadow: "none" }}
      onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 0 30px ${color}33, inset 0 0 0 1px ${color}55`)}
      onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
    >
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase" style={{ color }}>
          ◆ {tag}
        </span>
        {repo && (
          <a href={repo} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-neon transition-colors" aria-label="GitHub repo">
            <Github className="w-4 h-4" />
          </a>
        )}
      </div>
      <h3 className="font-display text-2xl md:text-3xl uppercase mb-4 leading-tight">{title}</h3>
      <p className="text-sm text-foreground/75 leading-relaxed mb-5">{description}</p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {badges.map((b) => (
          <span key={b} className="px-2 py-1 text-[10px] font-mono border" style={{ borderColor: `${color}44`, color }}>
            {b}
          </span>
        ))}
      </div>
      <div className="pt-4 border-t border-border flex flex-wrap gap-x-3 gap-y-1">
        {stack.map((s) => (
          <span key={s} className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">{s}</span>
        ))}
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/satyam-mishra-07/repos?sort=updated&per_page=12")
      .then((r) => r.ok ? r.json() : [])
      .then((data: Repo[]) => setRepos(data.filter((r) => !r.fork).slice(0, 9)))
      .catch(() => setRepos([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Section id="projects" label="04 / Projects">
      <div className="grid lg:grid-cols-2 gap-6 mb-12">
        <PinnedCard
          tag="Personal Project"
          title="CodeWatch — Agentic Code Review"
          description="An agentic pipeline that detects code issues, explains their impact, and verifies analysis confidence using a stateful multi-step agent loop. Built AgentController + AgentState architecture to manage tool execution, retries, early exits, and termination — with real guardrails solving partial outputs, repeated tool calls, and rate-limit amplification."
          badges={["Stateful Agent Loop", "Pydantic Schemas", "Batch Optimization", "CLI Interface", "Tool Reasoning"]}
          stack={["Python", "Gemini API", "Pydantic", "Agent Architecture", "CLI"]}
          accent="neon"
        />
        <PinnedCard
          tag="AI / ML Project"
          title="E-Commerce Support — Multi-Agent RAG"
          description="A multi-agent RAG system for e-commerce customer support using CrewAI orchestration. Features 4 sequential agents (Triage → Retrieval → Writer → Compliance), hybrid FAISS + BM25 retrieval, CrossEncoder reranking, and BAAI/bge-small-en-v1.5 embeddings over a 12-document synthetic policy knowledge base. Achieved ~95% decision accuracy across 21 test cases."
          badges={["CrewAI Orchestration", "Hybrid Retrieval", "Reranking", "95% Accuracy"]}
          stack={["CrewAI", "Gemini 1.5", "FAISS", "BM25", "CrossEncoder", "BAAI Embeddings"]}
          accent="violet"
        />
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="h-px flex-1 bg-border" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Live from GitHub</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-surface border border-border p-5 h-40 animate-pulse" />
          ))}
        </div>
      ) : repos.length === 0 ? (
        <p className="text-center text-muted-foreground font-mono text-sm">Unable to fetch repos — check{" "}
          <a href="https://github.com/satyam-mishra-07" className="text-neon hover:underline" target="_blank" rel="noreferrer">github.com/satyam-mishra-07</a>
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {repos.map((r, i) => (
            <motion.a
              key={r.id}
              href={r.html_url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="block bg-surface border border-border p-5 hover:border-neon/60 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <Github className="w-4 h-4 text-muted-foreground shrink-0" />
                  <span className="font-mono text-sm truncate group-hover:text-neon transition-colors">{r.name}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-xs text-foreground/60 leading-relaxed line-clamp-3 mb-4 min-h-[3rem]">
                {r.description || "—"}
              </p>
              <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                {r.language ? (
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ background: LANG_COLORS[r.language] || "#888" }} />
                    {r.language}
                  </span>
                ) : <span />}
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3" /> {r.stargazers_count}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      )}
    </Section>
  );
}