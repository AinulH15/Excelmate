import { CaseStudy } from "./types";

export const BATCH_3_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-11",
    batch: "Batch 3",
    title: "Pencapaian Target Penjualan & Status Target",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf penjualan, kamu membandingkan Realisasi Penjualan dengan Target dan menentukan status 'Tercapai' atau 'Belum Tercapai'.",
    learningObjectives: [
      "Menghitung selisih target dan mengevaluasi pencapaian target menggunakan IF.",
    ],
    competencies: ["Perbandingan nilai dengan >=.", "Pengambilan keputusan bersyarat dengan IF."],
    allowedFormulas: ["IF", "SUM", "-"],
    guidedPractice: {
      jobTitle: "Evaluasi Target Penjualan Sales",
      situation:
        "Setiap sales memiliki Target (kolom B) dan Realisasi (kolom C). Status 'Tercapai' jika Realisasi >= Target, selain itu 'Belum Tercapai'.",
      goal: "Mengisi kolom Status (D4:D7) dan Total Realisasi (C8).",
      tables: [
        {
          title: "PENCAPAIAN TARGET PENJUALAN",
          startRowNumber: 4,
          headers: ["Nama Sales", "Target", "Realisasi", "Status"],
          rows: [
            ["Rian", 5000000, 5200000, ""],
            ["Sinta", 4500000, 4100000, ""],
            ["Tono", 6000000, 6000000, ""],
            [" Vina", 4000000, 3750000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Isi Status Pencapaian (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\") pada tiap baris.",
          availableData: "Target di kolom B dan Realisasi di kolom C.",
          concepts: ["IF"],
          exampleFormula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedOutput: "Rian: Tercapai, Sinta: Belum Tercapai, Tono: Tercapai, Vina: Belum Tercapai.",
          rationale: "Membedakan sales yang memenuhi kuota dan yang perlu pendampingan.",
          tip: "Bandingkan Realisasi (C) dengan Target (B).",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Realisasi (C8)",
          targetRange: "C8",
          instruction: "Jumlahkan Realisasi pada C4:C7 menggunakan =SUM(C4:C7).",
          availableData: "Realisasi pada C4:C7.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(C4:C7)",
          expectedOutput: "19050000",
          rationale: "Mengetahui total capaian tim.",
          tip: "Pastikan rentang C4:C7 tepat.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan C8 terisi dengan benar."],
      answerKey: [
        {
          target: "D4:D7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Tercapai", "Belum Tercapai", "Tercapai", "Belum Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 19050000 },
      ],
      commonMistakes: ["Menukar posisi B4 dan C4 dalam perbandingan."],
    },
    independentChallenge: {
      jobTitle: "Evaluasi Target Promo Bulanan",
      situation:
        "Empat kanal promo memiliki Target dan Realisasi. Tandai 'Tercapai' jika Realisasi >= Target, selain itu 'Belum Tercapai', lalu hitung total realisasi di C8.",
      goal: "Melengkapi D4:D7 dengan IF dan C8 dengan SUM.",
      tables: [
        {
          title: "EVALUASI TARGET KANAL PROMO",
          startRowNumber: 4,
          headers: ["Kanal", "Target", "Realisasi", "Status"],
          rows: [
            ["Instagram", 3000000, 3400000, ""],
            ["TikTok", 2500000, 2200000, ""],
            ["WhatsApp", 2000000, 2000000, ""],
            ["Marketplace", 4000000, 3800000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\") dan C8 dengan =SUM(C4:C7).",
      acceptanceCriteria: ["C8 menghasilkan 11600000."],
      answerKey: [
        {
          target: "D4:D7",
          formula: "=IF(C4>=B4,\"Tercapai\",\"Belum Tercapai\")",
          expectedValue: ["Tercapai", "Belum Tercapai", "Tercapai", "Belum Tercapai"],
        },
        { target: "C8", formula: "=SUM(C4:C7)", expectedValue: 11600000 },
      ],
      commonMistakes: ["Salah menulis teks 'Belum Tercapai'."],
    },
  },
  {
    id: "SC-12",
    batch: "Batch 3",
    title: "Total Omzet per Produk Menggunakan SUMIF",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai analis penjualan, kamu menghitung total omzet berdasarkan nama produk dari daftar transaksi.",
    learningObjectives: [
      "Menghitung omzet bersyarat berdasarkan produk dengan SUMIF.",
    ],
    competencies: ["Agregasi nilai berdasarkan label produk menggunakan SUMIF."],
    allowedFormulas: ["SUMIF"],
    guidedPractice: {
      jobTitle: "Rekap Omzet per Produk",
      situation:
        "Daftar transaksi memiliki Produk di kolom B dan Omzet di kolom C. Hitung total omzet untuk 'Kopi' di C10 dan 'Teh' di C11.",
      goal: "Mengisi C10 dan C11 dengan SUMIF.",
      tables: [
        {
          title: "DATA TRANSAKSI & REKAP PRODUK",
          startRowNumber: 4,
          headers: ["Tanggal", "Produk", "Omzet"],
          rows: [
            ["01/11", "Kopi", 450000],
            ["02/11", "Teh", 300000],
            ["03/11", "Kopi", 550000],
            ["04/11", "Teh", 250000],
            ["05/11", "Kopi", 400000],
            ["Omzet Kopi", "", ""],
            ["Omzet Teh", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Omzet Kopi (C9)",
          targetRange: "C9",
          instruction: "Gunakan =SUMIF(B4:B8,\"Kopi\",C4:C8).",
          availableData: "Produk di B4:B8 dan Omzet di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"Kopi\",C4:C8)",
          expectedOutput: "1400000",
          rationale: "Mengetahui total omzet produk Kopi.",
          tip: "Pastikan rentang kriteria dan rentang jumlah memiliki panjang baris sama.",
        },
        {
          taskNumber: 2,
          title: "Hitung Omzet Teh (C10)",
          targetRange: "C10",
          instruction: "Gunakan =SUMIF(B4:B8,\"Teh\",C4:C8).",
          availableData: "Produk di B4:B8 dan Omzet di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"Teh\",C4:C8)",
          expectedOutput: "550000",
          rationale: "Mengetahui total omzet produk Teh.",
          tip: "Gunakan huruf kapital sesuai data.",
        },
      ],
      acceptanceCriteria: ["C9 = 1400000 dan C10 = 550000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"Kopi\",C4:C8)", expectedValue: 1400000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Teh\",C4:C8)", expectedValue: 550000 },
      ],
      commonMistakes: ["Menjumlahkan seluruh kolom C tanpa syarat produk."],
    },
    independentChallenge: {
      jobTitle: "Rekap Omzet per Varian Snack",
      situation:
        "Transaksi snack terdiri dari 'Risol' dan 'Piscok'. Hitung total omzet 'Risol' di C9 dan 'Piscok' di C10.",
      goal: "Mengisi C9 dan C10 menggunakan SUMIF.",
      tables: [
        {
          title: "REKAP OMZET SNACK",
          startRowNumber: 4,
          headers: ["Kode", "Varian", "Omzet"],
          rows: [
            ["TRX-1", "Risol", 320000],
            ["TRX-2", "Piscok", 280000],
            ["TRX-3", "Risol", 410000],
            ["TRX-4", "Piscok", 350000],
            ["TRX-5", "Piscok", 220000],
            ["Total Risol", "", ""],
            ["Total Piscok", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan SUMIF pada B4:B8 dan C4:C8 untuk menghitung Total Risol (C9) dan Total Piscok (C10).",
      acceptanceCriteria: ["C9 = 730000 dan C10 = 850000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"Risol\",C4:C8)", expectedValue: 730000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Piscok\",C4:C8)", expectedValue: 850000 },
      ],
      commonMistakes: ["Salah mengetik nama varian."],
    },
  },
  {
    id: "SC-13",
    batch: "Batch 3",
    title: "Menghitung Jumlah Transaksi Bernilai Besar dengan COUNTIF",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai analis kampanye, kamu menghitung berapa transaksi yang nilai pesanannya di atas atau sama dengan 500000.",
    learningObjectives: [
      "Menggunakan operator perbandingan di dalam kriteria COUNTIF.",
    ],
    competencies: ["Menulis kriteria numerik seperti \">=500000\" pada COUNTIF."],
    allowedFormulas: ["COUNTIF", "SUM"],
    guidedPractice: {
      jobTitle: "Hitung Transaksi bernilai >= 500.000",
      situation:
        "Daftar nilai pesanan ada di B4:B9. Hitung berapa transaksi yang >= 500000 di B10 dan total seluruh pesanan di B11.",
      goal: "Mengisi B10 dengan COUNTIF dan B11 dengan SUM.",
      tables: [
        {
          title: "DAFTAR NILAI PESANAN",
          startRowNumber: 4,
          headers: ["Order ID", "Nilai Pesanan"],
          rows: [
            ["INV-01", 650000],
            ["INV-02", 300000],
            ["INV-03", 500000],
            ["INV-04", 820000],
            ["INV-05", 250000],
            ["INV-06", 550000],
            ["Jumlah >= 500rb", ""],
            ["Total Pesanan", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Order >= 500.000 (B10)",
          targetRange: "B10",
          instruction: "Gunakan =COUNTIF(B4:B9,\">=500000\") di B10.",
          availableData: "Nilai pesanan pada B4:B9.",
          concepts: ["COUNTIF"],
          exampleFormula: "=COUNTIF(B4:B9,\">=500000\")",
          expectedOutput: "4",
          rationale: "Mengetahui frekuensi transaksi bernilai besar.",
          tip: "Kriteria \">=500000\" diapit tanda kutip ganda.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Pesanan (B11)",
          targetRange: "B11",
          instruction: "Gunakan =SUM(B4:B9) di B11.",
          availableData: "Nilai pesanan pada B4:B9.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(B4:B9)",
          expectedOutput: "3120000",
          rationale: "Mengetahui total nilai seluruh order.",
          tip: "Gunakan SUM pada rentang B4:B9.",
        },
      ],
      acceptanceCriteria: ["B10 = 4 dan B11 = 3120000."],
      answerKey: [
        { target: "B10", formula: "=COUNTIF(B4:B9,\">=500000\")", expectedValue: 4 },
        { target: "B11", formula: "=SUM(B4:B9)", expectedValue: 3120000 },
      ],
      commonMistakes: ["Lupa tanda kutip ganda pada \">=500000\"."],
    },
    independentChallenge: {
      jobTitle: "Analisis Nilai Transaksi Mingguan",
      situation:
        "Enam transaksi tercatat di B4:B9. Hitung jumlah transaksi >= 500000 di B10 dan total seluruh transaksi di B11.",
      goal: "Melengkapi B10 dan B11.",
      tables: [
        {
          title: "TRANSAKSI MINGGUAN",
          startRowNumber: 4,
          headers: ["Order ID", "Nilai"],
          rows: [
            ["ORD-10", 400000],
            ["ORD-11", 750000],
            ["ORD-12", 500000],
            ["ORD-13", 150000],
            ["ORD-14", 900000],
            ["ORD-15", 350000],
            ["Jumlah >= 500rb", ""],
            ["Total Nilai", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi B10 dengan =COUNTIF(B4:B9,\">=500000\") dan B11 dengan =SUM(B4:B9).",
      acceptanceCriteria: ["B10 = 3 dan B11 = 3050000."],
      answerKey: [
        { target: "B10", formula: "=COUNTIF(B4:B9,\">=500000\")", expectedValue: 3 },
        { target: "B11", formula: "=SUM(B4:B9)", expectedValue: 3050000 },
      ],
      commonMistakes: ["Menghitung manual alih-alih memakai rumus."],
    },
  },
  {
    id: "SC-14",
    batch: "Batch 3",
    title: "Pemberian Label Bonus Berdasarkan Jumlah Penjualan",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai supervisor penjualan, kamu memberi label 'Bonus' jika unit terjual >= 20, dan 'Standar' jika di bawah 20.",
    learningObjectives: [
      "Menerapkan IF untuk menentukan kategori bonus dan menghitung total unit terjual.",
    ],
    competencies: ["Logika kondisi IF pada data penjualan.", "Penjumlahan unit dengan SUM."],
    allowedFormulas: ["IF", "SUM"],
    guidedPractice: {
      jobTitle: "Penentuan Label Bonus Unit Terjual",
      situation:
        "Unit terjual ada di kolom B. Jika >= 20 maka 'Bonus', jika kurang dari 20 maka 'Standar'.",
      goal: "Mengisi kolom Label (C4:C7) dan Total Unit (B8).",
      tables: [
        {
          title: "UNIT TERJUAL & LABEL BONUS",
          startRowNumber: 4,
          headers: ["Sales", "Unit Terjual", "Label"],
          rows: [
            ["Aldi", 24, ""],
            ["Beni", 15, ""],
            ["Cika", 20, ""],
            ["Dedi", 12, ""],
            ["Total", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Isi Label Bonus (C4:C7)",
          targetRange: "C4:C7",
          instruction: "Gunakan =IF(B4>=20,\"Bonus\",\"Standar\") pada C4:C7.",
          availableData: "Unit terjual di kolom B.",
          concepts: ["IF"],
          exampleFormula: "=IF(B4>=20,\"Bonus\",\"Standar\")",
          expectedOutput: "Aldi: Bonus, Beni: Standar, Cika: Bonus, Dedi: Standar.",
          rationale: "Memudahkan rekap tim yang berhak mendapat bonus unit.",
          tip: "Nilai 20 masuk kategori Bonus karena >= 20.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Unit (B8)",
          targetRange: "B8",
          instruction: "Gunakan =SUM(B4:B7) di sel B8.",
          availableData: "Unit terjual di B4:B7.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(B4:B7)",
          expectedOutput: "71",
          rationale: "Mengetahui total unit yang terjual.",
          tip: "Pastikan rentang B4:B7 sudah benar.",
        },
      ],
      acceptanceCriteria: ["C4:C7 dan B8 terisi dengan benar."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4>=20,\"Bonus\",\"Standar\")",
          expectedValue: ["Bonus", "Standar", "Bonus", "Standar"],
        },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 71 },
      ],
      commonMistakes: ["Salah menulis teks 'Standar'."],
    },
    independentChallenge: {
      jobTitle: "Label Bonus Mingguan Agen",
      situation:
        "Agen dengan unit terjual >= 20 mendapat 'Bonus', selain itu 'Standar'. Hitung juga total unit di B8.",
      goal: "Melengkapi C4:C7 dengan IF dan B8 dengan SUM.",
      tables: [
        {
          title: "UNIT TERJUAL AGEN",
          startRowNumber: 4,
          headers: ["Agen", "Unit Terjual", "Label"],
          rows: [
            ["Fani", 18, ""],
            ["Gani", 25, ""],
            ["Heri", 20, ""],
            ["Indra", 10, ""],
            ["Total", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi C4:C7 dengan =IF(B4>=20,\"Bonus\",\"Standar\") dan B8 dengan =SUM(B4:B7).",
      acceptanceCriteria: ["B8 menghasilkan 73."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4>=20,\"Bonus\",\"Standar\")",
          expectedValue: ["Standar", "Bonus", "Bonus", "Standar"],
        },
        { target: "B8", formula: "=SUM(B4:B7)", expectedValue: 73 },
      ],
      commonMistakes: ["Menulis nilai sel B8 secara manual."],
    },
  },
  {
    id: "SC-15",
    batch: "Batch 3",
    title: "Harga Satuan dari Total Tagihan & Jumlah Item",
    category: "Penjualan dan Pemasaran",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf pembelian, kamu menghitung Harga per Item dengan membagi Total Tagihan dengan Jumlah Item (/).",
    learningObjectives: [
      "Melakukan pembagian antar-sel (/) dan menghitung rata-rata harga per item (AVERAGE).",
    ],
    competencies: ["Operator pembagian (/) tanpa pembagi nol.", "Rata-rata harga satuan (AVERAGE)."],
    allowedFormulas: ["AVERAGE", "/"],
    guidedPractice: {
      jobTitle: "Hitung Harga Satuan Barang",
      situation:
        "Setiap baris memiliki Total Tagihan (kolom B) dan Jumlah Item (kolom C). Harga Satuan = Total Tagihan / Jumlah Item.",
      goal: "Mengisi Harga Satuan (D4:D7) dan Rata-Rata Harga Satuan (D8).",
      tables: [
        {
          title: "PERHITUNGAN HARGA SATUAN",
          startRowNumber: 4,
          headers: ["Item", "Total Tagihan", "Jumlah Item", "Harga Satuan"],
          rows: [
            ["Box Kemasan", 500000, 25, ""],
            ["Stiker Label", 300000, 15, ""],
            ["Pita Perekat", 240000, 20, ""],
            ["Bubble Wrap", 480000, 16, ""],
            ["Rata-Rata", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Harga Satuan (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =B4/C4 untuk membagi Total Tagihan dengan Jumlah Item.",
          availableData: "Total Tagihan di kolom B dan Jumlah Item di kolom C.",
          concepts: ["/"],
          exampleFormula: "=B4/C4",
          expectedOutput: "D4 = 20000, D5 = 20000, D6 = 12000, D7 = 30000.",
          rationale: "Mengetahui harga unit aktual dari setiap pembelian.",
          tip: "Gunakan garis miring (/) untuk pembagian.",
        },
        {
          taskNumber: 2,
          title: "Hitung Rata-Rata Harga Satuan (D8)",
          targetRange: "D8",
          instruction: "Gunakan =AVERAGE(D4:D7) di sel D8.",
          availableData: "Harga Satuan pada D4:D7.",
          concepts: ["AVERAGE"],
          exampleFormula: "=AVERAGE(D4:D7)",
          expectedOutput: "20500",
          rationale: "Melihat rata-rata harga satuan seluruh item.",
          tip: "Pastikan D4:D7 sudah terisi rumus pembagian.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan D8 terisi dengan benar."],
      answerKey: [
        { target: "D4:D7", formula: "=B4/C4", expectedValue: [20000, 20000, 12000, 30000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 20500 },
      ],
      commonMistakes: ["Terbalik membagi C4/B4."],
    },
    independentChallenge: {
      jobTitle: "Harga Satuan Bahan Produksi",
      situation:
        "Empat bahan produksi memiliki Total Biaya (kolom B) dan Jumlah (kolom C). Hitung Harga Satuan (B/C) dan Rata-rata di D8.",
      goal: "Melengkapi D4:D7 dengan pembagian dan D8 dengan AVERAGE.",
      tables: [
        {
          title: "HARGA SATUAN BAHAN PRODUKSI",
          startRowNumber: 4,
          headers: ["Bahan", "Total Biaya", "Jumlah", "Harga Satuan"],
          rows: [
            ["Gula Aren", 600000, 30, ""],
            ["Santan Cair", 360000, 24, ""],
            ["Daun Pandan", 120000, 20, ""],
            ["Coklat Bubuk", 450000, 15, ""],
            ["Rata-Rata", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4/C4 dan D8 dengan =AVERAGE(D4:D7).",
      acceptanceCriteria: ["D8 menghasilkan 18250."],
      answerKey: [
        { target: "D4:D7", formula: "=B4/C4", expectedValue: [20000, 15000, 6000, 30000] },
        { target: "D8", formula: "=AVERAGE(D4:D7)", expectedValue: 17750 },
      ],
      commonMistakes: ["Salah mengetik nomor baris pada D4:D7."],
    },
  },
];