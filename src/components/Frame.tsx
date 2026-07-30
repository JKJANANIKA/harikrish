import { Link, useLocation } from "@tanstack/react-router";
import { ThemeToggle } from "./ThemeToggle";
import { PORTFOLIO } from "@/lib/portfolio.config";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "INDEX" },
  { to: "/works", label: "WORKS" },
  { to: "/about", label: "ABOUT" },
  { to: "/contact", label: "CONTACT" },
];

export function Frame({ children }: { children: ReactNode }) {
  const loc = useLocation();
  return (
    <div className="relative min-h-screen overflow-x-hidden grain">
      <div className="ambient-bg" />

      {/* Top HUD */}
      <header className="relative z-40 px-6 md:px-10 pt-5">
        <div className="flex items-center justify-between">
          <div className="tag flex items-center gap-3" />
          <nav className="flex items-center gap-1 md:gap-2">
            {NAV.map((n) => {
              const active = loc.pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={`tag bracket px-1 transition-colors ${
                    active ? "text-foreground" : "hover:text-foreground"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
            <span className="mx-2 opacity-30 tag">|</span>
            <ThemeToggle />
          </nav>
        </div>
        <div className="dashed-line h-px mt-4" />
      </header>

      <main className="relative z-10 pt-10 pb-20 px-6 md:px-20">{children}</main>

      <footer className="relative z-40 px-6 md:px-10 pb-5">
        <div className="dashed-line h-px mb-4" />
        <div className="flex items-center justify-between">
          <div className="tag">{PORTFOLIO.name.full.toUpperCase()} · {PORTFOLIO.location.short.toUpperCase()}</div>
          <div className="tag opacity-70">© 2026</div>
        </div>
      </footer>
    </div>
  );
}
