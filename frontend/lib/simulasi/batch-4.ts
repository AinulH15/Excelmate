import { CaseStudy } from "./types";

export const BATCH_4_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-16",
    batch: "Batch 4",
    title: "Rekap Lembur Karyawan & Total Jam Lembur",
    category: "HR dan Proyek Operasional",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf HR, kamu merekap jam lembur karyawan selama dua pekan dan menghitung total serta rata-rata jam lembur.",
    learningObjectives: [
      "Menjumlahkan jam lembur dengan SUM dan menghitung rata-rata dengan AVERAGE.",
    ],
    competencies: ["Rekap jam lembur per karyawan.", "Analisis rata-rata lembur."],
    allowedFormulas: ["SUM", "AVERAGE"],
    guidedPractice: {
      jobTitle: "Rekap Lembur Karyawan",
      situation:
        "Jam lembur Pekan 1 ada di kolom B dan Pekan 2 di kolom C. Hitung Total Lembur (D4:D7) dan Rata-rata Lembur (E4:E7).",
      goal: "Mengisi kolom D4:D7 dengan SUM dan E4:E7 dengan AVERAGE.",
      tables: [
        {
          title: "REKAP JAM LEMBUR KARYAWAN",
          startRowNumber: 4,
          headers: ["Karyawan", "Pekan 1", "Pekan 2", "Total Lembur", "Rata-Rata"],
          rows: [
            ["Lukman", 6, 4, "", ""],
            ["Maya", 3, 5, "", ""],
            ["Novi", 8, 6, "", ""],
            ["Omar", 2, 4, "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total Lembur (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =SUM(B4:C4) pada tiap baris karyawan.",
          availableData: "Pekan 1 (kolom B) dan Pekan 2 (kolom C).",
          concepts: ["SUM"],
          exampleFormula: "=SUM(B4:C4)",
          expectedOutput: "D4 = 10, D5 = 8, D6 = 14, D7 = 6.",
          rationale: "Mengetahui total jam lembur tiap karyawan.",
          tip: "Rentang tiap baris adalah B4:C4 sampai B7:C7.",
        },
        {
          taskNumber: 2,
          title: "Hitung Rata-Rata Lembur (E4:E7)",
          targetRange: "E4:E7",
          instruction: "Gunakan =AVERAGE(B4:C4) pada tiap baris karyawan.",
          availableData: "Pekan 1 (kolom B) dan Pekan 2 (kolom C).",
          concepts: ["AVERAGE"],
          exampleFormula: "=AVERAGE(B4:C4)",
          expectedOutput: "E4 = 5, E5 = 4, E6 = 7, E7 = 3.",
          rationale: "Melihat rata-rata jam lembur per pekan.",
          tip: "Gunakan AVERAGE pada rentang B4:C4.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan E4:E7 terisi dengan tepat."],
      answerKey: [
        { target: "D4:D7", formula: "=SUM(B4:C4)", expectedValue: [10, 8, 14, 6] },
        { target: "E4:E7", formula: "=AVERAGE(B4:C4)", expectedValue: [5, 4, 7, 3] },
      ],
      commonMistakes: ["Menjumlahkan kolom Total Lembur ke dalam AVERAGE."],
    },
    independentChallenge: {
      jobTitle: "Rekap Lembur Tim Teknis",
      situation:
        "Empat staf teknis memiliki jam lembur Pekan 1 (kolom B) dan Pekan 2 (kolom C). Hitung Total Lembur (D4:D7) dan Rata-rata (E4:E7).",
      goal: "Melengkapi D4:D7 dan E4:E7.",
      tables: [
        {
          title: "REKAP LEMBUR TIM TEKNIS",
          startRowNumber: 4,
          headers: ["Staf", "Pekan 1", "Pekan 2", "Total Lembur", "Rata-Rata"],
          rows: [
            ["Putra", 5, 5, "", ""],
            ["Qori", 4, 2, "", ""],
            ["Raka", 7, 9, "", ""],
            ["Salsa", 3, 3, "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =SUM(B4:C4) dan E4:E7 dengan =AVERAGE(B4:C4).",
      acceptanceCriteria: ["D4:D7 = [10, 6, 16, 6] dan E4:E7 = [5, 3, 8, 3]."],
      answerKey: [
        { target: "D4:D7", formula: "=SUM(B4:C4)", expectedValue: [10, 6, 16, 6] },
        { target: "E4:E7", formula: "=AVERAGE(B4:C4)", expectedValue: [5, 3, 8, 3] },
      ],
      commonMistakes: ["Lupa tanda = di depan rumus."],
    },
  },
  {
    id: "SC-17",
    batch: "Batch 4",
    title: "Status Penyelesaian Tugas Proyek (Tepat Waktu / Terlambat)",
    category: "HR dan Proyek Operasional",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai project coordinator, kamu mengevaluasi hari penyelesaian tugas terhadap batas waktu (SLA) 5 hari.",
    learningObjectives: [
      "Menggunakan IF untuk menilai ketepatan waktu penyelesaian tugas.",
    ],
    competencies: ["Evaluasi batas waktu dengan <= menggunakan IF."],
    allowedFormulas: ["IF", "COUNTIF"],
    guidedPractice: {
      jobTitle: "Evaluasi Ketepatan Waktu Tugas Proyek",
      situation:
        "Tugas selesai dalam <= 5 hari berstatus 'Tepat Waktu', sedangkan lebih dari 5 hari berstatus 'Terlambat'.",
      goal: "Mengisi kolom Status (C4:C7) dengan IF dan jumlah 'Terlambat' di B9.",
      tables: [
        {
          title: "DURASI PENYELESAIAN TUGAS PROYEK",
          startRowNumber: 4,
          headers: ["Tugas", "Hari Selesai", "Status"],
          rows: [
            ["Desain UI", 4, ""],
            ["Setup Database", 6, ""],
            ["Pengujian API", 5, ""],
            ["Dokumentasi", 7, ""],
            ["Jumlah Terlambat", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Isi Status Ketepatan Waktu (C4:C7)",
          targetRange: "C4:C7",
          instruction: "Gunakan =IF(B4<=5,\"Tepat Waktu\",\"Terlambat\") pada C4:C7.",
          availableData: "Hari selesai di kolom B.",
          concepts: ["IF"],
          exampleFormula: "=IF(B4<=5,\"Tepat Waktu\",\"Terlambat\")",
          expectedOutput: "C4: Tepat Waktu, C5: Terlambat, C6: Tepat Waktu, C7: Terlambat.",
          rationale: "Memantau tugas yang melewati batas waktu 5 hari.",
          tip: "Hari ke-5 masih Tepat Waktu karena memakai <= 5.",
        },
        {
          taskNumber: 2,
          title: "Hitung Tugas Terlambat (B8)",
          targetRange: "B8",
          instruction: "Gunakan =COUNTIF(C4:C7,\"Terlambat\") di sel B8.",
          availableData: "Status pada C4:C7.",
          concepts: ["COUNTIF"],
          exampleFormula: "=COUNTIF(C4:C7,\"Terlambat\")",
          expectedOutput: "2",
          rationale: "Mengetahui jumlah tugas yang terlambat.",
          tip: "Pastikan C4:C7 sudah terisi status terlebih dahulu.",
        },
      ],
      acceptanceCriteria: ["C4:C7 terisi tepat dan B8 bernilai 2."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4<=5,\"Tepat Waktu\",\"Terlambat\")",
          expectedValue: ["Tepat Waktu", "Terlambat", "Tepat Waktu", "Terlambat"],
        },
        { target: "B8", formula: "=COUNTIF(C4:C7,\"Terlambat\")", expectedValue: 2 },
      ],
      commonMistakes: ["Salah mengeja teks 'Tepat Waktu' atau 'Terlambat'."],
    },
    independentChallenge: {
      jobTitle: "Evaluasi SLA Tiket Support",
      situation:
        "Tiket selesai dalam <= 5 hari berstatus 'Tepat Waktu', lebih dari 5 hari berstatus 'Terlambat'. Hitung jumlah 'Terlambat' di B8.",
      goal: "Melengkapi C4:C7 dengan IF dan B8 dengan COUNTIF.",
      tables: [
        {
          title: "SLA PENYELESAIAN TIKET",
          startRowNumber: 4,
          headers: ["Tiket", "Hari Selesai", "Status"],
          rows: [
            ["TK-101", 3, ""],
            ["TK-102", 5, ""],
            ["TK-103", 8, ""],
            ["TK-104", 2, ""],
            ["Jumlah Terlambat", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi C4:C7 dengan =IF(B4<=5,\"Tepat Waktu\",\"Terlambat\") dan B8 dengan =COUNTIF(C4:C7,\"Terlambat\").",
      acceptanceCriteria: ["B8 menghasilkan 1."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4<=5,\"Tepat Waktu\",\"Terlambat\")",
          expectedValue: ["Tepat Waktu", "Tepat Waktu", "Terlambat", "Tepat Waktu"],
        },
        { target: "B8", formula: "=COUNTIF(C4:C7,\"Terlambat\")", expectedValue: 1 },
      ],
      commonMistakes: ["Menggunakan COUNTIF pada kolom angka hari alih-alih kolom status."],
    },
  },
  {
    id: "SC-18",
    batch: "Batch 4",
    title: "Total Biaya Proyek per Divisi dengan SUMIF",
    category: "HR dan Proyek Operasional",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai PMO junior, kamu menjumlahkan biaya proyek berdasarkan divisi 'IT' dan 'Operasional'.",
    learningObjectives: [
      "Menjumlahkan nilai biaya bersyarat per divisi dengan SUMIF.",
    ],
    competencies: ["Pengelompokan anggaran per divisi memakai SUMIF."],
    allowedFormulas: ["SUMIF"],
    guidedPractice: {
      jobTitle: "Rekap Biaya Proyek per Divisi",
      situation:
        "Proyek memiliki Divisi di kolom B dan Biaya di kolom C. Hitung total biaya divisi 'IT' di C10 dan 'Operasional' di C11.",
      goal: "Mengisi C10 dan C11 dengan SUMIF.",
      tables: [
        {
          title: "DAFTAR BIAYA PROYEK",
          startRowNumber: 4,
          headers: ["Nama Proyek", "Divisi", "Biaya"],
          rows: [
            ["Portal Internal", "IT", 4500000],
            ["Audit Gudang", "Operasional", 2200000],
            ["Backup Server", "IT", 3000000],
            ["Pelatihan K3", "Operasional", 1800000],
            ["Upgrade Jaringan", "IT", 2500000],
            ["Total IT", "", ""],
            ["Total Operasional", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total Biaya IT (C9)",
          targetRange: "C9",
          instruction: "Gunakan =SUMIF(B4:B8,\"IT\",C4:C8).",
          availableData: "Divisi di B4:B8 dan Biaya di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"IT\",C4:C8)",
          expectedOutput: "10000000",
          rationale: "Mengetahui total belanja proyek divisi IT.",
          tip: "Periksa tanda kutip pada kriteria \"IT\".",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Biaya Operasional (C10)",
          targetRange: "C10",
          instruction: "Gunakan =SUMIF(B4:B8,\"Operasional\",C4:C8).",
          availableData: "Divisi di B4:B8 dan Biaya di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"Operasional\",C4:C8)",
          expectedOutput: "4000000",
          rationale: "Mengetahui total belanja proyek divisi Operasional.",
          tip: "Pastikan rentang baris sama persis.",
        },
      ],
      acceptanceCriteria: ["C9 = 10000000 dan C10 = 4000000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"IT\",C4:C8)", expectedValue: 10000000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Operasional\",C4:C8)", expectedValue: 4000000 },
      ],
      commonMistakes: ["Menukar kolom kriteria dan kolom angka pada SUMIF."],
    },
    independentChallenge: {
      jobTitle: "Rekap Anggaran Inisiatif Divisi",
      situation:
        "Lima inisiatif memiliki Divisi ('IT' atau 'Operasional') di kolom B dan Anggaran di kolom C. Hitung Total IT di C9 dan Total Operasional di C10.",
      goal: "Melengkapi C9 dan C10 dengan SUMIF.",
      tables: [
        {
          title: "ANGGARAN INISIATIF DIVISI",
          startRowNumber: 4,
          headers: ["Inisiatif", "Divisi", "Anggaran"],
          rows: [
            ["Automasi Laporan", "IT", 3500000],
            ["Standar SOP", "Operasional", 1500000],
            ["Keamanan Akun", "IT", 2000000],
            ["Tata Ruang", "Operasional", 2500000],
            ["Migrasi Cloud", "IT", 4000000],
            ["Total IT", "", ""],
            ["Total Operasional", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan SUMIF pada B4:B8 dan C4:C8 untuk mengisi C9 dan C10.",
      acceptanceCriteria: ["C9 = 9500000 dan C10 = 4000000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"IT\",C4:C8)", expectedValue: 9500000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Operasional\",C4:C8)", expectedValue: 4000000 },
      ],
      commonMistakes: ["Salah menuliskan nama divisi."],
    },
  },
  {
    id: "SC-19",
    batch: "Batch 4",
    title: "Estimasi Durasi & Rata-Rata Penyelesaian Sprint",
    category: "HR dan Proyek Operasional",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai scrum master muda, kamu menghitung total jam kerja sprint dan rata-rata jam per anggota tim.",
    learningObjectives: [
      "Menggunakan SUM, AVERAGE, MAX, dan MIN untuk evaluasi jam sprint.",
    ],
    competencies: ["Merekap jam kerja sprint dengan SUM dan AVERAGE.", "Menemukan nilai tertinggi/terendah dengan MAX dan MIN."],
    allowedFormulas: ["SUM", "AVERAGE", "MAX", "MIN"],
    guidedPractice: {
      jobTitle: "Evaluasi Jam Kerja Sprint Tim",
      situation:
        "Empat anggota tim mencatat jam kerja sprint di B4:B7. Hitung Total di B8, Rata-rata di B9, Tertinggi di B10, dan Terendah di B11.",
      goal: "Mengisi sel ringkasan B8:B11.",
      tables: [
        {
          title: "JAM KERJA SPRINT TIM",
          startRowNumber: 4,
          headers: ["Anggota", "Jam Sprint"],
          rows: [
            ["Tariq", 36],
            ["Ulya", 40],
            ["Vira", 32],
            ["Wahyu", 44],
            ["Total", ""],
            ["Rata-Rata", ""],
            ["Tertinggi", ""],
            ["Terendah", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total & Rata-Rata (B8:B9)",
          targetRange: "B8:B9",
          instruction: "Isi B8 dengan =SUM(B4:B7) dan B9 dengan =AVERAGE(B4:B7).",
          availableData: "Jam sprint pada B4:B7.",
          concepts: ["SUM", "AVERAGE"],
          exampleFormula: "=SUM(B4:B7)",
          expectedOutput: "B8 = 142 dan B9 = 35.5.",
          rationale: "Mengetahui total kapasitas sprint dan rata-rata per orang.",
          tip: "Periksa jumlah jam tiap baris sebelum menjumlahkan.",
        },
        {
          taskNumber: 2,
          title: "Hitung Tertinggi & Terendah (B10:B11)",
          targetRange: "B10:B11",
          instruction: "Isi B10 dengan =MAX(B4:B7) dan B11 dengan =MIN(B4:B7).",
          availableData: "Jam sprint pada B4:B7.",
          concepts: ["MAX", "MIN"],
          exampleFormula: "=MAX(B4:B7)",
          expectedOutput: "B10 = 44 dan B11 = 32.",
          rationale: "Memantau distribusi beban jam antar anggota tim.",
          tip: "Gunakan rentang B4:B7.",
        },
      ],
      acceptanceCriteria: ["B8:B11 terisi rumus yang tepat."],
      answerKey: [
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 142 },
        { target: "B9", formula: "=AVERAGE(B4:B7)", expectedValue: 35.5 },
        { target: "B10", formula: "=MAX(B4:B7)", expectedValue: 44 },
        { target: "B11", formula: "=MIN(B4:B7)", expectedValue: 32 },
      ],
      commonMistakes: ["Salah menjumlahkan angka 36+40+32+44 = 152 (pastikan cek hasil evaluasi)."],
    },
    independentChallenge: {
      jobTitle: "Evaluasi Jam Kerja Sprint Berikutnya",
      situation:
        "Empat anggota tim mencatat jam kerja sprint baru di B4:B7. Lengkapi Total (B8), Rata-rata (B9), Tertinggi (B10), dan Terendah (B11).",
      goal: "Mengisi B8:B11 menggunakan SUM, AVERAGE, MAX, dan MIN.",
      tables: [
        {
          title: "JAM KERJA SPRINT BERIKUTNYA",
          startRowNumber: 4,
          headers: ["Anggota", "Jam Sprint"],
          rows: [
            ["Tariq", 38],
            ["Ulya", 34],
            ["Vira", 40],
            ["Wahyu", 36],
            ["Total", ""],
            ["Rata-Rata", ""],
            ["Tertinggi", ""],
            ["Terendah", ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan SUM di B8, AVERAGE di B9, MAX di B10, dan MIN di B11 pada rentang B4:B7.",
      acceptanceCriteria: ["B8 = 148, B9 = 37, B10 = 40, B11 = 34."],
      answerKey: [
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 148 },
        { target: "B9", formula: "=AVERAGE(B4:B7)", expectedValue: 37 },
        { target: "B10", formula: "=MAX(B4:B7)", expectedValue: 40 },
        { target: "B11", formula: "=MIN(B4:B7)", expectedValue: 34 },
      ],
      commonMistakes: ["Menulis nilai statis tanpa tanda =."],
    },
  },
  {
    id: "SC-20",
    batch: "Batch 4",
    title: "Rekap Kehadiran Rapat & Persentase Hadir",
    category: "HR dan Proyek Operasional",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai sekretaris tim, kamu merekap jumlah sesi hadir dari total sesi rapat dan menghitung rasio kehadirannya.",
    learningObjectives: [
      "Menghitung rasio/persentase kehadiran dengan pembagian (/) dan menjumlahkan total sesi (SUM).",
    ],
    competencies: ["Pembagian antar-sel (/) untuk rasio.", "Penjumlahan dengan SUM."],
    allowedFormulas: ["SUM", "/"],
    guidedPractice: {
      jobTitle: "Rekap Kehadiran Rapat Mingguan",
      situation:
        "Total sesi rapat ada di kolom B dan Jumlah Hadir di kolom C. Rasio Hadir dihitung sebagai Jumlah Hadir / Total Sesi (C/B).",
      goal: "Mengisi Rasio Hadir (D4:D7) dan Total Hadir (C8).",
      tables: [
        {
          title: "REKAP KEHADIRAN RAPAT",
          startRowNumber: 4,
          headers: ["Peserta", "Total Sesi", "Hadir", "Rasio Hadir"],
          rows: [
            ["Yani", 10, 9, ""],
            ["Zain", 10, 8, ""],
            ["Amel", 10, 10, ""],
            ["Bima", 10, 7, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Rasio Hadir (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =C4/B4 untuk membagi Hadir dengan Total Sesi.",
          availableData: "Total Sesi di kolom B dan Hadir di kolom C.",
          concepts: ["/"],
          exampleFormula: "=C4/B4",
          expectedOutput: "D4 = 0.9, D5 = 0.8, D6 = 1, D7 = 0.7.",
          rationale: "Mengetahui proporsi kehadiran tiap peserta.",
          tip: "Pastikan Hadir (C4) dibagi Total Sesi (B4).",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Sesi Hadir (C8)",
          targetRange: "C8",
          instruction: "Gunakan =SUM(C4:C7) di sel C8.",
          availableData: "Kolom Hadir pada C4:C7.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(C4:C7)",
          expectedOutput: "34",
          rationale: "Mengetahui akumulasi kehadiran seluruh peserta.",
          tip: "Gunakan SUM pada rentang C4:C7.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan C8 terisi dengan benar."],
      answerKey: [
        { target: "D4:D7", formula: "=C4/B4", expectedValue: [0.9, 0.8, 1, 0.7] },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 34 },
      ],
      commonMistakes: ["Terbalik membagi B4/C4."],
    },
    independentChallenge: {
      jobTitle: "Rekap Kehadiran Sesi Briefing",
      situation:
        "Empat peserta memiliki Total Sesi (kolom B) dan Hadir (kolom C). Hitung Rasio Hadir (D4:D7) dan Total Hadir di C8.",
      goal: "Melengkapi D4:D7 dengan pembagian dan C8 dengan SUM.",
      tables: [
        {
          title: "REKAP KEHADIRAN BRIEFING",
          startRowNumber: 4,
          headers: ["Peserta", "Total Sesi", "Hadir", "Rasio Hadir"],
          rows: [
            ["Candra", 8, 8, ""],
            ["Dian", 8, 6, ""],
            ["Erwin", 8, 7, ""],
            ["Fita", 8, 8, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =C4/B4 dan C8 dengan =SUM(C4:C7).",
      acceptanceCriteria: ["C8 menghasilkan 29."],
      answerKey: [
        { target: "D4:D7", formula: "=C4/B4", expectedValue: [1, 0.75, 0.875, 1] },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 29 },
      ],
      commonMistakes: ["Salah menaruh referensi kolom."],
    },
  },
];