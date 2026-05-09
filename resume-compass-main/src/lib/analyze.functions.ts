import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const analysisSchema = z.object({
  score: z.number().min(0).max(100),
  atsScore: z.number().min(0).max(100),
  summary: z.string(),
  detectedSkills: z.array(z.string()),
  missingKeywords: z.array(z.string()),
  strengths: z.array(z.string()),
  improvements: z.array(z.string()),
  sections: z.array(z.object({ name: z.string(), score: z.number().min(0).max(100) })),
});

export const analyzeResume = createServerFn({ method: "POST" })
  .inputValidator((data: { text: string; targetRole?: string }) => {
    if (!data?.text || typeof data.text !== "string") {
      throw new Error("Resume text required");
    }
    return {
      text: data.text.slice(0, 18000),
      targetRole: data.targetRole?.slice(0, 120) ?? "",
    };
  })
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) {
      return { ok: false as const, error: "AI service not configured" };
    }

    const system = `You are an expert technical recruiter and ATS specialist. Analyze the provided resume and respond ONLY via the provided tool. Be concrete, recruiter-grade and actionable. Score honestly: 90+ exceptional, 75-89 strong, 60-74 average, <60 needs work.`;

    const user = `Analyze this resume${data.targetRole ? ` for the role: ${data.targetRole}` : ""}.

RESUME:
"""
${data.text}
"""

Return:
- score: overall resume quality 0-100
- atsScore: ATS-friendliness 0-100 (formatting, keywords, structure)
- summary: 2-3 sentence professional summary of the candidate
- detectedSkills: 8-15 concrete skills/technologies found
- missingKeywords: 5-10 high-impact keywords this resume should add${data.targetRole ? ` for "${data.targetRole}"` : ""}
- strengths: 3-5 specific strengths
- improvements: 4-6 specific actionable suggestions
- sections: scores 0-100 for: "Impact", "Brevity", "Keywords", "Formatting", "Skills"`;

    try {
      const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
          tools: [
            {
              type: "function",
              function: {
                name: "submit_analysis",
                description: "Submit the structured resume analysis",
                parameters: {
                  type: "object",
                  properties: {
                    score: { type: "number" },
                    atsScore: { type: "number" },
                    summary: { type: "string" },
                    detectedSkills: { type: "array", items: { type: "string" } },
                    missingKeywords: { type: "array", items: { type: "string" } },
                    strengths: { type: "array", items: { type: "string" } },
                    improvements: { type: "array", items: { type: "string" } },
                    sections: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          name: { type: "string" },
                          score: { type: "number" },
                        },
                        required: ["name", "score"],
                      },
                    },
                  },
                  required: [
                    "score",
                    "atsScore",
                    "summary",
                    "detectedSkills",
                    "missingKeywords",
                    "strengths",
                    "improvements",
                    "sections",
                  ],
                },
              },
            },
          ],
          tool_choice: { type: "function", function: { name: "submit_analysis" } },
        }),
      });

      if (res.status === 429) {
        return { ok: false as const, error: "Rate limit reached. Please try again in a moment." };
      }
      if (res.status === 402) {
        return { ok: false as const, error: "AI credits exhausted. Add credits to continue." };
      }
      if (!res.ok) {
        const t = await res.text();
        console.error("AI gateway error:", res.status, t);
        return { ok: false as const, error: "AI analysis failed. Please try again." };
      }

      const json = await res.json();
      const call = json?.choices?.[0]?.message?.tool_calls?.[0];
      if (!call?.function?.arguments) {
        return { ok: false as const, error: "AI returned no analysis." };
      }
      const parsed = analysisSchema.safeParse(JSON.parse(call.function.arguments));
      if (!parsed.success) {
        console.error("Schema mismatch", parsed.error);
        return { ok: false as const, error: "AI returned malformed analysis." };
      }
      return { ok: true as const, analysis: parsed.data };
    } catch (e) {
      console.error("Analyze error:", e);
      return { ok: false as const, error: "Network error. Please try again." };
    }
  });
