export type FormData = {
  semester: string;
  languages: string[];
  coreSubjects: string[];
  toolsAndDocs: string[];
  domain: string;
  careerGoal: string;
  focus: string;
  timeCommitment: string;
  englishProficiency: string;
};

export type CareerResult = {
  career: string;
  probability: number;
};

export type ToggleCategory = "languages" | "coreSubjects" | "toolsAndDocs";
