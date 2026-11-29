"use client";

import React, { useMemo, useState } from "react";
import { ALL_CASE_STUDIES } from "@/lib/simulasi";
import { StageMode } from "@/lib/simulasi/types";
import { CaseStudyCard } from "@/components/simulasi/CaseStudyCard";
import { SimulasiSpreadsheet } from "@/components/simulasi/SimulasiSpreadsheet";

export default function SimulasiKerjaPage() {
  const [selectedId, setSelectedId] = useState<string>(
    ALL_CASE_STUDIES[0]?.id ?? "SC-21"
  );
  const [stageMode, setStageMode] = useState<StageMode>("guided");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);

  const activeCase = useMemo(() => {
    return (
      ALL_CASE_STUDIES.find((item) => item.id === selectedId) ??
      ALL_CASE_STUDIES[0]
    );
  }, [selectedId]);

  const activeStage =
    stageMode === "guided"
      ? activeCase?.guidedPractice
      : activeCase?.independentChallenge;

  const handleCellChange = (cellKey: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [cellKey]: value,
    }));
  };

  const handleSelectCase = (id: string) => {
    setSelectedId(id);
    setStageMode("guided");
    setShowAnswerKey(false);
  };

  const handleResetAnswers = () => {
    setAnswers({});
    setShowAnswerKey(false);
  };

  if (!activeCase || !activeStage) {
    return (
      <main className="min-h-screen bg-[#FFF9F0] p-6 text-[#171717]">
        <div className="mx-auto max-w-4xl rounded-2xl border-2 border-[#171717] bg-pink p-6 shadow-[5px_5px_0px_#171717]">
          <h1 className="text-xl font-black">Data Studi Kasus Belum Tersedia</h1>
          <p className="mt-2 text-sm">
            Pastikan file batch di <code>lib/simulasi/</code> sudah terisi.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9F0] px-4 py-6 sm:px-6 lg:px-8 text-[#171717]">
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Header Utama */}
        <section className="rounded-2xl border-2 border-[#171717] bg-[#A8D5BA] p-5 sm:p-6 shadow-[6px_6px_0px_#171717]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block rounded-lg border-2 border-[#171717] bg-[#FFF9F0] px-3 py-0.5 text-xs font-black uppercase">
                ExcelMate • Simulasi Kerja Excel
              </span>
              <h1 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-[#171717]">
                {activeCase.id}: {activeCase.title}
              </h1>
              <p className="mt-1 text-xs sm:text-sm font-bold text-[#251B37]">
                {activeCase.category} • {activeCase.batch} • {ALL_CASE_STUDIES.length} Studi Kasus Dimuat
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStageMode("guided")}
                className={`rounded-xl border-2 border-[#171717] px-4 py-2 text-xs sm:text-sm font-black transition-all ${
                  stageMode === "guided"
                    ? "bg-[#217346] text-[#FFF9F0] shadow-[3px_3px_0px_#171717]"
                    : "bg-[#FFF9F0] text-[#171717] hover:bg-pink"
                }`}
              >
                Guided Practice
              </button>
              <button
                type="button"
                onClick={() => setStageMode("challenge")}
                className={`rounded-xl border-2 border-[#171717] px-4 py-2 text-xs sm:text-sm font-black transition-all ${
                  stageMode === "challenge"
                    ? "bg-[#251B37] text-[#FFF9F0] shadow-[3px_3px_0px_#171717]"
                    : "bg-[#FFF9F0] text-[#171717] hover:bg-pink"
                }`}
              >
                Independent Challenge
              </button>
              <button
                type="button"
                onClick={handleResetAnswers}
                className="rounded-xl border-2 border-[#171717] bg-white px-3.5 py-2 text-xs sm:text-sm font-black text-[#171717] shadow-[3px_3px_0px_#171717] hover:bg-pink/50"
              >
                Reset Isian
              </button>
            </div>
          </div>
        </section>

        {/* Pemilih Studi Kasus Ringkas */}
        <section className="rounded-2xl border-2 border-[#171717] bg-white p-4 shadow-[4px_4px_0px_#171717]">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="text-xs font-black uppercase tracking-wider text-[#251B37]">
              Pilih Studi Kasus
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {activeCase.allowedFormulas.map((fn) => (
                <span
                  key={fn}
                  className="rounded-md border border-[#171717] bg-[#FFF9F0] px-2 py-0.5 font-mono text-xs font-bold"
                >
                  {fn}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ALL_CASE_STUDIES.map((item) => (
              <CaseStudyCard
                key={item.id}
                caseStudy={item}
                isSelected={item.id === activeCase.id}
                onSelect={handleSelectCase}
              />
            ))}
          </div>
        </section>

        {/* Layout Utama: Cerita & Soal di Samping + Grid Excel di Kanan */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Kolom Samping: Cerita / Kondisi & Daftar Soal */}
          <aside className="lg:col-span-5 space-y-4">
            {/* Kartu Cerita / Kondisi */}
            <div className="rounded-2xl border-2 border-[#171717] bg-white p-5 shadow-[5px_5px_0px_#171717] space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg border-2 border-[#171717] bg-[#A8D5BA] px-2.5 py-0.5 text-xs font-black">
                  {stageMode === "guided"
                    ? "Cerita & Panduan"
                    : "Cerita Tantangan"}
                </span>
                <span className="rounded-lg border-2 border-[#171717] bg-pink px-2.5 py-0.5 text-xs font-black">
                  {activeCase.difficulty}
                </span>
              </div>

              <h2 className="text-lg font-black text-[#171717] leading-snug">
                {activeStage.jobTitle}
              </h2>

              <div className="rounded-xl border-2 border-[#171717] bg-[#FFF9F0] p-3.5 space-y-1.5">
                <p className="text-xs font-black uppercase tracking-wide text-[#217346]">
                  Kondisi di Lapangan
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#171717]">
                  {activeStage.situation}
                </p>
              </div>

              <div className="rounded-xl border-2 border-[#171717] bg-[#A8D5BA]/30 p-3 text-xs sm:text-sm">
                <span className="font-black">Target Akhir: </span>
                <span>{activeStage.goal}</span>
              </div>
            </div>

            {/* Daftar Soal (Guided Practice) */}
            {stageMode === "guided" && activeStage.tasks && (
              <div className="space-y-3">
                <h3 className="text-sm font-black uppercase tracking-wide px-1">
                  Soal Latihan ({activeStage.tasks.length} Langkah)
                </h3>

                {activeStage.tasks.map((task) => (
                  <div
                    key={task.taskNumber}
                    className="rounded-2xl border-2 border-[#171717] bg-[#FFF9F0] p-4 shadow-[4px_4px_0px_#171717] space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-black text-[#171717]">
                        Soal {task.taskNumber}: {task.title}
                      </span>
                      <span className="shrink-0 rounded-md border border-[#171717] bg-[#A8D5BA] px-2 py-0.5 font-mono text-xs font-extrabold">
                        {task.targetRange}
                      </span>
                    </div>

                    <div className="space-y-1.5 text-xs sm:text-sm text-[#171717]">
                      <p>
                        <span className="font-black text-[#217346]">
                          Maunya apa &amp; yang dibuat:{" "}
                        </span>
                        {task.instruction}
                      </p>
                      <p className="text-xs text-[#171717]/85">
                        <span className="font-bold">Data tersedia: </span>
                        {task.availableData}
                      </p>
                      <p className="text-xs text-[#171717]/85">
                        <span className="font-bold">Alasan: </span>
                        {task.rationale}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#171717] bg-white px-3 py-2 text-xs space-y-1">
                      <div>
                        <span className="font-bold text-[#251B37]">
                          Contoh rumus:{" "}
                        </span>
                        <code className="rounded bg-[#A8D5BA]/45 px-1.5 py-0.5 font-mono font-bold text-[#171717]">
                          {task.exampleFormula}
                        </code>
                      </div>
                      <p className="font-semibold text-[#217346]">
                        Tips: {task.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Soal Utama (Independent Challenge) */}
            {stageMode === "challenge" && activeStage.finalInstruction && (
              <div className="rounded-2xl border-2 border-[#171717] bg-pink/45 p-4 shadow-[4px_4px_0px_#171717] space-y-2">
                <h3 className="text-sm font-black uppercase text-[#171717]">
                  Soal Tantangan Mandiri
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#171717]">
                  {activeStage.finalInstruction}
                </p>
              </div>
            )}

            {/* Tombol & Panel Kunci Jawaban */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => setShowAnswerKey((prev) => !prev)}
                className="w-full rounded-xl border-2 border-[#171717] bg-[#251B37] px-4 py-2.5 text-xs sm:text-sm font-black text-[#FFF9F0] shadow-[4px_4px_0px_#171717] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-transform"
              >
                {showAnswerKey
                  ? "Sembunyikan Kunci Jawaban"
                  : "Cek / Lihat Kunci Jawaban"}
              </button>

              {showAnswerKey && (
                <div className="rounded-2xl border-2 border-[#171717] bg-white p-4 shadow-[5px_5px_0px_#171717] space-y-2">
                  <h3 className="text-xs font-black uppercase text-[#217346]">
                    Kunci Jawaban (
                    {stageMode === "guided"
                      ? "Guided Practice"
                      : "Independent Challenge"}
                    )
                  </h3>
                  <div className="space-y-1.5 text-xs">
                    {activeStage.answerKey.map((entry, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-[#171717] bg-[#FFF9F0] p-2.5 space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-black text-[#171717]">
                            {entry.target}
                          </span>
                          <code className="rounded bg-[#A8D5BA]/50 px-2 py-0.5 font-mono font-bold text-[#171717]">
                            {entry.formula}
                          </code>
                        </div>
                        <p className="font-semibold text-[#251B37]">
                          Hasil:{" "}
                          {Array.isArray(entry.expectedValue)
                            ? entry.expectedValue.join(", ")
                            : String(entry.expectedValue)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Kolom Kanan: Grid Spreadsheet Bergaya Excel */}
          <section className="lg:col-span-7 space-y-4">
            {activeStage.tables.map((table, idx) => (
              <SimulasiSpreadsheet
                key={`${activeCase.id}-${stageMode}-${idx}`}
                table={table}
                tableIndex={idx}
                answers={answers}
                onCellChange={handleCellChange}
              />
            ))}
          </section>
        </div>
      </div>
    </main>
  );
}