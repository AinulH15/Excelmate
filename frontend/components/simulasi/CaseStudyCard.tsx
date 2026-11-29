"use client";

import React from "react";
import { CaseStudy, DifficultyLevel } from "@/lib/simulasi/types";

const difficultyBadgeClass: Record<DifficultyLevel, string> = {
  Pemula: "bg-[#A8D5BA] text-[#171717]",
  Menengah: "bg-pink text-[#171717]",
  Lanjutan: "bg-[#251B37] text-[#FFF9F0]",
};

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function CaseStudyCard({
  caseStudy,
  isSelected,
  onSelect,
}: CaseStudyCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(caseStudy.id)}
      className={`w-full text-left rounded-2xl border-2 border-[#171717] p-4 transition-all duration-150 ${
        isSelected
          ? "bg-[#A8D5BA] shadow-[5px_5px_0px_#171717] -translate-x-0.5 -translate-y-0.5"
          : "bg-[#FFF9F0] shadow-[4px_4px_0px_#171717] hover:bg-pink/35 hover:-translate-x-0.5 hover:-translate-y-0.5"
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center rounded-lg border-2 border-[#171717] bg-white px-2.5 py-0.5 text-xs font-black tracking-wide text-[#171717]">
          {caseStudy.id}
        </span>

        <span
          className={`inline-flex items-center rounded-lg border-2 border-[#171717] px-2.5 py-0.5 text-xs font-extrabold ${
            difficultyBadgeClass[caseStudy.difficulty]
          }`}
        >
          {caseStudy.difficulty}
        </span>
      </div>

      <h3 className="text-base font-black text-[#171717] leading-snug mb-1.5">
        {caseStudy.title}
      </h3>

      <p className="text-xs font-bold text-[#217346] mb-2">
        {caseStudy.category} • {caseStudy.batch}
      </p>

      <p className="text-xs sm:text-sm text-[#171717]/90 line-clamp-2 leading-relaxed">
        {caseStudy.jobDescription}
      </p>
    </button>
  );
}