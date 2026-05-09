import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm">
          <span className="grid h-7 w-7 place-items-center rounded-lg gradient-hero-bg">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </span>
          <span className="font-display font-semibold">
            Resu<span className="gradient-text">AI</span>
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} ResuAI · Crafted with AI-powered insight
        </p>
      </div>
    </footer>
  );
}
