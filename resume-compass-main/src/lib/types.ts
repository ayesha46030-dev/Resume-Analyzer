export type Analysis = {
  fileName: string;
  score: number;
  atsScore: number;
  summary: string;
  detectedSkills: string[];
  missingKeywords: string[];
  strengths: string[];
  improvements: string[];
  sections: { name: string; score: number }[];
  createdAt: string;
};
