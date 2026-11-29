import { CaseStudy } from "./types";

export const BATCH_5_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-21",
    batch: "Batch 5",
    title: "Dashboard Ringkasan Eksekutif & KPI Operasional Bulanan",
    category: "Pelaporan dan Analisis Data",
    difficulty: "Lanjutan",
    jobDescription:
      "Sebagai analis pelaporan operasional, kamu menyusun ringkasan eksekutif bulanan dari tabel data performa divisi/unit operasional untuk menghitung total capaian dan target, rata-rata indeks performa, capaian tertinggi dan terendah, jumlah unit yang melampaui target, serta status pencapaian KPI secara bersyarat.",
    learningObjectives: [
      "Menggabungkan fungsi agregasi (SUM, AVERAGE, MAX, MIN), penghitungan bersyarat (COUNTIF), dan logika (IF) bersama operator aritmatika untuk menyusun ringkasan KPI bulanan.",
    ],
    competencies: [
      "Menghitung total target, total realisasi, selisih capaian (-), dan persentase ketercapaian (/).",
      "Menghitung rata-rata (AVERAGE), nilai tertinggi (MAX), dan nilai terendah (MIN) realisasi KPI.",
      "Menghitung jumlah unit yang mencapai atau melampaui target (COUNTIF) serta menetapkan status KPI per unit (IF).",
    ],
    allowedFormulas: [
      "SUM",
      "AVERAGE",
      "MAX",
      "MIN",
      "COUNTIF",
      "IF",
      "-",
      "/",
    ],
    guidedPractice: {
      jobTitle:
        "Penyusunan Tabel KPI Bulanan, Ringkasan Eksekutif, dan Status Capaian Unit",
      situation:
        'Manajemen memantau 6 unit operasional pada bulan November. Setiap baris memiliki Kode Unit, Nama Unit, Target KPI, Realisasi KPI, Selisih Target (Realisasi - Target), % Capaian (Realisasi / Target), dan Status KPI ("Tercapai" jika Realisasi >= Target, selain itu "Belum Tercapai"). Di bagian bawah tersedia tabel Ringkasan Eksekutif.',
      goal: "Melengkapi metrik per unit dan menyusun ringkasan eksekutif bulanan.",
      tables: [
        {
          title: "DASHBOARD KPI OPERASIONAL BULANAN - NOVEMBER",
          startRowNumber: 4,
          headers: [
            "Kode Unit",
            "Nama Unit",
            "Target KPI",
            "Realisasi KPI",
            "Selisih Target",
            "% Capaian",
            "Status KPI",
          ],
          rows: [
            ["UNT-01", "Layanan Pelanggan", 100, 108, "", "", ""],
            ["UNT-02", "Pemrosesan Order", 200, 185, "", "", ""],
            ["UNT-03", "Logistik & Pengiriman", 150, 150, "", "", ""],
            ["UNT-04", "Kontrol Kualitas", 120, 132, "", "", ""],
            ["UNT-05", "Administrasi Penagihan", 160, 144, "", "", ""],
            ["UNT-06", "Dukungan Teknis", 90, 99, "", "", ""],
            ["Total", "", "", "", "", "", ""],
          ],
        },
        {
          title: "Ringkasan Eksekutif",
          startRowNumber: 13,
          headers: ["Metrik Eksekutif", "Nilai"],
          rows: [
            ["Rata-rata Realisasi KPI", ""],
            ["Realisasi KPI Tertinggi", ""],
            ["Realisasi KPI Terendah", ""],
            ["Jumlah Unit Tercapai", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title:
            "Hitung Selisih Target (E4:E9), % Capaian (F4:F9), dan Status KPI (G4:G9)",
          targetRange: "E4:G9",
          instruction:
            'Di E4:E9, hitung Realisasi - Target (=D4-C4). Di F4:F9, hitung Realisasi / Target (=D4/C4). Di G4:G9, isi =IF(D4>=C4,"Tercapai","Belum Tercapai").',
          availableData: "Kolom C (Target KPI) dan kolom D (Realisasi KPI).",
          concepts: ["-", "/", "IF"],
          exampleFormula: '=IF(D4>=C4,"Tercapai","Belum Tercapai")',
          expectedOutput:
            'Selisih (E4:E9): 8, -15, 0, 12, -16, 9; % Capaian (F4:F9): 1.08, 0.925, 1, 1.1, 0.9, 1.1; Status (G4:G9): "Tercapai", "Belum Tercapai", "Tercapai", "Tercapai", "Belum Tercapai", "Tercapai".',
          rationale:
            "Memantau deviasi poin, rasio ketercapaian, dan status kelulusan KPI tiap unit secara terstruktur.",
          tip: 'Perhatikan UNT-03 (150 vs 150): karena menggunakan >=, statusnya "Tercapai".',
        },
        {
          taskNumber: 2,
          title: "Hitung Baris Total (C10:E10)",
          targetRange: "C10:E10",
          instruction:
            "Jumlahkan C4:C9 di C10, D4:D9 di D10, dan E4:E9 di E10 menggunakan SUM.",
          availableData: "Rentang C4:C9, D4:D9, dan E4:E9.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(C4:C9)",
          expectedOutput: "C10 = 820, D10 = 818, E10 = -2.",
          rationale:
            "Menyajikan agregat poin target, realisasi, dan selisih bersih seluruh unit.",
          tip: "Pastikan D10 - C10 sama dengan E10 (-2).",
        },
        {
          taskNumber: 3,
          title: "Lengkapi Ringkasan Eksekutif (B13:B16)",
          targetRange: "B13:B16",
          instruction:
            'Isi B13 dengan =AVERAGE(D4:D9), B14 dengan =MAX(D4:D9), B15 dengan =MIN(D4:D9), dan B16 dengan =COUNTIF($G$4:$G$9,"Tercapai").',
          availableData:
            "Rentang D4:D9 (Realisasi KPI) dan $G$4:$G$9 (Status KPI).",
          concepts: ["AVERAGE", "MAX", "MIN", "COUNTIF"],
          exampleFormula: '=COUNTIF($G$4:$G$9,"Tercapai")',
          expectedOutput: "B13 = 136.3333333, B14 = 185, B15 = 99, B16 = 4.",
          rationale:
            "Memberikan ringkasan angka utama bagi pimpinan dalam membaca performa keseluruhan unit.",
          tip: 'Gunakan rentang D4:D9 untuk statistik realisasi KPI, dan $G$4:$G$9 untuk menghitung jumlah unit "Tercapai".',
        },
      ],
      acceptanceCriteria: [
        "Seluruh sel pada E4:G9, C10:E10, dan B13:B16 berisi rumus yang valid dan menghasilkan nilai sesuai kunci jawaban.",
      ],
      answerKey: [
        {
          target: "E4:E9",
          formula: "=D4-C4",
          expectedValue: [8, -15, 0, 12, -16, 9],
        },
        {
          target: "F4:F9",
          formula: "=D4/C4",
          expectedValue: [1.08, 0.925, 1, 1.1, 0.9, 1.1],
        },
        {
          target: "G4:G9",
          formula: '=IF(D4>=C4,"Tercapai","Belum Tercapai")',
          expectedValue: [
            "Tercapai",
            "Belum Tercapai",
            "Tercapai",
            "Tercapai",
            "Belum Tercapai",
            "Tercapai",
          ],
        },
        { target: "C10", formula: "=SUM(C4:C9)", expectedValue: 820 },
        { target: "D10", formula: "=SUM(D4:D9)", expectedValue: 818 },
        { target: "E10", formula: "=SUM(E4:E9)", expectedValue: -2 },
        { target: "B13", formula: "=AVERAGE(D4:D9)", expectedValue: 136.3333333 },
        { target: "B14", formula: "=MAX(D4:D9)", expectedValue: 185 },
        { target: "B15", formula: "=MIN(D4:D9)", expectedValue: 99 },
        {
          target: "B16",
          formula: '=COUNTIF($G$4:$G$9,"Tercapai")',
          expectedValue: 4,
        },
      ],
      commonMistakes: [
        "Membagi Target KPI dengan Realisasi KPI (C4/D4) alih-alih Realisasi KPI / Target KPI (D4/C4).",
        'Menandai UNT-03 (150 vs 150) sebagai "Belum Tercapai" karena menggunakan > alih-alih >=.',
        'Menghitung Jumlah Unit Tercapai dari kolom angka realisasi alih-alih menggunakan COUNTIF pada kolom Status KPI ($G$4:$G$9).',
      ],
    },
    independentChallenge: {
      jobTitle: "Dashboard KPI Operasional Bulanan (Desember)",
      situation:
        "Manajemen memantau 6 unit operasional pada bulan Desember dengan struktur tabel dan aturan status yang sama seperti bulan November.",
      goal: "Melengkapi seluruh metrik per unit, baris Total, dan tabel Ringkasan Eksekutif untuk bulan Desember.",
      tables: [
        {
          title: "DASHBOARD KPI OPERASIONAL BULANAN - DESEMBER",
          startRowNumber: 4,
          headers: [
            "Kode Unit",
            "Nama Unit",
            "Target KPI",
            "Realisasi KPI",
            "Selisih Target",
            "% Capaian",
            "Status KPI",
          ],
          rows: [
            ["UNT-11", "Layanan Pelanggan", 110, 115, "", "", ""],
            ["UNT-12", "Pemrosesan Order", 220, 220, "", "", ""],
            ["UNT-13", "Logistik & Pengiriman", 160, 144, "", "", ""],
            ["UNT-14", "Kontrol Kualitas", 125, 120, "", "", ""],
            ["UNT-15", "Administrasi Penagihan", 150, 165, "", "", ""],
            ["UNT-16", "Dukungan Teknis", 100, 88, "", "", ""],
            ["Total", "", "", "", "", "", ""],
          ],
        },
        {
          title: "Ringkasan Eksekutif",
          startRowNumber: 13,
          headers: ["Metrik Eksekutif", "Nilai"],
          rows: [
            ["Rata-rata Realisasi KPI", ""],
            ["Realisasi KPI Tertinggi", ""],
            ["Realisasi KPI Terendah", ""],
            ["Jumlah Unit Tercapai", ""],
          ],
        },
      ],
      finalInstruction:
        'Lengkapi dashboard KPI bulan Desember: hitung Selisih Target (Realisasi - Target), % Capaian (Realisasi / Target), dan Status KPI ("Tercapai" jika realisasi minimal sama dengan target, selain itu "Belum Tercapai") pada E4:G9; lengkapi baris Total pada C10:E10; serta hitung Rata-rata Realisasi KPI, Realisasi KPI Tertinggi, Realisasi KPI Terendah, dan Jumlah Unit Tercapai pada B13:B16.',
      acceptanceCriteria: [
        "Seluruh sel pada E4:G9, C10:E10, dan B13:B16 berisi rumus yang sesuai dan menghasilkan nilai yang tepat.",
      ],
      answerKey: [
        {
          target: "E4:E9",
          formula: "=D4-C4",
          expectedValue: [5, 0, -16, -5, 15, -12],
        },
        {
          target: "F4:F9",
          formula: "=D4/C4",
          expectedValue: [1.045454545, 1, 0.9, 0.96, 1.1, 0.88],
        },
        {
          target: "G4:G9",
          formula: '=IF(D4>=C4,"Tercapai","Belum Tercapai")',
          expectedValue: [
            "Tercapai",
            "Tercapai",
            "Belum Tercapai",
            "Belum Tercapai",
            "Tercapai",
            "Belum Tercapai",
          ],
        },
        { target: "C10", formula: "=SUM(C4:C9)", expectedValue: 865 },
        { target: "D10", formula: "=SUM(D4:D9)", expectedValue: 852 },
        { target: "E10", formula: "=SUM(E4:E9)", expectedValue: -13 },
        { target: "B13", formula: "=AVERAGE(D4:D9)", expectedValue: 142 },
        { target: "B14", formula: "=MAX(D4:D9)", expectedValue: 220 },
        { target: "B15", formula: "=MIN(D4:D9)", expectedValue: 88 },
        {
          target: "B16",
          formula: '=COUNTIF($G$4:$G$9,"Tercapai")',
          expectedValue: 3,
        },
      ],
      commonMistakes: [
        "Membagi Target KPI dengan Realisasi KPI (C4/D4) alih-alih Realisasi KPI / Target KPI (D4/C4).",
        'Menandai UNT-12 (220 vs 220) sebagai "Belum Tercapai" karena menggunakan > alih-alih >=.',
        'Menghitung Jumlah Unit Tercapai dari kolom angka realisasi alih-alih menggunakan COUNTIF pada kolom Status KPI ($G$4:$G$9).',
      ],
    },
  },
  {
    id: "SC-22",
    batch: "Batch 5",
    title: "Rekapitulasi Penjualan Harian & Komisi Tim Penjualan",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf administrasi penjualan, kamu merekap data penjualan harian tim sales, menghitung total penjualan per orang, komisi berdasarkan target/ketentuan, serta rekap ringkas performa tim.",
    learningObjectives: [
      "Menggunakan SUM, perkalian (*), dan logika IF untuk menghitung total penjualan dan komisi sales.",
    ],
    competencies: [
      "Menghitung nilai transaksi kotor/bersih dengan operator aritmatika (*).",
      "Menentukan besaran komisi secara bersyarat menggunakan IF.",
      "Merekap total dan rata-rata penjualan tim menggunakan SUM dan AVERAGE.",
    ],
    allowedFormulas: ["SUM", "AVERAGE", "IF", "*"],
    guidedPractice: {
      jobTitle: "Rekap Penjualan Mingguan & Perhitungan Komisi Sales",
      situation:
        "Tim penjualan terdiri dari 4 sales. Setiap baris mencatat Nama Sales, Jumlah Unit Terjual, Harga per Unit, Total Penjualan (Unit * Harga), dan Komisi (jika Total Penjualan >= 1000000 maka 10% dari Total Penjualan, selain itu 5% dari Total Penjualan).",
      goal: "Menghitung Total Penjualan, Komisi tiap sales, dan Total keseluruhan di baris bawah.",
      tables: [
        {
          title: "REKAP PENJUALAN & KOMISI TIM SALES",
          startRowNumber: 4,
          headers: [
            "Nama Sales",
            "Unit Terjual",
            "Harga Satuan",
            "Total Penjualan",
            "Komisi",
          ],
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
          title: "Hitung Total Penjualan per Sales (D4:D7)",
          targetRange: "D4:D7",
          instruction:
            "Kalikan Unit Terjual (kolom B) dengan Harga Satuan (kolom C) di D4:D7 menggunakan rumus =B4*C4.",
          availableData: "Kolom B (Unit Terjual) dan kolom C (Harga Satuan).",
          concepts: ["*"],
          exampleFormula: "=B4*C4",
          expectedOutput: "D4 = 1200000, D5 = 800000, D6 = 1500000, D7 = 600000.",
          rationale: "Mengetahui omzet penjualan tiap anggota tim.",
          tip: "Pastikan tanda sama dengan (=) ditulis di awal rumus.",
        },
        {
          taskNumber: 2,
          title: "Hitung Komisi per Sales (E4:E7)",
          targetRange: "E4:E7",
          instruction:
            "Jika Total Penjualan (D4) >= 1000000, komisi 10% (=D4*0.1); jika kurang dari itu, komisi 5% (=D4*0.05).",
          availableData: "Kolom D (Total Penjualan).",
          concepts: ["IF", "*"],
          exampleFormula: "=IF(D4>=1000000,D4*0.1,D4*0.05)",
          expectedOutput: "E4 = 120000, E5 = 40000, E6 = 150000, E7 = 30000.",
          rationale: "Memberikan insentif berbeda antara yang mencapai batas 1.000.000 dan yang di bawahnya.",
          tip: "Bima (800000) dan Dodi (600000) mendapat komisi 5%.",
        },
        {
          taskNumber: 3,
          title: "Hitung Baris Total (B8:E8)",
          targetRange: "B8:E8",
          instruction:
            "Gunakan fungsi SUM untuk menjumlahkan kolom Unit Terjual (B8), Harga Satuan (C8), Total Penjualan (D8), dan Komisi (E8).",
          availableData: "Baris 4 sampai baris 7 pada masing-masing kolom.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(D4:D7)",
          expectedOutput: "B8 = 41, C8 = 400000, D8 = 4100000, E8 = 340000.",
          rationale: "Menyajikan total unit, total penjualan, dan total komisi tim.",
          tip: "Gunakan =SUM(B4:B7) untuk kolom B dan sesuaikan huruf kolomnya.",
        },
      ],
      acceptanceCriteria: [
        "Seluruh sel pada D4:E7 dan B8:E8 terisi rumus yang tepat.",
      ],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [1200000, 800000, 1500000, 600000] },
        {
          target: "E4:E7",
          formula: "=IF(D4>=1000000,D4*0.1,D4*0.05)",
          expectedValue: [120000, 40000, 150000, 30000],
        },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 41 },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 400000 },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 4100000 },
        { target: "E8", formula: "=SUM(E4:E7)", expectedValue: 340000 },
      ],
      commonMistakes: [
        "Menulis 10% atau 5% tanpa dikalikan dengan D4.",
        "Salah menaruh titik nol pada angka 1000000.",
      ],
    },
    independentChallenge: {
      jobTitle: "Rekap Penjualan & Komisi Tim Sales (Periode 2)",
      situation:
        "Tim penjualan mencatat penjualan periode berikutnya untuk 4 sales dengan aturan komisi yang sama: komisi 10% jika Total Penjualan >= 1000000, dan 5% jika di bawah 1000000.",
      goal: "Melengkapi Total Penjualan, Komisi tiap sales, serta baris Total.",
      tables: [
        {
          title: "REKAP PENJUALAN & KOMISI TIM SALES - PERIODE 2",
          startRowNumber: 4,
          headers: [
            "Nama Sales",
            "Unit Terjual",
            "Harga Satuan",
            "Total Penjualan",
            "Komisi",
          ],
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
        "Hitung Total Penjualan (Unit Terjual * Harga Satuan) di D4:D7, hitung Komisi (10% jika Total Penjualan >= 1000000, selain itu 5%) di E4:E7, lalu hitung Total pada B8:E8 menggunakan SUM.",
      acceptanceCriteria: [
        "Seluruh sel target pada D4:E7 dan B8:E8 berisi rumus dan nilai yang sesuai.",
      ],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [1200000, 840000, 1080000, 1320000] },
        {
          target: "E4:E7",
          formula: "=IF(D4>=1000000,D4*0.1,D4*0.05)",
          expectedValue: [120000, 42000, 108000, 132000],
        },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 37 },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 480000 },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 4440000 },
        { target: "E8", formula: "=SUM(E4:E7)", expectedValue: 402000 },
      ],
      commonMistakes: [
        "Lupa menggunakan tanda = di depan rumus.",
        "Menghitung komisi dari Unit Terjual alih-alih dari Total Penjualan.",
      ],
    },
  },
];