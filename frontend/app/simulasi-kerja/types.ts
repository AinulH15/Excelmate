export type DifficultyLevel = "Pemula" | "Menengah" | "Lanjutan";

export type BatchId = "Batch 1" | "Batch 2" | "Batch 3" | "Batch 4" | "Batch 5";

export type StageMode = "guided" | "challenge";

export interface GridTableData {
  title: string;
  headers: string[];
  rows: (string | number)[][];
  startRowNumber?: number;
}

export interface GuidedTask {
  taskNumber: number;
  title: string;
  targetRange: string;
  instruction: string;
  availableData: string;
  concepts: string[];
  exampleFormula: string;
  expectedOutput: string;
  rationale: string;
  tip: string;
}

export interface AnswerKeyEntry {
  target: string;
  formula: string;
  expectedValue: string | number | (string | number)[];
  notes?: string;
}

export interface PracticeStage {
  jobTitle: string;
  situation: string;
  goal: string;
  tables: GridTableData[];
  definitionNote?: string;
  tasks?: GuidedTask[];
  finalInstruction?: string;
  acceptanceCriteria: string[];
  answerKey: AnswerKeyEntry[];
  commonMistakes: string[];
}

export interface CaseStudy {
  id: string;
  batch: BatchId;
  title: string;
  category: string;
  difficulty: DifficultyLevel;
  jobDescription: string;
  learningObjectives: string[];
  competencies: string[];
  allowedFormulas: string[];
  guidedPractice: PracticeStage;
  independentChallenge: PracticeStage;
}