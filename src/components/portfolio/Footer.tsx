import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-12 lg:px-20 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-muted-foreground tracking-wider">
          Designed & built by <span className="text-foreground">Satyam Mishra</span> · 2025 · ECE @ JGEC
        </p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/satyam-mishra-07" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted-foreground hover:text-neon transition-colors">
            <Github className="w-4 h-4" />
          </a>
          <a href="https://www.linkedin.com/in/satyam-mishra-53617518a/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted-foreground hover:text-neon transition-colors">
            <Linkedin className="w-4 h-4" />
          </a>
          <a href="mailto:satyam.30.2075@gmail.com" aria-label="Email" className="text-muted-foreground hover:text-neon transition-colors">
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}