import { Link } from "@tanstack/react-router";
import { Sparkles, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function Navbar() {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="mx-auto mt-3 max-w-6xl px-4">
        <nav className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5">
          <Link to="/" className="flex items-center gap-2 font-display text-base font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-xl gradient-hero-bg shadow-glow">
              <Sparkles className="h-4 w-4 text-white" />
            </span>
            <span>
              Resu<span className="gradient-text">AI</span>
            </span>
          </Link>

          <div className="hidden items-center gap-6 text-sm text-muted-foreground sm:flex">
            <Link to="/" activeProps={{ className: "text-foreground" }} className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link to="/upload" activeProps={{ className: "text-foreground" }} className="transition-colors hover:text-foreground">
              Analyze
            </Link>
            <a href="/#features" className="transition-colors hover:text-foreground">
              Features
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="grid h-9 w-9 place-items-center rounded-xl border border-border bg-card/60 text-foreground transition-all hover:scale-105 hover:bg-card"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <Link
              to="/upload"
              className="hidden rounded-xl gradient-hero-bg px-4 py-2 text-sm font-medium text-white shadow-glow transition-transform hover:scale-105 sm:inline-block"
            >
              Try it free
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
