import { Link } from "@tanstack/react-router";
import { Home, User, Briefcase, Code, Mail } from "lucide-react";

const navItems = [
  { icon: Home, label: "Home", to: "/" },
  { icon: User, label: "About", to: "/about" },
  { icon: Briefcase, label: "Work", to: "/work" },
  { icon: Code, label: "Skills", to: "/skills" },
  { icon: Mail, label: "Contact", to: "/contact" },
];

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5">
      <Link to="/" className="text-xl font-bold tracking-tight text-primary">
        RN.
      </Link>
      <nav className="flex items-center gap-1 rounded-full border border-border/50 bg-card/80 px-2 py-1.5 backdrop-blur-md">
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/20 hover:text-primary"
            activeProps={{ className: "bg-primary/20 text-primary" }}
            title={item.label}
          >
            <item.icon className="h-4 w-4" />
          </Link>
        ))}
      </nav>
    </header>
  );
}