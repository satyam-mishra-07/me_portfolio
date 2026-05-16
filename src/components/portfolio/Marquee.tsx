const ITEMS = [
  "PYTHON", "GENAI", "RAG", "FASTAPI", "NODEJS", "REACT",
  "AGENTIC AI", "LLM WORKFLOWS", "PYDANTIC", "MERN",
];

export function Marquee() {
  const seq = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-border py-5 overflow-hidden bg-surface/50">
      <div className="flex whitespace-nowrap animate-marquee">
        {seq.map((it, i) => (
          <span key={i} className="mx-8 font-mono text-sm tracking-[0.2em] text-foreground/70">
            <span className="text-neon mr-8">◆</span>{it}
          </span>
        ))}
      </div>
    </div>
  );
}