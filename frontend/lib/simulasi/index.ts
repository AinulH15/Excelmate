import { BatchId, CaseStudy } from "./types";
import { BATCH_1_CASE_STUDIES } from "./batch-1";
import { BATCH_2_CASE_STUDIES } from "./batch-2";
import { BATCH_3_CASE_STUDIES } from "./batch-3";
import { BATCH_4_CASE_STUDIES } from "./batch-4";
import { BATCH_5_CASE_STUDIES } from "./batch-5";

export const ALL_CASE_STUDIES: CaseStudy[] = [
  ...BATCH_1_CASE_STUDIES,
  ...BATCH_2_CASE_STUDIES,
  ...BATCH_3_CASE_STUDIES,
  ...BATCH_4_CASE_STUDIES,
  ...BATCH_5_CASE_STUDIES,
];

export function getCaseStudyById(id: string): CaseStudy | undefined {
  return ALL_CASE_STUDIES.find(
    (item) => item.id.toUpperCase() === id.trim().toUpperCase()
  );
}

export function getCaseStudiesByBatch(batch: BatchId): CaseStudy[] {
  return ALL_CASE_STUDIES.filter((item) => item.batch === batch);
}

export * from "./types";