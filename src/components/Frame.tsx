import { Link, useLocation } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";
import { PORTFOLIO } from "@/lib/portfolio.config";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Index" },
  { to: "/works", label: "Works" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function Frame({ children }: { children: ReactNode }) {
  const loc = useLocation();
  return (
    <div className="relative min-h-screen overflow-x-hidden grain">
      <div className="ambient-bg" />

      {/* Floating pill nav */}
      <header className="sticky top-4 z-50 px-4 md:px-10">
        <div className="pill-nav mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 py-2 md:px-5">
          <Link to="/" className="flex items-center gap-2 pl-1">
            <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-dot" />
            <span className="serif-display text-lg text-accent">{PORTFOLIO.name.first}</span>
          </Link>
          <nav className="flex items-center gap-1 md:gap-3">
            {NAV.map((n) => {
              const active = loc.pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`rounded-full px-2 py-1 text-xs transition-colors md:text-sm ${
                    active ? "text-accent" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="relative z-10 px-6 pb-20 pt-10 md:px-20">{children}</main>

      <footer className="relative z-40 px-6 pb-5 md:px-10">
        <div className="dashed-line mb-4 h-px" />
        <div className="flex items-center justify-between">
          <div className="tag">
            {PORTFOLIO.name.full.toUpperCase()} · {PORTFOLIO.location.short.toUpperCase()}
          </div>
          <div className="tag opacity-70">© 2026</div>
        </div>
      </footer>
    </div>
  );
}
