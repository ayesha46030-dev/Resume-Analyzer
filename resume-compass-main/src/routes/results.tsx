import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  FileText,
  ArrowLeft,
  Tag,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CircularScore } from "@/components/CircularScore";
import type { Analysis } from "@/lib/types";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Resume Analysis — ResuAI" },
      { name: "description", content: "Your AI-generated resume analysis with ATS score and suggestions." },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<Analysis | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("resuai:lastAnalysis");
    if (raw) {
      try {
        setData(JSON.parse(raw));
      } catch {
        // ignore
      }
    }
    setLoaded(true);
  }, []);

  if (loaded && !data) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <section className="mx-auto max-w-2xl px-4 py-24 text-center">
          <div className="glass mx-auto rounded-3xl p-10">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl gradient-hero-bg shadow-glow">
              <FileText className="h-7 w-7 text-white" />
            </div>
            <h1 className="mt-5 font-display text-2xl font-bold">No analysis yet</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Upload a resume to see your AI-generated report here.
            </p>
            <button
              onClick={() => navigate({ to: "/upload" })}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl gradient-hero-bg px-6 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Upload Resume
            </button>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (!data) return null;

  const downloadReport = () => {
    const lines: string[] = [];
    lines.push(`ResuAI — Resume Analysis Report`);
    lines.push(`Generated: ${new Date(data.createdAt).toLocaleString()}`);
    lines.push(`File: ${data.fileName}\n`);
    lines.push(`Overall Score: ${data.score}/100`);
    lines.push(`ATS Score: ${data.atsScore}/100\n`);
    lines.push(`Summary:\n${data.summary}\n`);
    lines.push(`Section Scores:`);
    data.sections.forEach((s) => lines.push(`  • ${s.name}: ${s.score}/100`));
    lines.push(`\nDetected Skills:\n  ${data.detectedSkills.join(", ")}`);
    lines.push(`\nMissing Keywords:\n  ${data.missingKeywords.join(", ")}`);
    lines.push(`\nStrengths:`);
    data.strengths.forEach((s) => lines.push(`  ✓ ${s}`));
    lines.push(`\nImprovement Suggestions:`);
    data.improvements.forEach((s) => lines.push(`  → ${s}`));
    const blob = new Blob([lines.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `resuai-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/upload"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            New analysis
          </Link>
          <button
            onClick={downloadReport}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/60 px-4 py-2 text-sm font-medium backdrop-blur transition-colors hover:bg-card"
          >
            <Download className="h-4 w-4" />
            Download report
          </button>
        </div>

        {/* Hero scorecard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="absolute inset-0 -z-10 opacity-50 [background:var(--gradient-aurora)]" />
          <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr]">
            <div className="flex justify-center">
              <CircularScore score={data.score} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-[var(--cyan)]" />
                AI Resume Analysis
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold sm:text-3xl">
                Your resume scored{" "}
                <span className="gradient-text">{data.score}/100</span>
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {data.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <div className="rounded-xl border border-border bg-card/60 px-4 py-2 text-xs">
                  <span className="text-muted-foreground">ATS Score · </span>
                  <span className="font-semibold gradient-text">{data.atsScore}/100</span>
                </div>
                <div className="rounded-xl border border-border bg-card/60 px-4 py-2 text-xs">
                  <span className="text-muted-foreground">File · </span>
                  <span className="font-medium">{data.fileName}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section scores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass mt-6 rounded-3xl p-6 sm:p-8"
        >
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <TrendingUp className="h-5 w-5 text-[var(--cyan)]" />
            Section breakdown
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {data.sections.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.06 }}
                className="rounded-2xl border border-border bg-card/40 p-4"
              >
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  {s.name}
                </div>
                <div className="mt-1 font-display text-2xl font-bold">{s.score}</div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.score}%` }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.06 }}
                    className="h-full rounded-full"
                    style={{
                      background:
                        s.score >= 75
                          ? "var(--cyan)"
                          : s.score >= 55
                            ? "var(--purple)"
                            : "var(--destructive)",
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills + Missing */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card delay={0.15} title="Detected skills" icon={<Tag className="h-5 w-5 text-[var(--cyan)]" />}>
            <div className="mt-4 flex flex-wrap gap-2">
              {data.detectedSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--cyan)]/30 bg-[var(--cyan)]/10 px-3 py-1 text-xs font-medium text-foreground"
                >
                  {s}
                </span>
              ))}
            </div>
          </Card>

          <Card
            delay={0.2}
            title="Missing keywords"
            icon={<AlertCircle className="h-5 w-5 text-[var(--purple)]" />}
          >
            <div className="mt-4 flex flex-wrap gap-2">
              {data.missingKeywords.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[var(--purple)]/40 bg-[var(--purple)]/10 px-3 py-1 text-xs font-medium"
                >
                  + {s}
                </span>
              ))}
            </div>
          </Card>
        </div>

        {/* Strengths + Improvements */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card
            delay={0.25}
            title="Strengths"
            icon={<CheckCircle2 className="h-5 w-5 text-[var(--cyan)]" />}
          >
            <ul className="mt-4 space-y-3">
              {data.strengths.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--cyan)]" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            delay={0.3}
            title="Improvement suggestions"
            icon={<Sparkles className="h-5 w-5 text-[var(--purple)]" />}
          >
            <ul className="mt-4 space-y-3">
              {data.improvements.map((s, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full gradient-hero-bg text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
      <Footer />
    </div>
  );
}

function Card({
  title,
  icon,
  children,
  delay = 0,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="glass rounded-3xl p-6 sm:p-7"
    >
      <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
        {icon}
        {title}
      </h3>
      {children}
    </motion.div>
  );
}
