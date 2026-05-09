import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileText, X, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { extractResumeText } from "@/lib/extract.client";
import { analyzeResume } from "@/lib/analyze.functions";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload Resume — ResuAI" },
      { name: "description", content: "Upload your PDF or DOCX resume to get an instant AI analysis." },
    ],
  }),
  component: UploadPage,
});

function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [drag, setDrag] = useState(false);
  const [role, setRole] = useState("");
  const [busy, setBusy] = useState(false);
  const [stage, setStage] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const onPick = useCallback((f: File | null) => {
    if (!f) return;
    const ok = /\.(pdf|docx|txt)$/i.test(f.name);
    if (!ok) {
      toast.error("Please upload a PDF, DOCX, or TXT file.");
      return;
    }
    if (f.size > 5 * 1024 * 1024) {
      toast.error("File too large. Max 5MB.");
      return;
    }
    setFile(f);
  }, []);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDrag(false);
    onPick(e.dataTransfer.files?.[0] ?? null);
  };

  const onAnalyze = async () => {
    if (!file) return;
    setBusy(true);
    try {
      setStage("Extracting text from your resume…");
      const text = await extractResumeText(file);
      if (text.length < 80) {
        toast.error("We couldn't read enough text. Try a different file.");
        setBusy(false);
        return;
      }
      setStage("AI is analyzing your resume…");
      const res = await analyzeResume({ data: { text, targetRole: role } });
      if (!res.ok) {
        toast.error(res.error);
        setBusy(false);
        return;
      }
      const payload = {
        ...res.analysis,
        fileName: file.name,
        createdAt: new Date().toISOString(),
      };
      sessionStorage.setItem("resuai:lastAnalysis", JSON.stringify(payload));
      toast.success("Analysis ready!");
      navigate({ to: "/results" });
    } catch (e: any) {
      console.error(e);
      toast.error(e?.message ?? "Failed to analyze resume.");
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="mx-auto max-w-3xl px-4 py-12 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            Upload your <span className="gradient-text">resume</span>
          </h1>
          <p className="mt-3 text-muted-foreground">
            PDF, DOCX or TXT · max 5MB · processed privately in your session
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass mt-8 rounded-3xl p-6 sm:p-8"
        >
          <label
            onDragOver={(e) => {
              e.preventDefault();
              setDrag(true);
            }}
            onDragLeave={() => setDrag(false)}
            onDrop={onDrop}
            className={`relative flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-all ${
              drag
                ? "border-[var(--cyan)] bg-[var(--cyan)]/10 scale-[1.01]"
                : "border-border hover:border-[var(--purple)]/60 hover:bg-card/40"
            }`}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.docx,.txt,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="sr-only"
              onChange={(e) => onPick(e.target.files?.[0] ?? null)}
            />
            <motion.div
              animate={drag ? { y: -6 } : { y: 0 }}
              className="grid h-14 w-14 place-items-center rounded-2xl gradient-hero-bg shadow-glow"
            >
              <UploadCloud className="h-7 w-7 text-white" />
            </motion.div>
            <div>
              <div className="font-display text-base font-semibold">
                {drag ? "Drop it here" : "Drag & drop or click to upload"}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                We support PDF, DOCX and TXT
              </div>
            </div>
          </label>

          <AnimatePresence>
            {file && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-5 flex items-center justify-between rounded-2xl border border-border bg-card/60 p-4"
              >
                <div className="flex items-center gap-3 truncate">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--purple)]/15">
                    <FileText className="h-5 w-5 text-[var(--purple)]" />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">{file.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {(file.size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setFile(null)}
                  className="grid h-9 w-9 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Remove file"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-5">
            <label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Target role <span className="opacity-60">(optional)</span>
            </label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Senior Frontend Engineer"
              className="mt-2 w-full rounded-xl border border-border bg-card/60 px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--cyan)] focus:ring-2 focus:ring-[var(--cyan)]/20"
            />
          </div>

          <button
            disabled={!file || busy}
            onClick={onAnalyze}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl gradient-hero-bg px-6 py-4 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {stage || "Analyzing…"}
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Analyze Resume
              </>
            )}
          </button>
        </motion.div>
      </section>
      <Footer />
    </div>
  );
}
