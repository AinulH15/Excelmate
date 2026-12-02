"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, BookOpen, ChevronRight, RotateCcw } from "lucide-react";
import { ALL_CASE_STUDIES } from "@/lib/simulasi";
import { CaseStudy, DifficultyLevel } from "@/lib/simulasi/types";

const difficultyBadge: Record<DifficultyLevel, string> = {
  Pemula: "bg-[#A8D5BA] text-[#171717]",
  Menengah: "bg-pink text-[#171717]",
  Lanjutan: "bg-[#251B37] text-[#FFF9F0]",
};

export default function SimulasiKerjaCatalogPage() {
  const [query, setQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<
    "Semua" | DifficultyLevel
  >("Semua");

  const filteredCases = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CASE_STUDIES.filter((item) => {
      const matchesLevel =
        selectedDifficulty === "Semua" || item.difficulty === selectedDifficulty;

      if (!matchesLevel) return false;
      if (!q) return true;

      const haystack = [
        item.id,
        item.title,
        item.category,
        item.batch,
        item.difficulty,
        item.jobDescription,
        ...item.allowedFormulas,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [query, selectedDifficulty]);

  const groupedByCategory = useMemo(() => {
    const map = new Map<string, CaseStudy[]>();
    for (const item of filteredCases) {
      const existing = map.get(item.category) ?? [];
      existing.push(item);
      map.set(item.category, existing);
    }
    return Array.from(map.entries());
  }, [filteredCases]);

  return (
    <main className="min-h-screen bg-[#FFF9F0] px-4 py-8 sm:px-6 lg:px-8 text-[#171717]">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Banner Judul ala Kurikulum Materi */}
        <section className="rounded-2xl border-2 border-[#171717] bg-[#DDD6FE] px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[6px_6px_0px_#171717]">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#171717]">
            Simulasi Kerja ExcelMate
          </h1>
          <p className="mt-2.5 text-sm sm:text-base font-medium text-[#171717]/85">
            {ALL_CASE_STUDIES.length} Studi kasus berbasis kondisi kerja nyata — pilih dan mulai dari mana saja.
          </p>
        </section>

        {/* Kotak Pencarian di Tengah */}
        <section className="mx-auto max-w-xl space-y-3">
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#171717]/60"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari studi kasus (misal: SUM, IF, penjualan, KPI)..."
              className="w-full rounded-xl border-2 border-[#171717] bg-white py-3 pl-11 pr-4 text-sm font-medium text-[#171717] shadow-[4px_4px_0px_#171717] placeholder:text-[#171717]/45 focus:outline-none focus:bg-[#A8D5BA]/20"
            />
          </div>

          {/* Filter Level Ringkas */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {(["Semua", "Pemula", "Menengah", "Lanjutan"] as const).map(
              (level) => {
                const active = selectedDifficulty === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setSelectedDifficulty(level)}
                    className={`rounded-lg border-2 border-[#171717] px-3 py-1 text-xs font-black transition-all ${
                      active
                        ? "bg-[#217346] text-[#FFF9F0] shadow-[2px_2px_0px_#171717]"
                        : "bg-white text-[#171717] hover:bg-pink/40"
                    }`}
                  >
                    {level}
                  </button>
                );
              }
            )}
          </div>
        </section>

        {/* Daftar Kelompok Studi Kasus */}
        {groupedByCategory.length === 0 ? (
          <div className="rounded-2xl border-2 border-[#171717] bg-white p-8 text-center shadow-[5px_5px_0px_#171717] space-y-3">
            <p className="text-base font-black">
              Studi kasus tidak ditemukan
            </p>
            <p className="text-sm text-[#171717]/75">
              Coba kata kunci lain atau reset filter pencarian.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedDifficulty("Semua");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#171717] bg-[#A8D5BA] px-4 py-2 text-xs font-black shadow-[3px_3px_0px_#171717]"
            >
              <RotateCcw size={14} />
              Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="space-y-9">
            {groupedByCategory.map(([categoryName, items]) => (
              <section key={categoryName} className="space-y-4">
                <div className="flex items-center gap-2.5 border-b-2 border-[#171717]/20 pb-2.5">
                  <BookOpen size={20} className="text-[#171717]" />
                  <h2 className="text-xl font-black text-[#171717]">
                    {categoryName}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-2xl border-2 border-[#171717] bg-white p-5 shadow-[5px_5px_0px_#171717]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span className="rounded-lg border-2 border-[#171717] bg-[#FEF08A] px-2.5 py-0.5 text-xs font-black text-[#171717]">
                            {item.id}
                          </span>
                          <span
                            className={`rounded-lg border-2 border-[#171717] px-2.5 py-0.5 text-xs font-extrabold ${
                              difficultyBadge[item.difficulty]
                            }`}
                          >
                            {item.difficulty}
                          </span>
                        </div>

                        <h3 className="text-lg font-black text-[#171717] leading-snug">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#171717]/80 line-clamp-2">
                          {item.jobDescription}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.allowedFormulas.map((fn) => (
                            <span
                              key={fn}
                              className="rounded border border-[#171717] bg-[#FFF9F0] px-2 py-0.5 font-mono text-[11px] font-bold text-[#251B37]"
                            >
                              {fn}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={`/simulasi-kerja/${item.id}`}
                        className="mt-5 flex w-full items-center justify-center gap-1 rounded-xl border-2 border-[#171717] bg-[#BAE6FD] py-2.5 text-sm font-black text-[#171717] shadow-[3px_3px_0px_#171717] transition-all hover:bg-[#A8D5BA] hover:-translate-x-0.5 hover:-translate-y-0.5"
                      >
                        <span>Mulai Simulasi</span>
                        <ChevronRight size={16} />
                      </Link>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}