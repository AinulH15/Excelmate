import { CaseStudy } from "./types";

export const BATCH_5_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-21",
    batch: "Batch 5",
    title: "Dashboard Ringkasan Eksekutif & KPI Operasional Bulanan",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai analis pelaporan operasional, kamu menyusun ringkasan eksekutif bulanan dari tabel KPI unit operasional.",
    learningObjectives: [
      "Menggabungkan SUM, AVERAGE, MAX, MIN, COUNTIF, dan IF untuk menyusun ringkasan KPI bulanan.",
    ],
    competencies: [
      "Menghitung pencapaian dan status target KPI menggunakan IF.",
      "Menyajikan total, rata-rata, nilai tertinggi/terendah, serta jumlah unit tercapai.",
    ],
    allowedFormulas: ["SUM", "AVERAGE", "MAX", "MIN", "COUNTIF", "IF", "-", "/"],
    guidedPractice: {
      jobTitle: "Penyusunan Tabel KPI Bulanan & Status Tercapai",
      situation:
        "Manajemen memantau 4 unit operasional pada bulan November. Setiap unit memiliki Target KPI (kolom B) dan Realisasi KPI (kolom C). Status 'Tercapai' jika Realisasi >= Target, selain itu 'Belum Tercapai'.",
      goal: "Melengkapi Status (D4:D7), Total Realisasi (C8), dan Jumlah Tercapai (C9).",
      tables: [
        {
          title: "DASHBOARD KPI OPERASIONAL BULANAN - NOVEMBER",
          startRowNumber: 4,
          headers: ["Unit Operasional", "Target KPI", "Realisasi KPI", "Status"],
          rows: [
            ["Unit Layanan", 100, 105, ""],
            ["Unit Logistik", 100, 92, ""],
            ["Unit Keuangan", 100, 100, ""],
            ["Unit Dukungan", 100, 88, ""],
            ["Total Realisasi", "", "", ""],
            ["Unit Tercapai", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Tentukan Status KPI Tiap Unit (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\") pada D4:D7.",
          availableData: "Target KPI di kolom B dan Realisasi KPI di kolom C.",
          concepts: ["IF"],
          exampleFormula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedOutput: "Unit Layanan: Tercapai, Unit Logistik: Belum Tercapai, Unit Keuangan: Tercapai, Unit Dukungan: Belum Tercapai.",
          rationale: "Memudahkan pimpinan melihat unit mana yang memenuhi target.",
          tip: "Gunakan >= agar nilai sama dengan target juga dianggap Tercapai.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Realisasi (C8) & Jumlah Tercapai (C9)",
          targetRange: "C8:C9",
          instruction: "Isi C8 dengan =SUM(C4:C7) dan C9 dengan =COUNTIF(D4:D7,\"Tercapai\").",
          availableData: "Realisasi di C4:C7 dan Status di D4:D7.",
          concepts: ["SUM", "COUNTIF"],
          exampleFormula: "=COUNTIF(D4:D7,\"Tercapai\")",
          expectedOutput: "C8 = 385 dan C9 = 2.",
          rationale: "Menyediakan ringkasan angka agregat untuk rapat evaluasi.",
          tip: "Pastikan D4:D7 sudah terisi sebelum menghitung COUNTIF.",
        },
      ],
      acceptanceCriteria: ["D4:D7, C8, dan C9 terisi rumus yang akurat."],
      answerKey: [
        {
          target: "D4:D7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Tercapai", "Belum Tercapai", "Tercapai", "Belum Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 385 },
        { target: "C9", formula: "=COUNTIF(D4:D7,\"Tercapai\")", expectedValue: 2 },
      ],
      commonMistakes: ["Menghitung COUNTIF pada kolom angka alih-alih kolom Status."],
    },
    independentChallenge: {
      jobTitle: "Dashboard KPI Operasional Bulanan - Desember",
      situation:
        "Manajemen memantau 4 unit operasional pada bulan Desember dengan aturan status yang sama: 'Tercapai' jika Realisasi >= Target, selain itu 'Belum Tercapai'.",
      goal: "Melengkapi Status (D4:D7), Total Realisasi (C8), dan Jumlah Tercapai (C9).",
      tables: [
        {
          title: "DASHBOARD KPI OPERASIONAL BULANAN - DESEMBER",
          startRowNumber: 4,
          headers: ["Unit Operasional", "Target KPI", "Realisasi KPI", "Status"],
          rows: [
            ["Unit Layanan", 100, 98, ""],
            ["Unit Logistik", 100, 104, ""],
            ["Unit Keuangan", 100, 102, ""],
            ["Unit Dukungan", 100, 95, ""],
            ["Total Realisasi", "", "", ""],
            ["Unit Tercapai", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan IF, C8 dengan =SUM(C4:C7), dan C9 dengan =COUNTIF(D4:D7,\"Tercapai\").",
      acceptanceCriteria: ["C8 = 399 dan C9 = 2."],
      answerKey: [
        {
          target: "D4:D7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Belum Tercapai", "Tercapai", "Tercapai", "Belum Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 399 },
        { target: "C9", formula: "=COUNTIF(D4:D7,\"Tercapai\")", expectedValue: 2 },
      ],
      commonMistakes: ["Salah memilih sel target C8 atau C9."],
    },
  },
  {
    id: "SC-22",
    batch: "Batch 5",
    title: "Rekapitulasi Penjualan Harian & Komisi Tim Penjualan",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf administrasi penjualan, kamu merekap penjualan tim sales, menghitung total penjualan, komisi bersyarat, dan rekap tim.",
    learningObjectives: [
      "Menghitung total penjualan (*), komisi bersyarat (IF), dan rekap total (SUM).",
    ],
    competencies: ["Perkalian unit dan harga (*).", "Komisi bertingkat sederhana dengan IF."],
    allowedFormulas: ["SUM", "AVERAGE", "IF", "*"],
    guidedPractice: {
      jobTitle: "Rekap Penjualan & Komisi Tim Sales",
      situation:
        "Setiap baris mencatat Unit Terjual (kolom B) dan Harga Satuan (kolom C). Total Penjualan = B * C. Komisi = 10% dari Total Penjualan jika Total Penjualan >= 1000000, selain itu 5%.",
      goal: "Mengisi Total Penjualan (D4:D7), Komisi (E4:E7), dan Total di baris 8.",
      tables: [
        {
          title: "REKAP PENJUALAN & KOMISI TIM SALES",
          startRowNumber: 4,
          headers: ["Nama Sales", "Unit Terjual", "Harga Satuan", "Total Penjualan", "Komisi"],
          rows: [
            ["Rina", 12, 100000, "", ""],
            ["Bima", 8, 100000, "", ""],
            ["Tari", 15, 100000, "", ""],
            ["Dodi", 6, 100000, "", ""],
            ["Total", "", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total Penjualan (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =B4*C4 untuk menghitung total penjualan tiap sales.",
          availableData: "Unit Terjual (B) dan Harga Satuan (C).",
          concepts: ["*"],
          exampleFormula: "=B4*C4",
          expectedOutput: "D4 = 1200000, D5 = 800000, D6 = 1500000, D7 = 600000.",
          rationale: "Mengetahui omzet masing-masing sales.",
          tip: "Pastikan awalan tanda = digunakan.",
        },
        {
          taskNumber: 2,
          title: "Hitung Komisi (E4:E7) & Total (B8:E8)",
          targetRange: "E4:E8",
          instruction: "Isi E4:E7 dengan =IF(D4>=1000000,D4*0.1,D4*0.05) lalu rekap total di baris 8 dengan SUM.",
          availableData: "Total Penjualan di kolom D.",
          concepts: ["IF", "SUM"],
          exampleFormula: "=IF(D4>=1000000,D4*0.1,D4*0.05)",
          expectedOutput: "E4:E7 = [120000, 40000, 150000, 30000], D8 = 4100000, E8 = 340000.",
          rationale: "Menghitung komisi otomatis dan total rekap tim.",
          tip: "Gunakan desimal 0.1 dan 0.05 agar evaluasi rumus berjalan mulus.",
        },
      ],
      acceptanceCriteria: ["D4:E7 dan B8:E8 terisi dengan benar."],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [1200000, 800000, 1500000, 600000] },
        { target: "E4:E7", formula: "=IF(D4>=1000000,D4*0.1,D4*0.05)", expectedValue: [120000, 40000, 150000, 30000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 4100000 },
        { target: "E8", formula: "=SUM(E4:E7)", expectedValue: 340000 },
      ],
      commonMistakes: ["Menghitung komisi dari Unit Terjual alih-alih Total Penjualan."],
    },
    independentChallenge: {
      jobTitle: "Rekap Penjualan & Komisi Periode 2",
      situation:
        "Empat sales mencatat penjualan dengan aturan komisi yang sama: 10% jika Total Penjualan >= 1000000, selain itu 5%.",
      goal: "Melengkapi D4:E7 dan baris Total di baris 8.",
      tables: [
        {
          title: "REKAP PENJUALAN & KOMISI - PERIODE 2",
          startRowNumber: 4,
          headers: ["Nama Sales", "Unit Terjual", "Harga Satuan", "Total Penjualan", "Komisi"],
          rows: [
            ["Rina", 10, 120000, "", ""],
            ["Bima", 7, 120000, "", ""],
            ["Tari", 9, 120000, "", ""],
            ["Dodi", 11, 120000, "", ""],
            ["Total", "", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Hitung Total Penjualan di D4:D7, Komisi di E4:E7, dan Total di D8:E8 menggunakan SUM.",
      acceptanceCriteria: ["D8 = 4440000 dan E8 = 402000."],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [1200000, 840000, 1080000, 1320000] },
        { target: "E4:E7", formula: "=IF(D4>=1000000,D4*0.1,D4*0.05)", expectedValue: [120000, 42000, 108000, 132000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 4440000 },
        { target: "E8", formula: "=SUM(E4:E7)", expectedValue: 402000 },
      ],
      commonMistakes: ["Salah menaruh angka ambang batas 1000000."],
    },
  },
  {
    id: "SC-23",
    batch: "Batch 5",
    title: "Evaluasi Margin Kotor Produk & Rata-Rata Margin",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai analis keuangan produk, kamu menghitung Laba Kotor (Harga Jual - HPP) serta rata-rata dan nilai tertinggi/terendahnya.",
    learningObjectives: [
      "Menghitung laba kotor (-) dan menganalisis ringkasan dengan AVERAGE, MAX, dan MIN.",
    ],
    competencies: ["Perhitungan margin/laba kotor per produk.", "Ringkasan statistik dengan AVERAGE, MAX, MIN."],
    allowedFormulas: ["AVERAGE", "MAX", "MIN", "SUM", "-"],
    guidedPractice: {
      jobTitle: "Analisis Laba Kotor Produk",
      situation:
        "Setiap produk memiliki Harga Jual (kolom B) dan HPP (kolom C). Laba Kotor = Harga Jual - HPP.",
      goal: "Mengisi Laba Kotor (D4:D7), Rata-rata (D8), Tertinggi (D9), dan Terendah (D10).",
      tables: [
        {
          title: "LABA KOTOR PRODUK",
          startRowNumber: 4,
          headers: ["Produk", "Harga Jual", "HPP", "Laba Kotor"],
          rows: [
            ["Produk A", 150000, 95000, ""],
            ["Produk B", 220000, 140000, ""],
            ["Produk C", 120000, 85000, ""],
            ["Produk D", 300000, 190000, ""],
            ["Rata-Rata", "", "", ""],
            ["Tertinggi", "", "", ""],
            ["Terendah", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Laba Kotor (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =B4-C4 untuk mengurangi Harga Jual dengan HPP.",
          availableData: "Harga Jual (B) dan HPP (C).",
          concepts: ["-"],
          exampleFormula: "=B4-C4",
          expectedOutput: "D4 = 55000, D5 = 80000, D6 = 35000, D7 = 110000.",
          rationale: "Mengetahui kontribusi laba kotor per unit produk.",
          tip: "Pastikan Harga Jual dikurangi HPP.",
        },
        {
          taskNumber: 2,
          title: "Hitung Rata-Rata, Tertinggi & Terendah (D8:D10)",
          targetRange: "D8:D10",
          instruction: "Isi D8 dengan =AVERAGE(D4:D7), D9 dengan =MAX(D4:D7), dan D10 dengan =MIN(D4:D7).",
          availableData: "Laba Kotor pada D4:D7.",
          concepts: ["AVERAGE", "MAX", "MIN"],
          exampleFormula: "=AVERAGE(D4:D7)",
          expectedOutput: "D8 = 70000, D9 = 110000, D10 = 35000.",
          rationale: "Melihat performa margin rata-rata serta rentang tertinggi dan terendah.",
          tip: "Gunakan rentang D4:D7 pada ketiga fungsi.",
        },
      ],
      acceptanceCriteria: ["D4:D10 terisi rumus yang tepat."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [55000, 80000, 35000, 110000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 70000 },
        { target: "D9", formula: "=MAX(D4:D7)", expectedValue: 110000 },
        { target: "D10", formula: "=MIN(D4:D7)", expectedValue: 35000 },
      ],
      commonMistakes: ["Terbalik mengurangi C4-B4."],
    },
    independentChallenge: {
      jobTitle: "Analisis Laba Kotor Katalog Baru",
      situation:
        "Empat item baru memiliki Harga Jual (kolom B) dan HPP (kolom C). Hitung Laba Kotor (D4:D7), Rata-rata (D8), Tertinggi (D9), dan Terendah (D10).",
      goal: "Melengkapi D4:D10.",
      tables: [
        {
          title: "LABA KOTOR KATALOG BARU",
          startRowNumber: 4,
          headers: ["Item", "Harga Jual", "HPP", "Laba Kotor"],
          rows: [
            ["Item 1", 100000, 60000, ""],
            ["Item 2", 180000, 120000, ""],
            ["Item 3", 250000, 150000, ""],
            ["Item 4", 140000, 100000, ""],
            ["Rata-Rata", "", "", ""],
            ["Tertinggi", "", "", ""],
            ["Terendah", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4-C4, lalu isi D8, D9, dan D10 dengan AVERAGE, MAX, dan MIN.",
      acceptanceCriteria: ["D8 = 67500, D9 = 100000, D10 = 40000."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [40000, 60000, 100000, 40000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 67500 },
        { target: "D9", formula: "=MAX(D4:D7)", expectedValue: 100000 },
        { target: "D10", formula: "=MIN(D4:D7)", expectedValue: 40000 },
      ],
      commonMistakes: ["Lupa tanda = pada salah satu sel ringkasan."],
    },
  },
  {
    id: "SC-24",
    batch: "Batch 5",
    title: "Rekapitulasi Pengajuan Cuti & Status Persetujuan",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai HR specialist, kamu mengevaluasi pengajuan cuti tahunan berdasarkan sisa kuota cuti yang tersedia.",
    learningObjectives: [
      "Menghitung sisa cuti (-) dan mengevaluasi kelayakan pengajuan dengan IF.",
    ],
    competencies: ["Pengurangan kuota dengan (-).", "Penentuan status persetujuan dengan IF."],
    allowedFormulas: ["IF", "COUNTIF", "-"],
    guidedPractice: {
      jobTitle: "Evaluasi Sisa Kuota & Status Cuti",
      situation:
        "Setiap karyawan punya Kuota Cuti (kolom B) dan Hari Diajukan (kolom C). Sisa Cuti = B - C. Status 'Disetujui' jika Sisa Cuti >= 0, selain itu 'Melebihi Kuota'.",
      goal: "Mengisi Sisa Cuti (D4:D7) dan Status (E4:E7).",
      tables: [
        {
          title: "PENGAJUAN CUTI KARYAWAN",
          startRowNumber: 4,
          headers: ["Karyawan", "Kuota", "Diajukan", "Sisa Cuti", "Status"],
          rows: [
            ["Aulia", 12, 4, "", ""],
            ["Bayu", 12, 14, "", ""],
            ["Cindy", 12, 12, "", ""],
            ["Dimas", 12, 6, "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Sisa Cuti (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =B4-C4 untuk menghitung sisa kuota cuti.",
          availableData: "Kuota (B) dan Diajukan (C).",
          concepts: ["-"],
          exampleFormula: "=B4-C4",
          expectedOutput: "D4 = 8, D5 = -2, D6 = 0, D7 = 6.",
          rationale: "Mengetahui sisa kuota setelah pengajuan dikurangi.",
          tip: "Sisa negatif berarti pengajuan melebihi kuota.",
        },
        {
          taskNumber: 2,
          title: "Tentukan Status Persetujuan (E4:E7)",
          targetRange: "E4:E7",
          instruction: "Gunakan =IF(D4>=0,\"Disetujui\",\"Melebihi Kuota\") pada E4:E7.",
          availableData: "Sisa Cuti di kolom D.",
          concepts: ["IF"],
          exampleFormula: "=IF(D4>=0,\"Disetujui\",\"Melebihi Kuota\")",
          expectedOutput: "Aulia: Disetujui, Bayu: Melebihi Kuota, Cindy: Disetujui, Dimas: Disetujui.",
          rationale: "Memberikan status persetujuan otomatis berdasarkan sisa kuota.",
          tip: "Sisa 0 tetap Disetujui karena memakai >= 0.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan E4:E7 terisi rumus yang akurat."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [8, -2, 0, 6] },
        {
          target: "E4:E7",
          formula: "=IF(D4>=0,\"Disetujui\",\"Melebihi Kuota\")",
          expectedValue: ["Disetujui", "Melebihi Kuota", "Disetujui", "Disetujui"],
        },
      ],
      commonMistakes: ["Menulis kondisi > 0 sehingga sisa 0 dianggap Melebihi Kuota."],
    },
    independentChallenge: {
      jobTitle: "Evaluasi Pengajuan Cuti Triwulan",
      situation:
        "Empat karyawan mengajukan cuti dengan Kuota (kolom B) dan Diajukan (kolom C). Hitung Sisa Cuti (D4:D7) dan Status (E4:E7).",
      goal: "Melengkapi D4:D7 dengan pengurangan dan E4:E7 dengan IF.",
      tables: [
        {
          title: "PENGAJUAN CUTI TRIWULAN",
          startRowNumber: 4,
          headers: ["Karyawan", "Kuota", "Diajukan", "Sisa Cuti", "Status"],
          rows: [
            ["Elena", 10, 3, "", ""],
            ["Fikri", 10, 10, "", ""],
            ["Gita", 10, 11, "", ""],
            ["Hadi", 10, 5, "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4-C4 dan E4:E7 dengan =IF(D4>=0,\"Disetujui\",\"Melebihi Kuota\").",
      acceptanceCriteria: ["D4:D7 = [7, 0, -1, 5] dan status sesuai."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [7, 0, -1, 5] },
        {
          target: "E4:E7",
          formula: "=IF(D4>=0,\"Disetujui\",\"Melebihi Kuota\")",
          expectedValue: ["Disetujui", "Disetujui", "Melebihi Kuota", "Disetujui"],
        },
      ],
      commonMistakes: ["Salah memilih referensi sel kuota dan pengajuan."],
    },
  },
  {
    id: "SC-25",
    batch: "Batch 5",
    title: "Analisis Efisiensi Biaya per Unit Produksi",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai analis produksi, kamu menghitung Biaya per Unit (Total Biaya / Unit Produksi) dan membandingkannya dengan batas efisien 25000.",
    learningObjectives: [
      "Menggabungkan pembagian (/) dan IF untuk menilai efisiensi biaya produksi.",
    ],
    competencies: ["Menghitung biaya unit dengan (/).", "Evaluasi batas efisiensi dengan IF."],
    allowedFormulas: ["IF", "AVERAGE", "/", "SUM"],
    guidedPractice: {
      jobTitle: "Analisis Biaya per Unit Produksi",
      situation:
        "Setiap batch produksi memiliki Total Biaya (kolom B) dan Unit Produksi (kolom C). Biaya per Unit = B / C. Jika Biaya per Unit <= 25000 maka 'Efisien', selain itu 'Perlu Evaluasi'.",
      goal: "Mengisi Biaya/Unit (D4:D7), Efisiensi (E4:E7), dan Rata-rata Biaya/Unit (D8).",
      tables: [
        {
          title: "EFISIENSI BIAYA PRODUKSI",
          startRowNumber: 4,
          headers: ["Batch", "Total Biaya", "Unit", "Biaya/Unit", "Efisiensi"],
          rows: [
            ["Batch A", 1000000, 50, "", ""],
            ["Batch B", 1200000, 40, "", ""],
            ["Batch C", 900000, 45, "", ""],
            ["Batch D", 1500000, 50, "", ""],
            ["Rata-Rata", "", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Biaya/Unit (D4:D7) & Rata-Rata (D8)",
          targetRange: "D4:D8",
          instruction: "Isi D4:D7 dengan =B4/C4 dan D8 dengan =AVERAGE(D4:D7).",
          availableData: "Total Biaya (B) dan Unit (C).",
          concepts: ["/", "AVERAGE"],
          exampleFormula: "=B4/C4",
          expectedOutput: "D4:D7 = [20000, 30000, 20000, 30000], D8 = 25000.",
          rationale: "Mengetahui biaya produksi satuan tiap batch.",
          tip: "Bagi Total Biaya dengan jumlah Unit.",
        },
        {
          taskNumber: 2,
          title: "Tentukan Status Efisiensi (E4:E7)",
          targetRange: "E4:E7",
          instruction: "Gunakan =IF(D4<=25000,\"Efisien\",\"Perlu Evaluasi\") pada E4:E7.",
          availableData: "Biaya/Unit di kolom D.",
          concepts: ["IF"],
          exampleFormula: "=IF(D4<=25000,\"Efisien\",\"Perlu Evaluasi\")",
          expectedOutput: "Batch A: Efisien, Batch B: Perlu Evaluasi, Batch C: Efisien, Batch D: Perlu Evaluasi.",
          rationale: "Menandai batch yang biayanya melebihi batas 25000 per unit.",
          tip: "Nilai 25000 tepat berstatus Efisien.",
        },
      ],
      acceptanceCriteria: ["D4:D8 dan E4:E7 terisi rumus yang akurat."],
      answerKey: [
        { target: "D4:D7", formula: "=B4/C4", expectedValue: [20000, 30000, 20000, 30000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 25000 },
        {
          target: "E4:E7",
          formula: "=IF(D4<=25000,\"Efisien\",\"Perlu Evaluasi\")",
          expectedValue: ["Efisien", "Perlu Evaluasi", "Efisien", "Perlu Evaluasi"],
        },
      ],
      commonMistakes: ["Terbalik membagi C4/B4."],
    },
    independentChallenge: {
      jobTitle: "Efisiensi Biaya Produksi Mingguan",
      situation:
        "Empat batch memiliki Total Biaya (kolom B) dan Unit (kolom C). Hitung Biaya/Unit (D4:D7), Efisiensi (E4:E7), dan Rata-rata di D8.",
      goal: "Melengkapi D4:D8 dan E4:E7.",
      tables: [
        {
          title: "EFISIENSI BIAYA MINGGUAN",
          startRowNumber: 4,
          headers: ["Batch", "Total Biaya", "Unit", "Biaya/Unit", "Efisiensi"],
          rows: [
            ["Batch 1", 800000, 40, "", ""],
            ["Batch 2", 1400000, 50, "", ""],
            ["Batch 3", 750000, 30, "", ""],
            ["Batch 4", 1300000, 50, "", ""],
            ["Rata-Rata", "", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4/C4, D8 dengan =AVERAGE(D4:D7), dan E4:E7 dengan =IF(D4<=25000,\"Efisien\",\"Perlu Evaluasi\").",
      acceptanceCriteria: ["D8 = 25125 dan status tiap batch sesuai."],
      answerKey: [
        { target: "D4:D7", formula: "=B4/C4", expectedValue: [20000, 28000, 25000, 26000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 24750 },
        {
          target: "E4:E7",
          formula: "=IF(D4<=25000,\"Efisien\",\"Perlu Evaluasi\")",
          expectedValue: ["Efisien", "Perlu Evaluasi", "Efisien", "Perlu Evaluasi"],
        },
      ],
      commonMistakes: ["Lupa tanda kutip ganda pada teks status."],
    },
  },
  {
    id: "SC-26",
    batch: "Batch 5",
    title: "Laporan Akhir Evaluasi Kinerja Cabang & Rekapitulasi",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai analis evaluasi cabang, kamu menyusun laporan akhir pendapatan vs target, selisih, status target, dan rekap cabang yang mencapai target.",
    learningObjectives: [
      "Menggabungkan pengurangan (-), IF, SUM, dan COUNTIF dalam satu lembar evaluasi cabang.",
    ],
    competencies: ["Menghitung selisih pendapatan (-).", "Menilai status target (IF) dan merekap total serta jumlah tercapai (SUM, COUNTIF)."],
    allowedFormulas: ["SUM", "COUNTIF", "IF", "-"],
    guidedPractice: {
      jobTitle: "Evaluasi Kinerja Pendapatan Cabang",
      situation:
        "Empat cabang memiliki Target (kolom B) dan Pendapatan (kolom C). Selisih = C - B. Status 'Tercapai' jika Pendapatan >= Target, selain itu 'Belum Tercapai'.",
      goal: "Mengisi Selisih (D4:D7), Status (E4:E7), Total Pendapatan (C8), dan Jumlah Tercapai (E8).",
      tables: [
        {
          title: "EVALUASI KINERJA PENDAPATAN CABANG",
          startRowNumber: 4,
          headers: ["Cabang", "Target", "Pendapatan", "Selisih", "Status"],
          rows: [
            ["Cabang Utara", 5000000, 5400000, "", ""],
            ["Cabang Selatan", 4500000, 4200000, "", ""],
            ["Cabang Timur", 6000000, 6000000, "", ""],
            ["Cabang Barat", 4000000, 3800000, "", ""],
            ["Rekap", "", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Selisih (D4:D7) & Status (E4:E7)",
          targetRange: "D4:E7",
          instruction: "Isi D4:D7 dengan =C4-B4 dan E4:E7 dengan =IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\").",
          availableData: "Target (B) dan Pendapatan (C).",
          concepts: ["-", "IF"],
          exampleFormula: "=C4-B4",
          expectedOutput: "D4:D7 = [400000, -300000, 0, -200000], E4:E7 = [Tercapai, Belum Tercapai, Tercapai, Belum Tercapai].",
          rationale: "Menunjukkan selisih nominal dan status pencapaian tiap cabang.",
          tip: "Selisih dihitung sebagai Pendapatan (C) dikurangi Target (B).",
        },
        {
          taskNumber: 2,
          title: "Isi Rekap Total (C8) & Jumlah Tercapai (E8)",
          targetRange: "C8, E8",
          instruction: "Isi C8 dengan =SUM(C4:C7) dan E8 dengan =COUNTIF(E4:E7,\"Tercapai\").",
          availableData: "Pendapatan di C4:C7 dan Status di E4:E7.",
          concepts: ["SUM", "COUNTIF"],
          exampleFormula: "=COUNTIF(E4:E7,\"Tercapai\")",
          expectedOutput: "C8 = 19600000 dan E8 = 2.",
          rationale: "Menyajikan total pendapatan seluruh cabang dan jumlah cabang yang mencapai target.",
          tip: "Pastikan rentang COUNTIF menunjuk ke kolom Status (E4:E7).",
        },
      ],
      acceptanceCriteria: ["D4:E7, C8, dan E8 terisi rumus yang tepat."],
      answerKey: [
        { target: "D4:D7", formula: "=C4-B4", expectedValue: [400000, -300000, 0, -200000] },
        {
          target: "E4:E7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Tercapai", "Belum Tercapai", "Tercapai", "Belum Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 19600000 },
        { target: "E8", formula: "=COUNTIF(E4:E7,\"Tercapai\")", expectedValue: 2 },
      ],
      commonMistakes: ["Salah memilih kolom saat menghitung COUNTIF."],
    },
    independentChallenge: {
      jobTitle: "Evaluasi Kinerja Pendapatan Cabang - Kuartal 4",
      situation:
        "Empat cabang dievaluasi pada Kuartal 4 dengan aturan yang sama: Selisih = C - B, Status 'Tercapai' jika Pendapatan >= Target, selain itu 'Belum Tercapai'.",
      goal: "Melengkapi D4:E7, Total Pendapatan di C8, dan Jumlah Tercapai di E8.",
      tables: [
        {
          title: "EVALUASI KINERJA CABANG - KUARTAL 4",
          startRowNumber: 4,
          headers: ["Cabang", "Target", "Pendapatan", "Selisih", "Status"],
          rows: [
            ["Cabang Utara", 5500000, 5500000, "", ""],
            ["Cabang Selatan", 4500000, 4900000, "", ""],
            ["Cabang Timur", 6000000, 5700000, "", ""],
            ["Cabang Barat", 4200000, 4400000, "", ""],
            ["Rekap", "", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =C4-B4, E4:E7 dengan IF, C8 dengan =SUM(C4:C7), dan E8 dengan =COUNTIF(E4:E7,\"Tercapai\").",
      acceptanceCriteria: ["C8 = 20500000 dan E8 = 3."],
      answerKey: [
        { target: "D4:D7", formula: "=C4-B4", expectedValue: [0, 400000, -300000, 200000] },
        {
          target: "E4:E7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Tercapai", "Tercapai", "Belum Tercapai", "Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 20500000 },
        { target: "E8", formula: "=COUNTIF(E4:E7,\"Tercapai\")", expectedValue: 3 },
      ],
      commonMistakes: ["Lupa memasukkan baris terakhir pada rentang SUM."],
    },
  },
];