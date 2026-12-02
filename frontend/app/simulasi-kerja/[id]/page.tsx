"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { ALL_CASE_STUDIES } from "@/lib/simulasi";
import { AnswerKeyEntry, StageMode } from "@/lib/simulasi/types";
import { SimulasiSpreadsheet } from "@/components/simulasi/SimulasiSpreadsheet";

type ChallengeCheckItem = {
  target: string;
  userInput: string;
  isCorrect: boolean;
  expectedFormula: string;
  expectedValueText: string;
  alternatives: string[];
};

function expandTargetCells(target: string): string[] {
  const parts = target
    .split(",")
    .map((p) => p.trim().toUpperCase())
    .filter(Boolean);
  const cells: string[] = [];

  for (const part of parts) {
    if (!part.includes(":")) {
      cells.push(part);
      continue;
    }
    const [start, end] = part.split(":");
    const matchStart = start.match(/^([A-Z]+)(\d+)$/);
    const matchEnd = end.match(/^([A-Z]+)(\d+)$/);
    if (!matchStart || !matchEnd) {
      cells.push(part);
      continue;
    }
    const colStart = matchStart[1].charCodeAt(0);
    const colEnd = matchEnd[1].charCodeAt(0);
    const rowStart = parseInt(matchStart[2], 10);
    const rowEnd = parseInt(matchEnd[2], 10);

    for (let r = rowStart; r <= rowEnd; r++) {
      for (let c = colStart; c <= colEnd; c++) {
        cells.push(`${String.fromCharCode(c)}${r}`);
      }
    }
  }

  return cells;
}

function normalizeFormula(raw: string): string {
  return raw
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "")
    .replace(/;/g, ",");
}

function getAlternativeFormulas(formula: string): string[] {
  const norm = normalizeFormula(formula);
  const alts: string[] = [];

  // Contoh alternatif sederhana jika memakai operator atau fungsi setara
  const sumMatch = norm.match(/^=SUM\(([A-Z]+\d+):([A-Z]+\d+)\)$/);
  if (sumMatch) {
    const [, a, b] = sumMatch;
    const colA = a.match(/^([A-Z]+)(\d+)$/);
    const colB = b.match(/^([A-Z]+)(\d+)$/);
    if (colA && colB && colA[1] === colB[1]) {
      const col = colA[1];
      const r1 = parseInt(colA[2], 10);
      const r2 = parseInt(colB[2], 10);
      if (r2 - r1 <= 4) {
        const items = [];
        for (let r = r1; r <= r2; r++) items.push(`${col}${r}`);
        alts.push(`=${items.join("+")}`);
      }
    }
  }

  const minusMatch = norm.match(/^=([A-Z]+\d+)-([A-Z]+\d+)$/);
  if (minusMatch) {
    alts.push(`=SUM(${minusMatch[1]},-${minusMatch[2]})`);
  }

  const ifMatch = norm.match(/^=IF\(([^,]+),([^,]+),([^)]+)\)$/);
  if (ifMatch) {
    const [, cond, tVal, fVal] = ifMatch;
    if (cond.includes(">=")) {
      const [lhs, rhs] = cond.split(">=");
      alts.push(`=IF(${lhs}<${rhs},${fVal},${tVal})`);
    } else if (cond.includes("<=")) {
      const [lhs, rhs] = cond.split("<=");
      alts.push(`=IF(${lhs}>${rhs},${fVal},${tVal})`);
    }
  }

  return alts;
}

function evaluateChallenge(
  answerKey: AnswerKeyEntry[],
  answers: Record<string, string>
): ChallengeCheckItem[] {
  const answerUpper: Record<string, string> = {};
  for (const [k, v] of Object.entries(answers)) {
    const cleanKey = k.replace(/^\d+-/, "").toUpperCase();
    answerUpper[cleanKey] = v;
  }

  return answerKey.map((entry) => {
    const cells = expandTargetCells(entry.target);
    const primaryNorm = normalizeFormula(entry.formula);
    const alternatives = getAlternativeFormulas(entry.formula);
    const validSet = new Set<string>([
      primaryNorm,
      ...alternatives.map((a) => normalizeFormula(a)),
    ]);

    const userInputsForEntry: string[] = [];
    let allMatch = cells.length > 0;

    cells.forEach((cellRef, idx) => {
      const rawVal = answerUpper[cellRef] ?? "";
      userInputsForEntry.push(`${cellRef}: ${rawVal || "(kosong)"}`);
      const normUser = normalizeFormula(rawVal);

      // Izinkan juga jika user mengetik angka eksak pada sel tunggal/array bila memang cocok
      const expectedArr = Array.isArray(entry.expectedValue)
        ? entry.expectedValue
        : [entry.expectedValue];
      const expectedNum = expectedArr[idx] ?? expectedArr[0];
      const matchesNumber =
        expectedNum !== undefined &&
        normUser !== "" &&
        !normUser.startsWith("=") &&
        String(expectedNum).toUpperCase() === normUser;

      if (!validSet.has(normUser) && !matchesNumber) {
        allMatch = false;
      }
    });

    const expectedValueText = Array.isArray(entry.expectedValue)
      ? entry.expectedValue.join(", ")
      : String(entry.expectedValue);

    return {
      target: entry.target,
      userInput: userInputsForEntry.join(" | "),
      isCorrect: allMatch,
      expectedFormula: entry.formula,
      expectedValueText,
      alternatives,
    };
  });
}

export default function DetailSimulasiKerjaPage() {
  const params = useParams<{ id: string }>();
  const caseId = decodeURIComponent(params?.id ?? "");

  const activeCase = useMemo(() => {
    return (
      ALL_CASE_STUDIES.find(
        (item) => item.id.toLowerCase() === caseId.toLowerCase()
      ) ?? ALL_CASE_STUDIES[0]
    );
  }, [caseId]);

  const [stageMode, setStageMode] = useState<StageMode>("guided");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeTaskIdx, setActiveTaskIdx] = useState<number>(0);
  const [showHintPanel, setShowHintPanel] = useState<boolean>(false);
  const [challengeResults, setChallengeResults] = useState<
    ChallengeCheckItem[] | null
  >(null);

  const activeStage =
    stageMode === "guided"
      ? activeCase?.guidedPractice
      : activeCase?.independentChallenge;

  const tasks = activeStage?.tasks ?? [];
  const currentTask = tasks[activeTaskIdx] ?? tasks[0];

  const handleCellChange = (cellKey: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [cellKey]: value,
    }));
    if (challengeResults) {
      setChallengeResults(null);
    }
  };

  const handleFinishChallenge = () => {
    if (!activeStage) return;
    const results = evaluateChallenge(activeStage.answerKey, answers);
    setChallengeResults(results);
  };

  if (!activeCase || !activeStage) {
    return (
      <div className="mx-auto max-w-xl rounded-3xl border-2 border-[#251B37] bg-[#FFF9F0] p-6 shadow-[4px_4px_0px_#251B37] space-y-4">
        <h1 className="text-lg font-black text-[#251B37]">
          Soal Latihan Tidak Ditemukan
        </h1>
        <Link
          href="/simulasi-kerja"
          className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#251B37] bg-[#FFCACA] px-4 py-2 text-xs font-extrabold text-[#251B37]"
        >
          <ArrowLeft size={14} />
          Kembali ke Daftar Latihan
        </Link>
      </div>
    );
  }

  const challengePromptText =
    activeStage.situation ||
    activeStage.finalInstruction ||
    "Selesaikan studi kasus pada tabel sesuai kebutuhan tugas.";

  return (
    <div className="space-y-4 sm:space-y-6 text-[#251B37]">
      {/* Header Latihan */}
      <section className="rounded-3xl border-2 border-[#251B37] bg-gradient-to-br from-[#FFF9F0] via-[#FDE8EC] to-[#FFCACA]/70 p-4 sm:p-6 shadow-[4px_4px_0px_#251B37] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/simulasi-kerja"
            className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#251B37] bg-white px-3 py-1.5 text-xs font-extrabold text-[#251B37] shadow-[2px_2px_0px_#251B37] hover:bg-[#FFF9F0] transition"
          >
            <ArrowLeft size={14} />
            Daftar Latihan
          </Link>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-[#251B37] bg-white px-2.5 py-0.5 text-[11px] font-extrabold">
              {activeCase.id} • {activeCase.difficulty}
            </span>
            {activeCase.allowedFormulas.map((fn) => (
              <span
                key={fn}
                className="rounded-full border border-[#251B37] bg-[#FFF9F0] px-2 py-0.5 font-mono text-[11px] font-bold"
              >
                {fn}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-wide text-[#251B37]/75">
              <Sparkles size={13} />
              {activeCase.category} • {activeCase.batch}
            </p>
            <h1 className="text-lg sm:text-2xl font-black leading-snug text-[#251B37]">
              {activeCase.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setStageMode("guided");
                setActiveTaskIdx(0);
                setShowHintPanel(false);
                setChallengeResults(null);
              }}
              className={`rounded-xl border-2 border-[#251B37] px-3 py-1.5 text-xs font-extrabold transition ${
                stageMode === "guided"
                  ? "bg-[#251B37] text-[#FFF9F0] shadow-[2px_2px_0px_#FFCACA]"
                  : "bg-white text-[#251B37] hover:bg-[#FFF9F0]"
              }`}
            >
              Latihan Terbimbing
            </button>

            <button
              type="button"
              onClick={() => {
                setStageMode("challenge");
                setActiveTaskIdx(0);
                setShowHintPanel(false);
                setChallengeResults(null);
              }}
              className={`rounded-xl border-2 border-[#251B37] px-3 py-1.5 text-xs font-extrabold transition ${
                stageMode === "challenge"
                  ? "bg-[#251B37] text-[#FFF9F0] shadow-[2px_2px_0px_#FFCACA]"
                  : "bg-white text-[#251B37] hover:bg-[#FFF9F0]"
              }`}
            >
              Tantangan Mandiri
            </button>

            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setShowHintPanel(false);
                setChallengeResults(null);
              }}
              className="inline-flex items-center gap-1 rounded-xl border-2 border-[#251B37] bg-white px-3 py-1.5 text-xs font-extrabold text-[#251B37] hover:bg-[#FFCACA]/50 transition"
            >
              <RotateCcw size={13} />
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Grid Ruang Kerja */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Panel Kiri: Soal Terbimbing / Tantangan Mandiri */}
        <aside className="lg:col-span-5 space-y-3.5">
          {stageMode === "guided" ? (
            <>
              <div className="rounded-3xl border-2 border-[#251B37] bg-[#FFF9F0] p-4 shadow-[4px_4px_0px_#251B37] space-y-2.5">
                <h2 className="text-sm sm:text-base font-black text-[#251B37]">
                  {activeStage.jobTitle}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-[#251B37]/90">
                  {activeStage.situation}
                </p>
                <div className="rounded-2xl border border-[#251B37]/25 bg-[#FFCACA]/35 px-3 py-2 text-xs">
                  <span className="font-black">Target Latihan: </span>
                  <span>{activeStage.goal}</span>
                </div>
              </div>

              {currentTask && (
                <div className="rounded-3xl border-2 border-[#251B37] bg-white p-4 shadow-[4px_4px_0px_#251B37] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {tasks.map((t, idx) => (
                        <button
                          key={t.taskNumber}
                          type="button"
                          onClick={() => setActiveTaskIdx(idx)}
                          className={`rounded-xl border border-[#251B37] px-2.5 py-1 text-xs font-extrabold transition ${
                            idx === activeTaskIdx
                              ? "bg-[#FFCACA] text-[#251B37]"
                              : "bg-[#FFF9F0] text-[#251B37]/75 hover:bg-[#F7F1E8]"
                          }`}
                        >
                          Soal {t.taskNumber}
                        </button>
                      ))}
                    </div>

                    <span className="rounded-lg border border-[#251B37] bg-[#F7F1E8] px-2 py-0.5 font-mono text-[11px] font-bold">
                      Sel {currentTask.targetRange}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-sm sm:text-base font-black text-[#251B37]">
                      {currentTask.title}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {currentTask.instruction}
                    </p>
                    <p className="text-xs text-[#251B37]/75">
                      <span className="font-bold">Sumber data: </span>
                      {currentTask.availableData}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#251B37]/20 bg-[#FFF9F0] p-3 text-xs space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Lightbulb size={14} className="text-[#251B37]" />
                      <span className="font-bold">Pola rumus:</span>
                      <code className="rounded-md border border-[#251B37]/25 bg-[#FFCACA]/45 px-2 py-0.5 font-mono font-bold">
                        {currentTask.exampleFormula}
                      </code>
                    </div>
                    <p className="text-[#251B37]/85">{currentTask.tip}</p>
                  </div>

                  {tasks.length > 1 && (
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        disabled={activeTaskIdx === 0}
                        onClick={() =>
                          setActiveTaskIdx((i) => Math.max(0, i - 1))
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-[#251B37] bg-[#FFF9F0] px-3 py-1.5 text-xs font-extrabold disabled:opacity-40"
                      >
                        <ChevronLeft size={14} />
                        Sebelumnya
                      </button>
                      <button
                        type="button"
                        disabled={activeTaskIdx === tasks.length - 1}
                        onClick={() =>
                          setActiveTaskIdx((i) =>
                            Math.min(tasks.length - 1, i + 1)
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-[#251B37] bg-[#FFCACA] px-3 py-1.5 text-xs font-extrabold disabled:opacity-40"
                      >
                        Soal Berikutnya
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="rounded-2xl border border-[#251B37]/30 bg-[#F7F1E8] p-3 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setShowHintPanel((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-extrabold text-[#251B37]/85 hover:text-[#251B37]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <HelpCircle size={14} />
                    {showHintPanel
                      ? "Tutup Pembahasan Latihan"
                      : "Buntu? Lihat Pembahasan & Cek Hasil"}
                  </span>
                  <span>{showHintPanel ? "▲" : "▼"}</span>
                </button>

                {showHintPanel && (
                  <div className="space-y-2 pt-1 text-xs">
                    {activeStage.answerKey.map((entry, i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-[#251B37]/20 bg-white p-2.5 space-y-1"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-black">Target {entry.target}</span>
                          <code className="rounded bg-[#FFCACA]/50 px-2 py-0.5 font-mono font-bold">
                            {entry.formula}
                          </code>
                        </div>
                        <p className="text-[#251B37]/80">
                          Hasil benar:{" "}
                          {Array.isArray(entry.expectedValue)
                            ? entry.expectedValue.join(", ")
                            : String(entry.expectedValue)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Mode Tantangan Mandiri: Hanya cerita permintaan tanpa instruksi rumus */
            <div className="rounded-3xl border-2 border-[#251B37] bg-white p-4 sm:p-5 shadow-[4px_4px_0px_#251B37] space-y-4">
              <div className="space-y-1.5">
                <span className="inline-block rounded-full border border-[#251B37] bg-[#FFCACA] px-2.5 py-0.5 text-[11px] font-extrabold">
                  Tantangan Mandiri
                </span>
                <h2 className="text-base sm:text-lg font-black text-[#251B37]">
                  {activeStage.jobTitle}
                </h2>
              </div>

              <div className="rounded-2xl border border-[#251B37]/20 bg-[#FFF9F0] p-3.5 text-xs sm:text-sm leading-relaxed text-[#251B37]">
                {challengePromptText}
              </div>

              <button
                type="button"
                onClick={handleFinishChallenge}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-[#251B37] bg-[#251B37] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-[#FFF9F0] shadow-[3px_3px_0px_#FFCACA] hover:opacity-95 transition"
              >
                <CheckCircle2 size={16} />
                Selesai
              </button>

              {challengeResults && (
                <div className="space-y-2.5 pt-1">
                  {challengeResults.map((res, idx) => (
                    <div
                      key={idx}
                      className={`rounded-2xl border-2 p-3 text-xs space-y-1.5 ${
                        res.isCorrect
                          ? "border-[#251B37] bg-[#FFF9F0]"
                          : "border-[#251B37] bg-[#FFCACA]/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-black">
                          Bagian {res.target}
                        </span>
                        {res.isCorrect ? (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#251B37] bg-white px-2.5 py-0.5 text-[11px] font-black text-[#251B37]">
                            <CheckCircle2 size={12} />
                            Benar
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[#251B37] bg-white px-2.5 py-0.5 text-[11px] font-black text-[#251B37]">
                            <XCircle size={12} />
                            Salah
                          </span>
                        )}
                      </div>

                      <p className="text-[#251B37]/80">
                        Isianmu:{" "}
                        <span className="font-mono font-semibold">
                          {res.userInput}
                        </span>
                      </p>

                      {res.isCorrect ? (
                        res.alternatives.length > 0 && (
                          <p className="text-[#251B37]/85">
                            Alternatif rumus lain:{" "}
                            <code className="rounded bg-white px-1.5 py-0.5 font-mono font-bold">
                              {res.alternatives.join(" atau ")}
                            </code>
                          </p>
                        )
                      ) : (
                        <div className="rounded-xl border border-[#251B37]/25 bg-white p-2.5 space-y-1">
                          <p className="font-bold text-[#251B37]">
                            Jawaban benar:{" "}
                            <code className="rounded bg-[#FFCACA]/55 px-1.5 py-0.5 font-mono font-bold">
                              {res.expectedFormula}
                            </code>
                          </p>
                          <p className="text-[#251B37]/80">
                            Hasil yang diharapkan: {res.expectedValueText}
                          </p>
                          {res.alternatives.length > 0 && (
                            <p className="text-[#251B37]/80">
                              Alternatif lain:{" "}
                              <code className="rounded bg-[#FFF9F0] px-1.5 py-0.5 font-mono font-semibold">
                                {res.alternatives.join(" atau ")}
                              </code>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </aside>

        {/* Kolom Spreadsheet */}
        <section className="lg:col-span-7 min-w-0">
          <div className="w-full overflow-x-auto rounded-3xl">
            <div className="min-w-[540px] space-y-4">
              {activeStage.tables.map((table, idx) => (
                <SimulasiSpreadsheet
                  key={`${activeCase.id}-${stageMode}-${idx}`}
                  table={table}
                  tableIndex={idx}
                  answers={answers}
                  onCellChange={handleCellChange}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}