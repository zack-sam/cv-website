import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MapPin, Calendar, GraduationCap, Heart } from "lucide-react";
import portraitImg from "@/assets/portrait.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — RN." },
      { name: "description", content: "Learn more about Ren Nolan, web developer and UI designer." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]" />
      </div>
      <Header />
      <main className="relative px-8 pt-28 pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-light lowercase tracking-tight text-foreground md:text-5xl">about</h1>
          <div className="mt-2 h-px w-12 bg-primary" />

          <div className="mt-12 flex flex-col gap-12 md:flex-row">
            {/* Portrait */}
            <div className="shrink-0">
              <div className="relative">
                <div className="absolute -inset-1 rounded-lg bg-gradient-to-b from-primary/30 to-accent/20 blur-sm" />
                <img
                  src={portraitImg}
                  alt="Ren Nolan"
                  className="relative h-72 w-56 rounded-lg object-cover shadow-2xl md:h-80 md:w-64"
                />
              </div>
            </div>

            {/* Bio */}
            <div className="flex-1 space-y-6">
              <p className="text-lg leading-relaxed text-foreground/90">
                I'm Ren Nolan — a web developer and UI designer passionate about creating digital
                experiences that feel effortless. With over 5 years of experience building for the
                web, I bridge the gap between design and engineering.
              </p>
              <p className="leading-relaxed text-muted-foreground">
                My approach combines meticulous attention to visual detail with clean, performant
                code. I believe great interfaces are invisible — they let users focus on what matters
                without friction or confusion.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>5+ Years Experience</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="h-4 w-4 text-primary" />
                  <span>B.S. Computer Science</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Heart className="h-4 w-4 text-primary" />
                  <span>Open to Freelance</span>
                </div>
              </div>
            </div>
          </div>

          {/* Experience Timeline */}
          <section className="mt-20">
            <h2 className="text-2xl font-light lowercase tracking-tight text-foreground">experience</h2>
            <div className="mt-2 h-px w-12 bg-primary" />

            <div className="mt-8 space-y-8 border-l border-border pl-8">
              {[
                { year: "2022 — Present", role: "Senior Frontend Developer", company: "TechCraft Studios", desc: "Lead UI architecture for SaaS products, driving a 40% improvement in performance metrics." },
                { year: "2020 — 2022", role: "UI/UX Developer", company: "Digital Wave Agency", desc: "Designed and built responsive web experiences for 20+ clients across e-commerce and fintech." },
                { year: "2019 — 2020", role: "Junior Developer", company: "StartUp Labs", desc: "Built MVPs and prototypes for early-stage startups using React and Node.js." },
              ].map((item) => (
                <div key={item.year} className="relative">
                  <div className="absolute -left-[2.55rem] top-1 h-3 w-3 rounded-full border-2 border-primary bg-background" />
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-primary">{item.year}</p>
                  <h3 className="mt-1 text-lg font-medium text-foreground">{item.role}</h3>
                  <p className="text-sm text-muted-foreground">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}