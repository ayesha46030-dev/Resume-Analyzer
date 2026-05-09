// Client-only resume text extraction utilities
import mammoth from "mammoth";

async function extractPdf(file: File): Promise<string> {
  // Lazy import — pdfjs is heavy and uses workers
  const pdfjs = await import("pdfjs-dist");
  // Use the bundled worker
  const workerSrc = (
    (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")) as { default: string }
  ).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;

  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  let text = "";
  for (let i = 1; i <= doc.numPages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    text += content.items.map((it: any) => it.str).join(" ") + "\n";
  }
  return text.replace(/\s+/g, " ").trim();
}

async function extractDocx(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer: buf });
  return result.value.replace(/\s+/g, " ").trim();
}

export async function extractResumeText(file: File): Promise<string> {
  const name = file.name.toLowerCase();
  if (name.endsWith(".pdf") || file.type === "application/pdf") {
    return extractPdf(file);
  }
  if (
    name.endsWith(".docx") ||
    file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return extractDocx(file);
  }
  if (name.endsWith(".txt") || file.type.startsWith("text/")) {
    return (await file.text()).replace(/\s+/g, " ").trim();
  }
  throw new Error("Unsupported file. Upload a PDF, DOCX, or TXT.");
}
