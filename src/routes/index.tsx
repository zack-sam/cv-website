import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import portraitImg from "@/assets/portrait.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RN. — Web Developer & UI Designer" },
      { name: "description", content: "Crafting high performance digital experiences where code meets aesthetic precision." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Gradient background */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute right-1/4 top-1/2 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <Header />

      <main className="relative flex min-h-screen items-center justify-center px-8">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-16 md:flex-row">
          {/* Portrait */}
          <div className="shrink-0">
            <div className="relative">
              <div className="absolute -inset-1 rounded-lg bg-gradient-to-b from-primary/30 to-accent/20 blur-sm" />
              <img
                src={portraitImg}
                alt="Portrait"
                width={380}
                height={480}
                className="relative rounded-lg object-cover shadow-2xl"
                style={{ aspectRatio: "3/4" }}
              />
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col items-start">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Available for Projects
              </span>
            </div>

            <h1 className="text-5xl font-light lowercase tracking-tight text-foreground md:text-7xl">
              ren nolan
            </h1>

            <p className="mt-2 text-lg text-muted-foreground">
              web developer / ui designer
            </p>

            <p className="mt-6 max-w-md leading-relaxed text-foreground/80">
              Crafting high performance digital experiences where code meets
              aesthetic precision. Specializing in building scalable web
              applications with a focus on seamless user journeys.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Button variant="hero" size="lg">
                Get in Touch
              </Button>
              <Button variant="heroOutline" size="lg">
                View resume <ArrowDown className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
