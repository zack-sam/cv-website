import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Mail, MapPin, Phone, Send, Github, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — RN." },
      { name: "description", content: "Get in touch with Ren Nolan." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  return (
    <div className="relative min-h-screen bg-background">
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute right-1/3 top-1/3 h-[500px] w-[500px] rounded-full bg-primary/15 blur-[120px]" />
      </div>
      <Header />
      <main className="relative px-8 pt-28 pb-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-4xl font-light lowercase tracking-tight text-foreground md:text-5xl">contact</h1>
          <div className="mt-2 h-px w-12 bg-primary" />
          <p className="mt-4 max-w-lg text-muted-foreground">
            Have a project in mind? Let's talk about how we can work together.
          </p>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {/* Contact Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setFormData({ name: "", email: "", message: "" });
              }}
              className="space-y-5"
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-border/50 bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 backdrop-blur-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-border/50 bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 backdrop-blur-sm"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full resize-none rounded-lg border border-border/50 bg-card/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30 backdrop-blur-sm"
                  placeholder="Tell me about your project..."
                />
              </div>
              <Button variant="hero" size="lg" type="submit" className="w-full">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </form>

            {/* Info & Socials */}
            <div className="space-y-8">
              <div className="space-y-5">
                <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-primary">Get in Touch</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@rennolan.dev" className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-foreground">
                    <Mail className="h-4 w-4 text-primary" /> hello@rennolan.dev
                  </a>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Phone className="h-4 w-4 text-primary" /> +1 (555) 123-4567
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary" /> San Francisco, CA
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h3 className="text-xs font-medium uppercase tracking-[0.15em] text-primary">Socials</h3>
                <div className="flex gap-3">
                  {[
                    { icon: Github, href: "#", label: "GitHub" },
                    { icon: Linkedin, href: "#", label: "LinkedIn" },
                    { icon: Twitter, href: "#", label: "Twitter" },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-border/50 bg-card/60 text-muted-foreground transition-colors hover:border-primary/30 hover:text-primary"
                      title={social.label}
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border/50 bg-card/60 p-5 backdrop-blur-sm">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  I typically respond within 24 hours. For urgent inquiries,
                  feel free to reach out via social media.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}