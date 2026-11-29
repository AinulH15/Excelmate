"use client";

import React, { useMemo, useRef, useState } from "react";
import { evaluateFormula } from "@/lib/formulaEngine";
import { GridTableData } from "@/lib/simulasi/types";

interface SimulasiSpreadsheetProps {
  table: GridTableData;
  tableIndex: number;
  answers: Record<string, string>;
  onCellChange: (cellKey: string, value: string) => void;
}

const DEFAULT_COLS = 7; // A - G
const DEFAULT_ROWS = 16;

function colLetter(c: number): string {
  let result = "";
  let current = c;
  while (current >= 0) {
    result = String.fromCharCode((current % 26) + 65) + result;
    current = Math.floor(current / 26) - 1;
  }
  return result;
}

function makeCellId(rowNum: number, colIdx: number): string {
  return `${colLetter(colIdx)}${rowNum}`;
}

export function SimulasiSpreadsheet({
  table,
  tableIndex,
  answers,
  onCellChange,
}: SimulasiSpreadsheetProps) {
  const startRow = table.startRowNumber ?? 4;
  const totalCols = Math.max(DEFAULT_COLS, table.headers.length);
  const totalRows = Math.max(
    DEFAULT_ROWS,
    startRow + table.rows.length + 3
  );

  // Bangun peta sel awal dari table.headers & table.rows
  const initialCells = useMemo(() => {
    const map: Record<string, { value: string; editable: boolean }> = {};

    // Baris 1 sebagai header tabel jika startRow >= 2
    const headerRowNum = startRow > 1 ? startRow - 1 : 1;
    table.headers.forEach((h, cIdx) => {
      map[makeCellId(headerRowNum, cIdx)] = {
        value: String(h),
        editable: false,
      };
    });

    // Baris data studi kasus
    table.rows.forEach((row, rIdx) => {
      const excelRow = startRow + rIdx;
      row.forEach((cell, cIdx) => {
        const isEmptyTarget = cell === "";
        map[makeCellId(excelRow, cIdx)] = {
          value: isEmptyTarget ? "" : String(cell),
          editable: isEmptyTarget,
        };
      });
    });

    return map;
  }, [table, startRow]);

  // Gabungkan nilai sel awal dengan jawaban rumus pengguna
  const effectiveRawData = useMemo(() => {
    const merged: Record<string, string> = {};
    Object.entries(initialCells).forEach(([id, info]) => {
      merged[id] = info.value;
    });
    Object.entries(answers).forEach(([key, val]) => {
      const prefix = `t${tableIndex}-`;
      if (key.startsWith(prefix)) {
        const cellId = key.slice(prefix.length);
        merged[cellId] = val;
      }
    });
    return merged;
  }, [initialCells, answers, tableIndex]);

  const firstEditableCell = useMemo(() => {
    const found = Object.entries(initialCells).find(([, v]) => v.editable);
    return found ? found[0] : "A1";
  }, [initialCells]);

  const [activeCell, setActiveCell] = useState<string>(firstEditableCell);
  const [activeTab, setActiveTab] = useState<string>("Home");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editValue, setEditValue] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  const tabs = [
    "Home",
    "Insert",
    "Page Layout",
    "Formulas",
    "Data",
    "Review",
    "View",
  ];

  const getCellKey = (cellId: string) => `t${tableIndex}-${cellId}`;

  const isCellEditable = (cellId: string) => {
    return Boolean(initialCells[cellId]?.editable);
  };

  const startCellEdit = (cellId: string, initialVal?: string) => {
    if (!isCellEditable(cellId)) return;
    const currentVal =
      initialVal ?? answers[getCellKey(cellId)] ?? effectiveRawData[cellId] ?? "";
    setActiveCell(cellId);
    setIsEditing(true);
    setEditValue(currentVal);
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const commitCellEdit = (valToSave?: string) => {
    if (!isEditing) return;
    const finalVal = valToSave !== undefined ? valToSave : editValue;
    if (isCellEditable(activeCell)) {
      onCellChange(getCellKey(activeCell), finalVal);
    }
    setIsEditing(false);
  };

  const getDisplayValue = (cellId: string) => {
    const raw =
      isEditing && cellId === activeCell
        ? editValue
        : answers[getCellKey(cellId)] ?? effectiveRawData[cellId] ?? "";
    if (raw.startsWith("=")) {
      try {
        return String(evaluateFormula(raw, effectiveRawData));
      } catch {
        return raw;
      }
    }
    return raw;
  };

  const activeRawFormula =
    answers[getCellKey(activeCell)] ?? effectiveRawData[activeCell] ?? "";

  return (
    <div className="rounded-2xl border-2 border-[#171717] bg-white shadow-[6px_6px_0px_#171717] overflow-hidden select-none text-xs sm:text-sm">
      {/* Title Bar Excel + Nuansa Neobrutalism */}
      <div className="flex items-center justify-between border-b-2 border-[#171717] bg-[#217346] px-3 py-1.5 text-xs font-bold text-[#FFF9F0]">
        <span className="truncate">
          {table.title} — ExcelMate Grid
        </span>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className="rounded border border-[#171717] bg-[#A8D5BA] px-1.5 py-0.5 font-extrabold text-[#171717]">
            {isCellEditable(activeCell) ? "Sel Target" : "Data"}
          </span>
        </div>
      </div>

      {/* Ribbon Tabs */}
      <div className="flex gap-1 overflow-x-auto border-b-2 border-[#171717] bg-[#FFF9F0] px-2 pt-1.5 text-xs font-bold">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`whitespace-nowrap rounded-t-lg px-3 py-1.5 transition-colors ${
              activeTab === tab
                ? "border-t-2 border-l-2 border-r-2 border-[#171717] bg-white font-black text-[#217346]"
                : "text-[#171717]/75 hover:bg-pink/35"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Ribbon Toolbar Ringkas */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#171717] bg-[#FFF9F0]/70 px-3 py-2 text-xs text-[#171717]">
        <div className="flex items-center gap-2">
          <span className="rounded border-2 border-[#171717] bg-white px-2 py-0.5 font-bold">
            Calibri • 11
          </span>
          <span className="rounded border-2 border-[#171717] bg-[#A8D5BA]/50 px-2 py-0.5 font-bold">
            Tab: {activeTab}
          </span>
        </div>
        <span className="text-[11px] font-semibold text-[#251B37]">
          Klik 2x pada sel target (berlatar krem/target) untuk mengetik rumus (=...)
        </span>
      </div>

      {/* Name Box & Formula Bar */}
      <div className="flex items-center border-b-2 border-[#171717] bg-white text-xs">
        <div className="flex w-16 shrink-0 items-center justify-center border-r-2 border-[#171717] bg-[#FFF9F0] py-2 font-mono font-black text-[#171717]">
          {activeCell}
        </div>
        <div className="flex w-8 shrink-0 items-center justify-center border-r-2 border-[#171717] bg-[#FFF9F0]/60 py-2 font-serif italic font-bold text-[#251B37]">
          fx
        </div>
        <input
          type="text"
          readOnly={!isCellEditable(activeCell)}
          value={isEditing ? editValue : activeRawFormula}
          onChange={(e) => {
            if (!isCellEditable(activeCell)) return;
            if (!isEditing) setIsEditing(true);
            setEditValue(e.target.value);
            onCellChange(getCellKey(activeCell), e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              commitCellEdit(e.currentTarget.value);
            } else if (e.key === "Escape") {
              setIsEditing(false);
            }
          }}
          placeholder={
            isCellEditable(activeCell)
              ? "Ketik rumus di sini, contoh: =SUM(C4:C9)"
              : "Sel ini berisi data bawaan"
          }
          className="flex-1 bg-white px-3 py-2 font-mono text-xs font-bold text-[#171717] outline-none focus:bg-[#A8D5BA]/20"
        />
      </div>

      {/* Grid Spreadsheet */}
      <div className="max-h-[380px] overflow-auto bg-white">
        <table className="w-full border-collapse text-xs">
          <thead className="sticky top-0 z-20 bg-[#FFF9F0]">
            <tr>
              <th className="w-10 border-b-2 border-r-2 border-[#171717] bg-[#FFF9F0] p-1 text-center font-black text-[#171717]">
                #
              </th>
              {Array.from({ length: totalCols }).map((_, cIdx) => (
                <th
                  key={cIdx}
                  className="min-w-[105px] border-b-2 border-r border-[#171717] bg-[#FFF9F0] px-2 py-1 text-center font-black text-[#171717]"
                >
                  {colLetter(cIdx)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: totalRows }).map((_, rIdx) => {
              const excelRow = rIdx + 1;
              return (
                <tr key={excelRow}>
                  <td className="sticky left-0 z-10 border-b border-r-2 border-[#171717] bg-[#FFF9F0] px-1.5 py-1 text-center font-extrabold text-[#171717]">
                    {excelRow}
                  </td>
                  {Array.from({ length: totalCols }).map((__, cIdx) => {
                    const cellId = makeCellId(excelRow, cIdx);
                    const editable = isCellEditable(cellId);
                    const isSelected = cellId === activeCell;
                    const editingHere = isSelected && isEditing && editable;
                    const displayVal = getDisplayValue(cellId);

                    return (
                      <td
                        key={cellId}
                        onClick={() => {
                          if (isEditing && activeCell !== cellId) {
                            commitCellEdit();
                          }
                          setActiveCell(cellId);
                        }}
                        onDoubleClick={() => startCellEdit(cellId)}
                        className={`h-8 border-b border-r border-[#171717]/30 px-2 py-1 whitespace-nowrap transition-colors ${
                          isSelected
                            ? "bg-[#A8D5BA]/35 ring-2 ring-inset ring-[#171717]"
                            : editable
                            ? "bg-pink/25 hover:bg-pink/40 cursor-cell"
                            : "bg-white text-[#171717]"
                        }`}
                      >
                        {editingHere ? (
                          <input
                            ref={inputRef}
                            type="text"
                            value={editValue}
                            onChange={(e) => {
                              setEditValue(e.target.value);
                              onCellChange(getCellKey(cellId), e.target.value);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                commitCellEdit(e.currentTarget.value);
                              } else if (e.key === "Escape") {
                                setIsEditing(false);
                              }
                            }}
                            onBlur={(e) => commitCellEdit(e.target.value)}
                            className="w-full bg-white px-1 font-mono text-xs font-bold text-[#171717] outline-none"
                          />
                        ) : (
                          <span
                            className={
                              editable ? "font-mono font-bold text-[#251B37]" : ""
                            }
                          >
                            {displayVal}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Sheet Tab & Status Bar */}
      <div className="flex items-center justify-between border-t-2 border-[#171717] bg-[#FFF9F0] px-2 py-1 text-[11px] font-bold">
        <span className="rounded-t border-t-2 border-l-2 border-r-2 border-[#171717] bg-white px-3 py-0.5 font-black text-[#217346]">
          Sheet1
        </span>
        <span className="font-mono text-[#171717]">
          {isEditing ? "EDIT" : "READY"} • 100%
        </span>
      </div>
    </div>
  );
}