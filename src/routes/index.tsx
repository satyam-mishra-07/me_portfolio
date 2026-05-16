import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CustomCursor } from "@/components/portfolio/CustomCursor";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Satyam Mishra — Backend & GenAI Developer" },
      { name: "description", content: "Final-year ECE student building backend systems, RAG pipelines, and agentic AI tools. Portfolio of Satyam Mishra." },
      { property: "og:title", content: "Satyam Mishra — Backend & GenAI Developer" },
      { property: "og:description", content: "Backend systems, RAG pipelines, and agentic AI tools." },
    ],
  }),
});

function Index() {
  return (
    <div id="top" className="relative min-h-screen bg-background text-foreground noise-overlay">
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
