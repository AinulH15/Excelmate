import { CaseStudy } from "./types";

export const BATCH_1_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-01",
    batch: "Batch 1",
    title: "Rekap Absensi & Jam Kerja Mingguan Staf",
    category: "Operasional dan Administrasi",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai admin operasional, kamu merekap jam kerja harian staf selama 5 hari kerja dan menghitung total jam serta rata-rata jam kerja tiap orang.",
    learningObjectives: [
      "Menjumlahkan data per baris dengan SUM dan menghitung rata-rata dengan AVERAGE.",
    ],
    competencies: [
      "Menyusun rumus SUM pada rentang sel horizontal.",
      "Menghitung rata-rata jam kerja menggunakan AVERAGE.",
    ],
    allowedFormulas: ["SUM", "AVERAGE"],
    guidedPractice: {
      jobTitle: "Rekap Jam Kerja Staf Mingguan",
      situation:
        "Kepala divisi meminta rekap jam kerja 4 staf dari Senin sampai Kamis (4 hari) agar total jam dan rata-rata harian terlihat jelas.",
      goal: "Mengisi kolom Total Jam (F4:F7) dan Rata-rata (G4:G7) untuk setiap staf.",
      tables: [
        {
          title: "REKAP JAM KERJA MINGGUAN STAF",
          startRowNumber: 4,
          headers: ["Nama Staf", "Senin", "Selasa", "Rabu", "Kamis", "Total Jam", "Rata-Rata"],
          rows: [
            ["Ayu", 8, 8, 7, 8, "", ""],
            ["Rizky", 7, 8, 8, 9, "", ""],
            ["Nadia", 8, 6, 8, 8, "", ""],
            ["Fajar", 9, 8, 8, 7, "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total Jam Kerja (F4:F7)",
          targetRange: "F4:F7",
          instruction: "Jumlahkan jam kerja Senin s.d. Kamis (B4:E4) menggunakan =SUM(B4:E4).",
          availableData: "Jam kerja harian pada kolom B sampai kolom E.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(B4:E4)",
          expectedOutput: "F4 = 31, F5 = 32, F6 = 30, F7 = 32.",
          rationale: "Mengetahui akumulasi jam kerja tiap staf dalam periode berjalan.",
          tip: "Gunakan titik dua (:) untuk menyatakan rentang sel berurutan.",
        },
        {
          taskNumber: 2,
          title: "Hitung Rata-Rata Jam per Hari (G4:G7)",
          targetRange: "G4:G7",
          instruction: "Hitung rata-rata jam kerja per hari (B4:E4) menggunakan =AVERAGE(B4:E4).",
          availableData: "Jam kerja harian pada kolom B sampai kolom E.",
          concepts: ["AVERAGE"],
          exampleFormula: "=AVERAGE(B4:E4)",
          expectedOutput: "G4 = 7.75, G5 = 8, G6 = 7.5, G7 = 8.",
          rationale: "Memantau konsistensi jam kerja harian staf.",
          tip: "AVERAGE mengabaikan sel kosong dan otomatis membagi dengan jumlah data.",
        },
      ],
      acceptanceCriteria: ["Kolom Total Jam dan Rata-Rata terisi rumus yang valid."],
      answerKey: [
        { target: "F4:F7", formula: "=SUM(B4:E4)", expectedValue: [31, 32, 30, 32] },
        { target: "G4:G7", formula: "=AVERAGE(B4:E4)", expectedValue: [7.75, 8, 7.5, 8] },
      ],
      commonMistakes: ["Menjumlahkan sampai kolom Total Jam sehingga terjadi circular reference."],
    },
    independentChallenge: {
      jobTitle: "Rekap Jam Kerja Tim Gudang",
      situation:
        "Tim gudang mencatat jam kerja shift pagi selama 4 hari untuk 4 petugas. Kamu diminta menghitung total jam dan rata-rata jam kerja masing-masing.",
      goal: "Melengkapi Total Jam (F4:F7) dan Rata-Rata (G4:G7).",
      tables: [
        {
          title: "REKAP JAM KERJA TIM GUDANG",
          startRowNumber: 4,
          headers: ["Nama Petugas", "Senin", "Selasa", "Rabu", "Kamis", "Total Jam", "Rata-Rata"],
          rows: [
            ["Hendra", 8, 9, 8, 8, "", ""],
            ["Sari", 7, 7, 8, 8, "", ""],
            ["Yoga", 8, 8, 7, 9, "", ""],
            ["Dewi", 6, 8, 8, 8, "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi F4:F7 dengan =SUM(B4:E4) dan G4:G7 dengan =AVERAGE(B4:E4) sesuai baris masing-masing.",
      acceptanceCriteria: ["Seluruh sel F4:G7 terisi rumus yang tepat."],
      answerKey: [
        { target: "F4:F7", formula: "=SUM(B4:E4)", expectedValue: [33, 30, 32, 30] },
        { target: "G4:G7", formula: "=AVERAGE(B4:E4)", expectedValue: [8.25, 7.5, 8, 7.5] },
      ],
      commonMistakes: ["Salah menuliskan nomor baris saat berpindah dari baris 4 ke baris 7."],
    },
  },
  {
    id: "SC-02",
    batch: "Batch 1",
    title: "Selisih Anggaran & Realisasi Pengeluaran Divisi",
    category: "Operasional dan Administrasi",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai staf keuangan junior, kamu membandingkan anggaran yang disetujui dengan realisasi pengeluaran tiap pos biaya dan menghitung selisihnya.",
    learningObjectives: [
      "Melakukan pengurangan antar-sel dan menjumlahkan total anggaran, realisasi, serta selisih.",
    ],
    competencies: [
      "Menghitung selisih biaya dengan operator pengurangan (-).",
      "Merekap total kolom menggunakan SUM.",
    ],
    allowedFormulas: ["SUM", "-"],
    guidedPractice: {
      jobTitle: "Laporan Selisih Anggaran Divisi",
      situation:
        "Setiap pos pengeluaran memiliki Anggaran (kolom B) dan Realisasi (kolom C). Selisih dihitung sebagai Anggaran dikurangi Realisasi (B - C).",
      goal: "Menghitung Selisih per pos (D4:D7) serta Total di baris 8 (B8:D8).",
      tables: [
        {
          title: "ANGGARAN VS REALISASI PENGELUARAN",
          startRowNumber: 4,
          headers: ["Pos Biaya", "Anggaran", "Realisasi", "Selisih"],
          rows: [
            ["ATK & Perlengkapan", 500000, 420000, ""],
            ["Konsumsi Rapat", 750000, 800000, ""],
            ["Transportasi", 600000, 510000, ""],
            ["Internet Kantor", 450000, 450000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Selisih Tiap Pos (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Kurangi Anggaran dengan Realisasi menggunakan rumus =B4-C4.",
          availableData: "Anggaran di kolom B dan Realisasi di kolom C.",
          concepts: ["-"],
          exampleFormula: "=B4-C4",
          expectedOutput: "D4 = 80000, D5 = -50000, D6 = 90000, D7 = 0.",
          rationale: "Mengidentifikasi pos yang hemat (positif) atau melebihi anggaran (negatif).",
          tip: "Nilai negatif berarti realisasi lebih besar daripada anggaran.",
        },
        {
          taskNumber: 2,
          title: "Hitung Baris Total (B8:D8)",
          targetRange: "B8:D8",
          instruction: "Gunakan =SUM(B4:B7), =SUM(C4:C7), dan =SUM(D4:D7) pada baris Total.",
          availableData: "Baris 4 sampai baris 7 di kolom B, C, dan D.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(D4:D7)",
          expectedOutput: "B8 = 2300000, C8 = 2180000, D8 = 120000.",
          rationale: "Memastikan total anggaran dikurangi total realisasi sama dengan total selisih.",
          tip: "Cek apakah 2300000 - 2180000 sama dengan 120000.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan B8:D8 terisi rumus yang akurat."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [80000, -50000, 90000, 0] },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 2300000 },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 2180000 },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 120000 },
      ],
      commonMistakes: ["Terbalik mengurangkan C4-B4 sehingga tanda plus/minus terbalik."],
    },
    independentChallenge: {
      jobTitle: "Selisih Anggaran Acara Bulanan",
      situation:
        "Panitia kegiatan menyusun perbandingan anggaran dan realisasi untuk 4 kebutuhan acara dengan aturan Selisih = Anggaran - Realisasi.",
      goal: "Melengkapi Selisih (D4:D7) dan baris Total (B8:D8).",
      tables: [
        {
          title: "ANGGARAN VS REALISASI ACARA",
          startRowNumber: 4,
          headers: ["Kebutuhan", "Anggaran", "Realisasi", "Selisih"],
          rows: [
            ["Sewa Tempat", 1500000, 1500000, ""],
            ["Cetak Banner", 400000, 350000, ""],
            ["Snack Peserta", 900000, 960000, ""],
            ["Dokumentasi", 500000, 475000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Hitung selisih di D4:D7 dengan =B4-C4 dan total masing-masing kolom di B8:D8 menggunakan SUM.",
      acceptanceCriteria: ["Seluruh sel target pada D4:D7 dan B8:D8 terisi dengan benar."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [0, 50000, -60000, 25000] },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 3300000 },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 3285000 },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 15000 },
      ],
      commonMistakes: ["Mengetik angka manual alih-alih menulis rumus."],
    },
  },
  {
    id: "SC-03",
    batch: "Batch 1",
    title: "Monitoring Nilai Tertinggi, Terendah & Rata-Rata Penilaian",
    category: "Operasional dan Administrasi",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai koordinator pelatihan, kamu meringkas skor uji kompetensi peserta untuk mengetahui nilai tertinggi, terendah, dan rata-rata tiap modul.",
    learningObjectives: [
      "Menggunakan MAX, MIN, dan AVERAGE untuk membaca sebaran skor peserta.",
    ],
    competencies: [
      "Mencari nilai maksimum dengan MAX.",
      "Mencari nilai minimum dengan MIN.",
      "Menghitung rata-rata skor dengan AVERAGE.",
    ],
    allowedFormulas: ["MAX", "MIN", "AVERAGE"],
    guidedPractice: {
      jobTitle: "Rekap Skor Uji Kompetensi Peserta",
      situation:
        "Terdapat 5 peserta dengan skor uji modul pada kolom B. Koordinator ingin melihat skor Tertinggi, Terendah, dan Rata-rata di tabel ringkasan bawah.",
      goal: "Mengisi sel B10 (Tertinggi), B11 (Terendah), dan B12 (Rata-rata).",
      tables: [
        {
          title: "DAFTAR SKOR PESERTA PELATIHAN",
          startRowNumber: 4,
          headers: ["Nama Peserta", "Skor"],
          rows: [
            ["Rafi", 85],
            ["Melati", 92],
            ["Doni", 74],
            ["Citra", 88],
            ["Bagas", 79],
            ["Tertinggi", ""],
            ["Terendah", ""],
            ["Rata-Rata", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Cari Skor Tertinggi (B9)",
          targetRange: "B9",
          instruction: "Gunakan =MAX(B4:B8) untuk mengambil skor terbesar dari daftar peserta.",
          availableData: "Skor 5 peserta pada rentang B4:B8.",
          concepts: ["MAX"],
          exampleFormula: "=MAX(B4:B8)",
          expectedOutput: "92",
          rationale: "Mengetahui pencapaian terbaik peserta.",
          tip: "Pastikan rentang hanya mencakup skor peserta (B4:B8).",
        },
        {
          taskNumber: 2,
          title: "Cari Skor Terendah & Rata-Rata (B10:B11)",
          targetRange: "B10:B11",
          instruction: "Isi B10 dengan =MIN(B4:B8) dan B11 dengan =AVERAGE(B4:B8).",
          availableData: "Skor 5 peserta pada rentang B4:B8.",
          concepts: ["MIN", "AVERAGE"],
          exampleFormula: "=MIN(B4:B8)",
          expectedOutput: "B10 = 74 dan B11 = 83.6.",
          rationale: "Melihat batas bawah nilai dan rata-rata kelas.",
          tip: "Gunakan AVERAGE untuk rata-rata, bukan menjumlahkan manual.",
        },
      ],
      acceptanceCriteria: ["B9, B10, dan B11 berisi rumus MAX, MIN, dan AVERAGE yang tepat."],
      answerKey: [
        { target: "B9", formula: "=MAX(B4:B8)", expectedValue: 92 },
        { target: "B10", formula: "=MIN(B4:B8)", expectedValue: 74 },
        { target: "B11", formula: "=AVERAGE(B4:B8)", expectedValue: 83.6 },
      ],
      commonMistakes: ["Menukar fungsi MAX dan MIN."],
    },
    independentChallenge: {
      jobTitle: "Ringkasan Skor Kuis Batch Berikutnya",
      situation:
        "Lima peserta lain mengikuti kuis evaluasi. Kamu perlu menampilkan skor Tertinggi, Terendah, dan Rata-rata pada baris ringkasan.",
      goal: "Melengkapi B9 (Tertinggi), B10 (Terendah), dan B11 (Rata-rata).",
      tables: [
        {
          title: "DAFTAR SKOR KUIS EVALUASI",
          startRowNumber: 4,
          headers: ["Nama Peserta", "Skor"],
          rows: [
            ["kevin", 81],
            ["Laras", 95],
            ["Tegar", 70],
            ["Wulan", 86],
            ["Zaki", 78],
            ["Tertinggi", ""],
            ["Terendah", ""],
            ["Rata-Rata", ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan MAX di B9, MIN di B10, dan AVERAGE di B11 untuk rentang skor B4:B8.",
      acceptanceCriteria: ["Ketiga sel ringkasan menghasilkan 95, 70, dan 82."],
      answerKey: [
        { target: "B9", formula: "=MAX(B4:B8)", expectedValue: 95 },
        { target: "B10", formula: "=MIN(B4:B8)", expectedValue: 70 },
        { target: "B11", formula: "=AVERAGE(B4:B8)", expectedValue: 82 },
      ],
      commonMistakes: ["Salah mengetik nama fungsi AVERAGE."],
    },
  },
  {
    id: "SC-04",
    batch: "Batch 1",
    title: "Status Kelulusan Ujian Berdasarkan Batas Nilai",
    category: "Operasional dan Administrasi",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai admin akademik, kamu menentukan status kelulusan peserta berdasarkan batas minimal kelulusan 75 poin.",
    learningObjectives: [
      "Menerapkan fungsi IF untuk menghasilkan label teks status berdasarkan syarat angka.",
    ],
    competencies: [
      "Menulis ekspresi logika pembanding (>=).",
      "Mengembalikan nilai teks yang berbeda menggunakan IF.",
    ],
    allowedFormulas: ["IF"],
    guidedPractice: {
      jobTitle: "Penentuan Status Kelulusan Peserta",
      situation:
        "Batas lulus adalah nilai >= 75. Jika nilai >= 75 maka status 'Lulus', selain itu 'Remedial'.",
      goal: "Mengisi kolom Status (C4:C7) menggunakan rumus IF.",
      tables: [
        {
          title: "HASIL UJIAN & STATUS KELULUSAN",
          startRowNumber: 4,
          headers: ["Nama", "Nilai", "Status"],
          rows: [
            ["Andi", 82, ""],
            ["Bela", 68, ""],
            ["Cahyo", 75, ""],
            ["Dina", 74, ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Isi Status Kelulusan (C4:C7)",
          targetRange: "C4:C7",
          instruction: "Gunakan =IF(B4>=75,\"Lulus\",\"Remedial\") pada tiap baris peserta.",
          availableData: "Nilai ujian di kolom B (B4:B7).",
          concepts: ["IF"],
          exampleFormula: "=IF(B4>=75,\"Lulus\",\"Remedial\")",
          expectedOutput: "Andi: Lulus, Bela: Remedial, Cahyo: Lulus, Dina: Remedial.",
          rationale: "Menstandarkan penentuan kelulusan tanpa pengecekan manual satu per satu.",
          tip: "Nilai 75 tepat juga lulus karena memakai >= 75.",
        },
      ],
      acceptanceCriteria: ["Seluruh sel pada C4:C7 menampilkan Lulus atau Remedial sesuai nilai."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4>=75,\"Lulus\",\"Remedial\")",
          expectedValue: ["Lulus", "Remedial", "Lulus", "Remedial"],
        },
      ],
      commonMistakes: ["Memakai > 75 sehingga nilai 75 ikut menjadi Remedial."],
    },
    independentChallenge: {
      jobTitle: "Status Kelulusan Seleksi Tahap 1",
      situation:
        "Peserta seleksi dinyatakan 'Lulus' jika nilai >= 75, dan 'Remedial' jika nilai di bawah 75.",
      goal: "Melengkapi kolom Status (C4:C7) dengan fungsi IF.",
      tables: [
        {
          title: "HASIL SELEKSI TAHAP 1",
          startRowNumber: 4,
          headers: ["Nama", "Nilai", "Status"],
          rows: [
            ["Eka", 90, ""],
            ["Farah", 75, ""],
            ["Gilang", 60, ""],
            ["Hana", 72, ""],
          ],
        },
      ],
      finalInstruction:
        "Tuliskan rumus IF pada C4:C7 untuk mengecek apakah nilai di kolom B >= 75.",
      acceptanceCriteria: ["C4:C7 berisi Lulus, Lulus, Remedial, Remedial."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4>=75,\"Lulus\",\"Remedial\")",
          expectedValue: ["Lulus", "Lulus", "Remedial", "Remedial"],
        },
      ],
      commonMistakes: ["Lupa tanda kutip ganda pada teks Lulus dan Remedial."],
    },
  },
  {
    id: "SC-05",
    batch: "Batch 1",
    title: "Menghitung Jumlah Data Sesuai Kriteria dengan COUNTIF",
    category: "Operasional dan Administrasi",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai admin rekapitulasi, kamu menghitung berapa banyak item atau catatan yang memenuhi kriteria tertentu menggunakan COUNTIF.",
    learningObjectives: [
      "Menghitung frekuensi data berdasarkan kriteria teks maupun angka dengan COUNTIF.",
    ],
    competencies: [
      "Menentukan rentang kriteria dan syarat pada COUNTIF.",
      "Membaca ringkasan jumlah item yang sesuai kategori/status.",
    ],
    allowedFormulas: ["COUNTIF", "SUM"],
    guidedPractice: {
      jobTitle: "Hitung Jumlah Tiket Berdasarkan Status",
      situation:
        "Daftar tiket layanan di kolom B memiliki status 'Selesai' atau 'Proses'. Kamu diminta menghitung berapa tiket yang 'Selesai' dan berapa yang 'Proses'.",
      goal: "Mengisi jumlah tiket 'Selesai' di B10 dan 'Proses' di B11.",
      tables: [
        {
          title: "DAFTAR STATUS TIKET LAYANAN",
          startRowNumber: 4,
          headers: ["ID Tiket", "Status"],
          rows: [
            ["TKT-01", "Selesai"],
            ["TKT-02", "Proses"],
            ["TKT-03", "Selesai"],
            ["TKT-04", "Selesai"],
            ["TKT-05", "Proses"],
            ["Total Selesai", ""],
            ["Total Proses", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Tiket Selesai (B9)",
          targetRange: "B9",
          instruction: "Hitung jumlah kemunculan 'Selesai' pada rentang B4:B8 dengan COUNTIF.",
          availableData: "Status tiket pada B4:B8.",
          concepts: ["COUNTIF"],
          exampleFormula: "=COUNTIF(B4:B8,\"Selesai\")",
          expectedOutput: "3",
          rationale: "Mengetahui jumlah tiket yang sudah tuntas ditangani.",
          tip: "Teks kriteria ditulis di dalam tanda kutip ganda.",
        },
        {
          taskNumber: 2,
          title: "Hitung Tiket Proses (B10)",
          targetRange: "B10",
          instruction: "Hitung jumlah kemunculan 'Proses' pada rentang B4:B8 dengan COUNTIF.",
          availableData: "Status tiket pada B4:B8.",
          concepts: ["COUNTIF"],
          exampleFormula: "=COUNTIF(B4:B8,\"Proses\")",
          expectedOutput: "2",
          rationale: "Mengetahui jumlah tiket yang masih berjalan.",
          tip: "Pastikan ejaan kata 'Proses' sama persis dengan di tabel.",
        },
      ],
      acceptanceCriteria: ["B9 bernilai 3 dan B10 bernilai 2."],
      answerKey: [
        { target: "B9", formula: "=COUNTIF(B4:B8,\"Selesai\")", expectedValue: 3 },
        { target: "B10", formula: "=COUNTIF(B4:B8,\"Proses\")", expectedValue: 2 },
      ],
      commonMistakes: ["Menggunakan SUM alih-alih COUNTIF untuk menghitung jumlah baris teks."],
    },
    independentChallenge: {
      jobTitle: "Rekap Jumlah Tugas Berdasarkan Status",
      situation:
        "Enam tugas harian tercatat dengan status 'Selesai' atau 'Proses'. Hitung berapa banyak yang 'Selesai' dan 'Proses'.",
      goal: "Mengisi B10 (Total Selesai) dan B11 (Total Proses) dengan COUNTIF.",
      tables: [
        {
          title: "REKAP STATUS TUGAS HARIAN",
          startRowNumber: 4,
          headers: ["Kode Tugas", "Status"],
          rows: [
            ["TSK-1", "Selesai"],
            ["TSK-2", "Selesai"],
            ["TSK-3", "Proses"],
            ["TSK-4", "Proses"],
            ["TSK-5", "Proses"],
            ["TSK-6", "Selesai"],
            ["Total Selesai", ""],
            ["Total Proses", ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan COUNTIF pada rentang B4:B9 untuk menghitung 'Selesai' di B10 dan 'Proses' di B11.",
      acceptanceCriteria: ["B10 = 3 dan B11 = 3."],
      answerKey: [
        { target: "B10", formula: "=COUNTIF(B4:B9,\"Selesai\")", expectedValue: 3 },
        { target: "B11", formula: "=COUNTIF(B4:B9,\"Proses\")", expectedValue: 3 },
      ],
      commonMistakes: ["Salah batas akhir rentang baris pada COUNTIF."],
    },
  },
];