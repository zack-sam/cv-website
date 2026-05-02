import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — RN." },
      { name: "description", content: "Technical skills and expertise." },
    ],
  }),
  component: SkillsPage,
});

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React / Next.js", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Framer Motion", level: 80 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "REST / GraphQL", level: 85 },
      { name: "Docker", level: 70 },
    ],
  },
  {
    title: "Design",
    skills: [
      { name: "Figma", level: 90 },
      { name: "UI/UX Design", level: 85 },
      { name: "Design Systems", level: 90 },
      { name: "Prototyping", level: 80 },
    ],
  },
  {
    title: "Tools & Workflow",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "CI/CD", level: 75 },
      { name: "Testing (Vitest)", level: 80 },
      { name: "Agile / Scrum", level: 85 },
    ],
  },
];

function SkillsPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/3 top-1/4 h-[400px] w-[400px] rounded-full bg-accent/10 blur-[100px]" />
      </div>
      <Header />
      <main className="relative px-8 pt-28 pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-light lowercase tracking-tight text-foreground md:text-5xl">skills</h1>
          <div className="mt-2 h-px w-12 bg-primary" />
          <p className="mt-4 max-w-lg text-muted-foreground">
            Technologies and tools I use to bring ideas to life.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {skillCategories.map((category) => (
              <div key={category.title} className="rounded-xl border border-border/50 bg-card/60 p-6 backdrop-blur-sm">
                <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-primary">{category.title}</h3>
                <div className="mt-5 space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground/90">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary/60">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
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