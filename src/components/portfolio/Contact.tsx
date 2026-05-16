import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { Section } from "./Section";

const CARDS = [
  { icon: Mail, label: "Email", value: "satyam.30.2075@gmail.com", href: "mailto:satyam.30.2075@gmail.com" },
  { icon: Github, label: "GitHub", value: "github.com/satyam-mishra-07", href: "https://github.com/satyam-mishra-07" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/satyam-mishra-53617518a", href: "https://www.linkedin.com/in/satyam-mishra-53617518a/" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:satyam.30.2075@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Section id="contact" label="05 / Contact">
      <div className="text-center mb-12">
        <h2 className="font-display font-bold text-5xl md:text-7xl uppercase leading-none mb-4">
          Let's build <span className="text-neon text-glow-neon">something.</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Open to AI/ML internships, backend roles, and interesting collaborations.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mb-16">
        {CARDS.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.a
              key={c.label}
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-surface border border-border p-6 hover:border-neon/60 transition-all relative overflow-hidden"
            >
              <Icon className="w-6 h-6 text-neon mb-4" />
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-1">{c.label}</p>
              <p className="font-mono text-sm text-foreground truncate">{c.value}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-neon group-hover:w-full transition-all duration-500" />
            </motion.a>
          );
        })}
      </div>

      <form onSubmit={submit} className="max-w-2xl mx-auto bg-surface border border-border p-6 md:p-8 space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-background border border-border px-3 py-2.5 font-mono text-sm text-foreground focus:outline-none focus:border-neon focus:shadow-[0_0_12px_rgba(0,245,196,0.3)] transition-all"
            />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Email</label>
            <input
              required
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-background border border-border px-3 py-2.5 font-mono text-sm text-foreground focus:outline-none focus:border-neon focus:shadow-[0_0_12px_rgba(0,245,196,0.3)] transition-all"
            />
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-[0.25em] text-muted-foreground mb-2">Message</label>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-background border border-border px-3 py-2.5 font-mono text-sm text-foreground focus:outline-none focus:border-neon focus:shadow-[0_0_12px_rgba(0,245,196,0.3)] transition-all resize-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 border border-neon text-neon font-mono text-sm uppercase tracking-wider hover:bg-neon hover:text-background transition-all glow-neon"
        >
          <Send className="w-4 h-4" /> {sent ? "Sent — open mail" : "Send Message"}
        </button>
      </form>
    </Section>
  );
}