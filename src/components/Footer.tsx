export function Footer() {
  return (
    <footer className="border-t border-border/30 py-10 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
        © 2024 Design Portfolio, Built with Precision.
      </p>
      <div className="mt-4 flex items-center justify-center gap-8">
        {["LinkedIn", "GitHub", "Dribbble"].map((name) => (
          <a
            key={name}
            href="#"
            className="text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-primary"
          >
            {name}
          </a>
        ))}
      </div>
    </footer>
  );
}