import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Upload,
  Brain,
  Target,
  Zap,
  ShieldCheck,
  FileSearch,
  Wand2,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import heroImg from "@/assets/hero-resume.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const features = [
  {
    icon: Target,
    title: "ATS-Friendly Score",
    desc: "Know exactly how well your resume passes automated screening systems.",
  },
  {
    icon: FileSearch,
    title: "Skills Detection",
    desc: "AI extracts every concrete skill and benchmarks it against your target role.",
  },
  {
    icon: Wand2,
    title: "Smart Suggestions",
    desc: "Recruiter-grade improvements, line by line — no fluff.",
  },
  {
    icon: ShieldCheck,
    title: "Private by Default",
    desc: "Resumes are processed in-session. Nothing is stored, nothing is shared.",
  },
  {
    icon: Brain,
    title: "Context-Aware AI",
    desc: "Understands seniority, industry and tone — not just keyword matching.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    desc: "Drag, drop, analyze. Full report in under 15 seconds.",
  },
];

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:pt-20 lg:grid-cols-2 lg:pb-24 lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--cyan)] shadow-glow" />
              Powered by Lovable AI
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] sm:text-5xl lg:text-6xl">
              Improve Your Resume with{" "}
              <span className="gradient-text">AI-Powered Analysis</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0 mx-auto">
              Upload your resume and instantly get an honest ATS score, missing keywords,
              and concrete recruiter-grade suggestions to land more interviews.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                to="/upload"
                className="group inline-flex items-center gap-2 rounded-2xl gradient-hero-bg px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
              >
                <Upload className="h-4 w-4" />
                Analyze My Resume
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-2xl border border-border bg-card/60 px-6 py-3.5 text-sm font-semibold backdrop-blur transition-colors hover:bg-card"
              >
                See features
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--cyan)]" /> No sign-up needed
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="h-3.5 w-3.5 text-[var(--cyan)]" /> Results in seconds
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative"
          >
            <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-tr from-[var(--purple)]/30 via-transparent to-[var(--cyan)]/30 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-3xl p-3 animate-float">
              <img
                src={heroImg}
                alt="AI analyzing a resume"
                width={1024}
                height={1024}
                className="rounded-2xl"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="glass absolute -left-4 bottom-6 hidden rounded-2xl px-4 py-3 sm:block"
            >
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
                ATS Score
              </div>
              <div className="font-display text-2xl font-bold gradient-text">87/100</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="glass absolute -right-2 top-6 hidden rounded-2xl px-4 py-3 sm:block"
            >
              <div className="flex items-center gap-2 text-xs">
                <Brain className="h-4 w-4 text-[var(--cyan)]" />
                <span className="text-muted-foreground">12 skills detected</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Everything a recruiter looks for
          </h2>
          <p className="mt-3 text-muted-foreground">
            Six instant signals to make your resume stand out — no guesswork.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.06 }}
              className="glass group rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-xl gradient-hero-bg shadow-glow">
                <f.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-display text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass relative overflow-hidden rounded-3xl p-10 text-center sm:p-14"
        >
          <div className="absolute inset-0 -z-10 opacity-40 [background:var(--gradient-aurora)]" />
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Ready to land your next interview?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Drop your resume and get a precise, AI-generated improvement plan in under a minute.
          </p>
          <Link
            to="/upload"
            className="mt-7 inline-flex items-center gap-2 rounded-2xl gradient-hero-bg px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
          >
            Analyze My Resume <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
