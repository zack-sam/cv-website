import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ExternalLink, Github } from "lucide-react";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — RN." },
      { name: "description", content: "Selected projects by Ren Nolan." },
    ],
  }),
  component: WorkPage,
});

const projects = [
  {
    title: "Lumina Dashboard",
    category: "Web App",
    desc: "A real-time analytics dashboard for SaaS companies with interactive charts, team collaboration, and custom reporting.",
    tags: ["React", "TypeScript", "D3.js", "Tailwind"],
    color: "from-primary/20 to-accent/10",
  },
  {
    title: "Aether Commerce",
    category: "E-Commerce",
    desc: "A high-performance headless e-commerce platform with sub-second page loads and seamless checkout experiences.",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Vercel"],
    color: "from-accent/20 to-primary/10",
  },
  {
    title: "Pulse Social",
    category: "Mobile Web",
    desc: "A social media companion app with real-time notifications, content scheduling, and engagement analytics.",
    tags: ["React Native", "Firebase", "Node.js"],
    color: "from-primary/15 to-accent/15",
  },
  {
    title: "Nebula Design System",
    category: "Design System",
    desc: "A comprehensive component library with 50+ accessible components, theming engine, and Figma integration.",
    tags: ["Storybook", "Radix UI", "CSS Variables"],
    color: "from-accent/15 to-primary/20",
  },
];

function WorkPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
      </div>
      <Header />
      <main className="relative px-8 pt-28 pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-light lowercase tracking-tight text-foreground md:text-5xl">work</h1>
          <div className="mt-2 h-px w-12 bg-primary" />
          <p className="mt-4 max-w-lg text-muted-foreground">
            A selection of projects I've designed and developed. Each one reflects my commitment to
            clean code and thoughtful design.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <div
                key={project.title}
                className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity group-hover:opacity-100`} />
                <div className="relative">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-primary">{project.category}</p>
                  <h3 className="mt-2 text-xl font-medium text-foreground">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-border/50 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex gap-3">
                    <button className="flex items-center gap-1.5 text-xs text-primary transition-colors hover:text-accent">
                      <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                      <Github className="h-3.5 w-3.5" /> Source
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}