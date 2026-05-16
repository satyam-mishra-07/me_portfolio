import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowRight, Download } from "lucide-react";

const TYPED = [
  "> building agentic systems...",
  "> deploying RAG pipelines...",
  "> solving real problems...",
];

function Typewriter() {
  const [line, setLine] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const cur = TYPED[line];
    const speed = del ? 30 : 60;
    const t = setTimeout(() => {
      if (!del) {
        if (text.length < cur.length) setText(cur.slice(0, text.length + 1));
        else setTimeout(() => setDel(true), 1200);
      } else {
        if (text.length > 0) setText(cur.slice(0, text.length - 1));
        else {
          setDel(false);
          setLine((l) => (l + 1) % TYPED.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, line]);

  return (
    <span className="text-neon">
      {text}
      <span className="animate-blink">_</span>
    </span>
  );
}

function OrbitalRings() {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto">
      <div className="absolute inset-0 animate-orbit">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon
            points="100,10 180,55 180,145 100,190 20,145 20,55"
            fill="none"
            stroke="#00f5c4"
            strokeWidth="0.6"
            opacity="0.6"
          />
        </svg>
      </div>
      <div className="absolute inset-8 animate-orbit-rev">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon
            points="100,10 180,55 180,145 100,190 20,145 20,55"
            fill="none"
            stroke="#7c6af7"
            strokeWidth="0.5"
            opacity="0.7"
          />
        </svg>
      </div>
      <div className="absolute inset-16 animate-orbit">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <polygon
            points="100,10 180,55 180,145 100,190 20,145 20,55"
            fill="none"
            stroke="#00f5c4"
            strokeWidth="0.5"
            opacity="0.5"
          />
        </svg>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-24 h-24 rounded-full bg-neon/10 border border-neon/40 animate-pulse-glow flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-neon glow-neon-strong" />
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 md:px-12 lg:px-20 pt-24 pb-12 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />

      <div className="relative z-10 grid lg:grid-cols-5 gap-12 w-full max-w-7xl mx-auto items-center">
        <div className="lg:col-span-3 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-neon text-xs md:text-sm tracking-[0.3em] font-mono"
          >
            ◆ SOFTWARE DEVELOPER · BACKEND · GENAI
          </motion.p>

          <h1 className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.9] uppercase tracking-tight animate-glitch">
            <span className="block text-foreground">Satyam</span>
            <span className="block text-foreground">
              Mish<span className="text-neon text-glow-neon">r</span>a
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-muted-foreground max-w-xl text-base md:text-lg leading-relaxed"
          >
            I build backend systems, RAG pipelines, and agentic AI tools that solve real problems.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3 border border-neon text-neon font-mono text-sm uppercase tracking-wider hover:bg-neon hover:text-background transition-all glow-neon"
            >
              View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://drive.google.com/file/d/1zYFW9Oj3ul9HDdWPK7pB3lsOOaOui5hF/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-mono text-sm uppercase tracking-wider hover:border-violet hover:text-violet transition-all"
            >
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex items-center gap-6 pt-4"
          >
            <a href="https://github.com/satyam-mishra-07" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-neon transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://www.linkedin.com/in/satyam-mishra-53617518a/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-neon transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:satyam.30.2075@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-neon transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="lg:col-span-2 space-y-6"
        >
          <OrbitalRings />
          <div className="bg-surface border border-border rounded-md p-4 font-mono text-xs md:text-sm">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-border">
              <div className="w-2.5 h-2.5 rounded-full bg-danger" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-neon" />
              <span className="ml-2 text-muted-foreground text-[10px]">~ /satyam/terminal</span>
            </div>
            <Typewriter />
          </div>
        </motion.div>
      </div>
    </section>
  );
}