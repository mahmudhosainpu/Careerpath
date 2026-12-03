import model from "./career_model.json";

export type StudentInput = {
  semester: string;
  domain: string;
  career_goal: string;
  focus: string;
  time_commitment: string;
  english_proficiency: string;
  languages: string[];
  core_subjects: string[];
  tools_and_docs: string[];
};

export type Prediction = { career: string; probability: number };

const SINGLE_COLS = [
  "semester",
  "domain",
  "career_goal",
  "focus",
  "time_commitment",
  "english_proficiency",
] as const;
const MULTI_COLS = ["languages", "core_subjects", "tools_and_docs"] as const;

const featureIndex = new Map<string, number>(
  (model.features as string[]).map((name, i) => [name, i])
);

export function predictTop3(student: StudentInput, topK = 3): Prediction[] {
  // 1) ছাত্রের উত্তরকে 0/1 সংখ্যার তালিকায় বদলানো (Colab এর get_dummies এর মতো)
  const x = new Array<number>(model.features.length).fill(0);
  const unknown: string[] = [];

  for (const col of SINGLE_COLS) {
    const key = `${col}_${student[col]}`;
    const idx = featureIndex.get(key);
    if (idx === undefined) unknown.push(key);
    else x[idx] = 1;
  }
  for (const col of MULTI_COLS) {
    for (const item of student[col] ?? []) {
      const key = `${col}__${item}`;
      const idx = featureIndex.get(key);
      if (idx === undefined) unknown.push(key);
      else x[idx] = 1;
    }
  }
  if (unknown.length > 0) {
    throw new Error(`Unknown option value: ${unknown.join(" | ")}`);
  }

  // 2) প্রতিটি ক্যারিয়ারের স্কোর = coef · x + intercept
  const scores = (model.coef as number[][]).map(
    (row, c) => row.reduce((sum, w, i) => sum + w * x[i], 0) + model.intercept[c]
  );

  // 3) softmax দিয়ে স্কোরকে শতাংশে বদলানো
  const max = Math.max(...scores);
  const exps = scores.map((s) => Math.exp(s - max));
  const total = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / total);

  return probs
    .map((p, i) => ({
      career: (model.classes as string[])[i],
      probability: Math.round(p * 1000) / 10,
    }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, topK);
}
