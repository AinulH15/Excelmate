import { CaseStudy } from "./types";

export const BATCH_2_CASE_STUDIES: CaseStudy[] = [
  {
    id: "SC-06",
    batch: "Batch 2",
    title: "Nilai Persediaan Barang dari Stok & Harga Satuan",
    category: "Keuangan dan Inventori",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai staf inventori, kamu menghitung nilai stok tiap barang dan total nilai persediaan gudang.",
    learningObjectives: [
      "Mengalikan stok dengan harga satuan (*) dan menjumlahkan total nilai stok (SUM).",
    ],
    competencies: ["Perkalian antar-sel (*).", "Penjumlahan total nilai persediaan (SUM)."],
    allowedFormulas: ["SUM", "*"],
    guidedPractice: {
      jobTitle: "Hitung Nilai Persediaan Gudang",
      situation:
        "Gudang memiliki daftar barang dengan Stok (kolom B) dan Harga Satuan (kolom C). Nilai Stok = Stok * Harga Satuan.",
      goal: "Mengisi kolom Nilai Stok (D4:D7) dan Total Nilai Stok (D8).",
      tables: [
        {
          title: "NILAI PERSEDIAAN BARANG GUDANG",
          startRowNumber: 4,
          headers: ["Nama Barang", "Stok", "Harga Satuan", "Nilai Stok"],
          rows: [
            ["Kertas A4", 25, 40000, ""],
            ["Tinta Printer", 10, 95000, ""],
            ["Pulpen Box", 15, 22000, ""],
            ["Map Ordner", 20, 18000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Nilai Stok Tiap Barang (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Kalikan Stok di kolom B dengan Harga Satuan di kolom C menggunakan =B4*C4.",
          availableData: "Stok (kolom B) dan Harga Satuan (kolom C).",
          concepts: ["*"],
          exampleFormula: "=B4*C4",
          expectedOutput: "D4 = 1000000, D5 = 950000, D6 = 330000, D7 = 360000.",
          rationale: "Mengetahui modal yang tertahan pada masing-masing item.",
          tip: "Gunakan tanda bintang (*) untuk perkalian.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Nilai Persediaan (D8)",
          targetRange: "D8",
          instruction: "Jumlahkan seluruh nilai stok pada D4:D7 menggunakan =SUM(D4:D7).",
          availableData: "Nilai stok pada D4:D7.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(D4:D7)",
          expectedOutput: "2640000",
          rationale: "Memberikan angka ringkas total aset barang di gudang.",
          tip: "Pastikan D4:D7 sudah terisi rumus perkalian terlebih dahulu.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan D8 terisi rumus yang valid."],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [1000000, 950000, 330000, 360000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 2640000 },
      ],
      commonMistakes: ["Menjumlahkan Stok dengan Harga Satuan (+) alih-alih mengalikan (*)."],
    },
    independentChallenge: {
      jobTitle: "Nilai Stok Barang Perlengkapan Toko",
      situation:
        "Toko mencatat stok dan harga satuan untuk 4 barang. Hitung Nilai Stok tiap barang dan Total Nilai Stok di D8.",
      goal: "Melengkapi D4:D7 dengan perkalian dan D8 dengan SUM.",
      tables: [
        {
          title: "NILAI STOK PERLENGKAPAN TOKO",
          startRowNumber: 4,
          headers: ["Nama Barang", "Stok", "Harga Satuan", "Nilai Stok"],
          rows: [
            ["Gelas Plastik", 50, 12000, ""],
            ["Sendok Makan", 30, 8000, ""],
            ["Kotak Makan", 40, 15000, ""],
            ["Kantong Kertas", 25, 10000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4*C4 lalu hitung totalnya di D8 dengan =SUM(D4:D7).",
      acceptanceCriteria: ["D8 menghasilkan 1690000."],
      answerKey: [
        { target: "D4:D7", formula: "=B4*C4", expectedValue: [600000, 240000, 600000, 250000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 1690000 },
      ],
      commonMistakes: ["Lupa menyertakan tanda = di awal rumus."],
    },
  },
  {
    id: "SC-07",
    batch: "Batch 2",
    title: "Status Restok Barang Berdasarkan Batas Minimum",
    category: "Keuangan dan Inventori",
    difficulty: "Pemula",
    jobDescription:
      "Sebagai admin gudang, kamu mengecek stok barang terhadap batas minimum 15 unit untuk menentukan apakah perlu 'Restok' atau 'Aman'.",
    learningObjectives: [
      "Menggunakan IF untuk menandai barang yang perlu restok.",
    ],
    competencies: ["Perbandingan < dengan IF.", "Klasifikasi status stok otomatis."],
    allowedFormulas: ["IF"],
    guidedPractice: {
      jobTitle: "Pengecekan Status Restok Barang",
      situation:
        "Batas aman stok adalah minimal 15 unit. Jika Stok < 15 maka status 'Restok', selain itu 'Aman'.",
      goal: "Mengisi kolom Status Stok (C4:C7) dengan fungsi IF.",
      tables: [
        {
          title: "STATUS STOK BARANG GUDANG",
          startRowNumber: 4,
          headers: ["Nama Barang", "Stok", "Status Stok"],
          rows: [
            ["Kabel LAN", 20, ""],
            ["Mouse Wireless", 9, ""],
            ["Keyboard", 15, ""],
            ["Flashdisk 32GB", 6, ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Tentukan Status Stok (C4:C7)",
          targetRange: "C4:C7",
          instruction: "Gunakan =IF(B4<15,\"Restok\",\"Aman\") pada setiap baris barang.",
          availableData: "Jumlah stok di kolom B.",
          concepts: ["IF"],
          exampleFormula: "=IF(B4<15,\"Restok\",\"Aman\")",
          expectedOutput: "Kabel LAN: Aman, Mouse Wireless: Restok, Keyboard: Aman, Flashdisk: Restok.",
          rationale: "Membantu tim pengadaan memprioritaskan barang yang menipis.",
          tip: "Stok 15 tidak kurang dari 15 sehingga berstatus Aman.",
        },
      ],
      acceptanceCriteria: ["C4:C7 terisi status Restok/Aman yang sesuai."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4<15,\"Restok\",\"Aman\")",
          expectedValue: ["Aman", "Restok", "Aman", "Restok"],
        },
      ],
      commonMistakes: ["Menulis <= 15 sehingga stok 15 ikut ditandai Restok."],
    },
    independentChallenge: {
      jobTitle: "Status Restok Bahan Baku",
      situation:
        "Bahan baku dengan stok kurang dari 15 unit perlu 'Restok', sedangkan yang 15 atau lebih berstatus 'Aman'.",
      goal: "Melengkapi C4:C7 dengan rumus IF.",
      tables: [
        {
          title: "STATUS RESTOK BAHAN BAKU",
          startRowNumber: 4,
          headers: ["Bahan Baku", "Stok", "Status Stok"],
          rows: [
            ["Tepung Terigu", 12, ""],
            ["Gula Pasir", 25, ""],
            ["Mentega", 15, ""],
            ["Ragi Instan", 8, ""],
          ],
        },
      ],
      finalInstruction:
        "Gunakan =IF(B4<15,\"Restok\",\"Aman\") pada sel C4 sampai C7.",
      acceptanceCriteria: ["C4:C7 menampilkan Restok, Aman, Aman, Restok."],
      answerKey: [
        {
          target: "C4:C7",
          formula: "=IF(B4<15,\"Restok\",\"Aman\")",
          expectedValue: ["Restok", "Aman", "Aman", "Restok"],
        },
      ],
      commonMistakes: ["Salah menuliskan urutan argumen TRUE dan FALSE pada IF."],
    },
  },
  {
    id: "SC-08",
    batch: "Batch 2",
    title: "Total Pengeluaran per Kategori Biaya dengan SUMIF",
    category: "Keuangan dan Inventori",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai staf akuntansi, kamu meringkas total pengeluaran berdasarkan kategori 'Operasional' dan 'Pemasaran' menggunakan SUMIF.",
    learningObjectives: [
      "Menjumlahkan nilai bersyarat berdasarkan kategori teks dengan SUMIF.",
    ],
    competencies: ["Menentukan range, criteria, dan sum_range pada SUMIF."],
    allowedFormulas: ["SUMIF"],
    guidedPractice: {
      jobTitle: "Rekap Pengeluaran per Kategori",
      situation:
        "Tabel transaksi mencatat Kategori di kolom B dan Nominal di kolom C. Kamu diminta menghitung total per kategori pada tabel ringkasan.",
      goal: "Mengisi Total Operasional di B10 dan Total Pemasaran di B11 menggunakan SUMIF.",
      tables: [
        {
          title: "DATA TRANSAKSI & RINGKASAN KATEGORI",
          startRowNumber: 4,
          headers: ["Uraian", "Kategori", "Nominal"],
          rows: [
            ["Listrik Kantor", "Operasional", 650000],
            ["Iklan Media Sosial", "Pemasaran", 800000],
            ["Air & Kebersihan", "Operasional", 250000],
            ["Brosur Promo", "Pemasaran", 350000],
            ["Air Mineral Galon", "Operasional", 150000],
            ["Total Operasional", "", ""],
            ["Total Pemasaran", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Total Kategori Operasional (C9)",
          targetRange: "C9",
          instruction: "Gunakan =SUMIF(B4:B8,\"Operasional\",C4:C8).",
          availableData: "Kategori di B4:B8 dan Nominal di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"Operasional\",C4:C8)",
          expectedOutput: "1050000",
          rationale: "Mengetahui total biaya operasional secara tepat.",
          tip: "Argumen ke-3 (C4:C8) adalah kolom angka yang dijumlahkan.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Kategori Pemasaran (C10)",
          targetRange: "C10",
          instruction: "Gunakan =SUMIF(B4:B8,\"Pemasaran\",C4:C8).",
          availableData: "Kategori di B4:B8 dan Nominal di C4:C8.",
          concepts: ["SUMIF"],
          exampleFormula: "=SUMIF(B4:B8,\"Pemasaran\",C4:C8)",
          expectedOutput: "1150000",
          rationale: "Mengetahui total belanja pemasaran.",
          tip: "Periksa kembali penulisan kriteria 'Pemasaran'.",
        },
      ],
      acceptanceCriteria: ["C9 = 1050000 dan C10 = 1150000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"Operasional\",C4:C8)", expectedValue: 1050000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Pemasaran\",C4:C8)", expectedValue: 1150000 },
      ],
      commonMistakes: ["Lupa menyertakan rentang angka di argumen ketiga SUMIF."],
    },
    independentChallenge: {
      jobTitle: "Ringkasan Kas Masuk & Kas Keluar",
      situation:
        "Catatan kas memiliki Jenis ('Masuk' atau 'Keluar') di kolom B dan Nominal di kolom C. Hitung total 'Masuk' dan 'Keluar'.",
      goal: "Mengisi C9 (Total Masuk) dan C10 (Total Keluar) menggunakan SUMIF.",
      tables: [
        {
          title: "BUKU KAS HARIAN",
          startRowNumber: 4,
          headers: ["Keterangan", "Jenis", "Nominal"],
          rows: [
            ["Penjualan Tunai", "Masuk", 1200000],
            ["Beli Kemasan", "Keluar", 300000],
            ["Penjualan Online", "Masuk", 950000],
            ["Ongkir Kirim", "Keluar", 150000],
            ["Retur Dana", "Keluar", 100000],
            ["Total Masuk", "", ""],
            ["Total Keluar", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Hitung Total Masuk di C9 dan Total Keluar di C10 memakai SUMIF pada rentang B4:B8 dan C4:C8.",
      acceptanceCriteria: ["C9 = 2150000 dan C10 = 550000."],
      answerKey: [
        { target: "C9", formula: "=SUMIF(B4:B8,\"Masuk\",C4:C8)", expectedValue: 2150000 },
        { target: "C10", formula: "=SUMIF(B4:B8,\"Keluar\",C4:C8)", expectedValue: 550000 },
      ],
      commonMistakes: ["Menulis kriteria tanpa tanda kutip."],
    },
  },
  {
    id: "SC-09",
    batch: "Batch 2",
    title: "Perhitungan Harga Setelah Diskon Potongan Tetap",
    category: "Keuangan dan Inventori",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai admin kasir/katalog, kamu menghitung Harga Akhir setelah dipotong Diskon Rupiah dan menghitung total penjualan bersih.",
    learningObjectives: [
      "Menghitung harga akhir dengan pengurangan (-) dan menjumlahkan total dengan SUM.",
    ],
    competencies: ["Perhitungan pengurangan per baris (-).", "Agregasi total akhir dengan SUM."],
    allowedFormulas: ["SUM", "-"],
    guidedPractice: {
      jobTitle: "Daftar Harga Produk Setelah Diskon",
      situation:
        "Setiap produk memiliki Harga Awal (kolom B) dan Diskon (kolom C). Harga Akhir = Harga Awal - Diskon.",
      goal: "Mengisi Harga Akhir (D4:D7) dan Total Harga Akhir (D8).",
      tables: [
        {
          title: "HARGA PRODUK & POTONGAN DISKON",
          startRowNumber: 4,
          headers: ["Produk", "Harga Awal", "Diskon", "Harga Akhir"],
          rows: [
            ["Paket Hemat A", 150000, 25000, ""],
            ["Paket Hemat B", 200000, 30000, ""],
            ["Paket Keluarga", 350000, 50000, ""],
            ["Paket Mini", 80000, 10000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Harga Akhir (D4:D7)",
          targetRange: "D4:D7",
          instruction: "Gunakan =B4-C4 untuk mengurangi Harga Awal dengan Diskon.",
          availableData: "Harga Awal di kolom B dan Diskon di kolom C.",
          concepts: ["-"],
          exampleFormula: "=B4-C4",
          expectedOutput: "D4 = 125000, D5 = 170000, D6 = 300000, D7 = 70000.",
          rationale: "Menentukan harga jual akhir tiap paket.",
          tip: "Pastikan urutan B4 dikurangi C4.",
        },
        {
          taskNumber: 2,
          title: "Hitung Total Harga Akhir (D8)",
          targetRange: "D8",
          instruction: "Gunakan =SUM(D4:D7) di sel D8.",
          availableData: "Harga Akhir pada D4:D7.",
          concepts: ["SUM"],
          exampleFormula: "=SUM(D4:D7)",
          expectedOutput: "665000",
          rationale: "Melihat total nilai paket setelah diskon.",
          tip: "Gunakan SUM pada rentang D4:D7.",
        },
      ],
      acceptanceCriteria: ["D4:D7 dan D8 terisi dengan benar."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [125000, 170000, 300000, 70000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 665000 },
      ],
      commonMistakes: ["Menambahkan diskon alih-alih mengurangkannya."],
    },
    independentChallenge: {
      jobTitle: "Potongan Voucher Pesanan",
      situation:
        "Empat pesanan memiliki Subtotal (kolom B) dan Potongan (kolom C). Hitung Total Bayar (Subtotal - Potongan) dan jumlah keseluruhannya.",
      goal: "Melengkapi D4:D7 dan D8.",
      tables: [
        {
          title: "REKAP TOTAL BAYAR PESANAN",
          startRowNumber: 4,
          headers: ["Pesanan", "Subtotal", "Potongan", "Total Bayar"],
          rows: [
            ["ORD-1", 120000, 20000, ""],
            ["ORD-2", 95000, 15000, ""],
            ["ORD-3", 240000, 40000, ""],
            ["ORD-4", 160000, 10000, ""],
            ["Total", "", "", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi D4:D7 dengan =B4-C4 dan D8 dengan =SUM(D4:D7).",
      acceptanceCriteria: ["D8 menghasilkan 540000."],
      answerKey: [
        { target: "D4:D7", formula: "=B4-C4", expectedValue: [100000, 80000, 200000, 150000] },
        { target: "D8", formula: "=SUM(D4:D7)", expectedValue: 540000 },
      ],
      commonMistakes: ["Salah menaruh referensi sel pada baris ke bawah."],
    },
  },
  {
    id: "SC-10",
    batch: "Batch 2",
    title: "Rata-Rata Biaya Operasional Harian & Analisis Ekstrem",
    category: "Keuangan dan Inventori",
    difficulty: "Menengah",
    jobDescription:
      "Sebagai analis biaya, kamu mengevaluasi biaya operasional harian untuk melihat rata-rata, pengeluaran terbesar, dan pengeluaran terkecil.",
    learningObjectives: [
      "Menggabungkan AVERAGE, MAX, dan MIN untuk evaluasi biaya.",
    ],
    competencies: ["Menghitung rata-rata biaya (AVERAGE).", "Menemukan puncak dan dasar biaya (MAX, MIN)."],
    allowedFormulas: ["AVERAGE", "MAX", "MIN"],
    guidedPractice: {
      jobTitle: "Analisis Biaya Operasional 5 Hari",
      situation:
        "Biaya harian tercatat pada B4:B8. Kamu diminta menghitung Rata-rata di B9, Tertinggi di B10, dan Terendah di B11.",
      goal: "Mengisi B9, B10, dan B11 dengan rumus yang sesuai.",
      tables: [
        {
          title: "BIAYA OPERASIONAL HARIAN",
          startRowNumber: 4,
          headers: ["Hari", "Biaya"],
          rows: [
            ["Senin", 300000],
            ["Selasa", 450000],
            ["Rabu", 250000],
            ["Kamis", 500000],
            ["Jumat", 350000],
            ["Rata-Rata", ""],
            ["Tertinggi", ""],
            ["Terendah", ""],
          ],
        },
      ],
      tasks: [
        {
          taskNumber: 1,
          title: "Hitung Rata-Rata Biaya (B9)",
          targetRange: "B9",
          instruction: "Gunakan =AVERAGE(B4:B8) di sel B9.",
          availableData: "Biaya pada B4:B8.",
          concepts: ["AVERAGE"],
          exampleFormula: "=AVERAGE(B4:B8)",
          expectedOutput: "370000",
          rationale: "Mengetahui patokan biaya rata-rata harian.",
          tip: "Rentang data ada di B4:B8.",
        },
        {
          taskNumber: 2,
          title: "Hitung Biaya Tertinggi & Terendah (B10:B11)",
          targetRange: "B10:B11",
          instruction: "Isi B10 dengan =MAX(B4:B8) dan B11 dengan =MIN(B4:B8).",
          availableData: "Biaya pada B4:B8.",
          concepts: ["MAX", "MIN"],
          exampleFormula: "=MAX(B4:B8)",
          expectedOutput: "B10 = 500000 dan B11 = 250000.",
          rationale: "Memantau hari dengan beban biaya terbesar dan terkecil.",
          tip: "MAX untuk nilai terbesar, MIN untuk nilai terkecil.",
        },
      ],
      acceptanceCriteria: ["B9 = 370000, B10 = 500000, B11 = 250000."],
      answerKey: [
        { target: "B9", formula: "=AVERAGE(B4:B8)", expectedValue: 370000 },
        { target: "B10", formula: "=MAX(B4:B8)", expectedValue: 500000 },
        { target: "B11", formula: "=MIN(B4:B8)", expectedValue: 250000 },
      ],
      commonMistakes: ["Salah memilih sel ringkasan sehingga hasil tidak muncul."],
    },
    independentChallenge: {
      jobTitle: "Analisis Pengeluaran Mingguan Cabang",
      situation:
        "Lima hari pengeluaran cabang tercatat di B4:B8. Hitung Rata-rata (B9), Tertinggi (B10), dan Terendah (B11).",
      goal: "Melengkapi B9, B10, dan B11 menggunakan AVERAGE, MAX, dan MIN.",
      tables: [
        {
          title: "PENGELUARAN MINGGUAN CABANG",
          startRowNumber: 4,
          headers: ["Hari", "Pengeluaran"],
          rows: [
            ["Senin", 200000],
            ["Selasa", 300000],
            ["Rabu", 400000],
            ["Kamis", 250000],
            ["Jumat", 350000],
            ["Rata-Rata", ""],
            ["Tertinggi", ""],
            ["Terendah", ""],
          ],
        },
      ],
      finalInstruction:
        "Isi B9 dengan AVERAGE, B10 dengan MAX, dan B11 dengan MIN untuk rentang B4:B8.",
      acceptanceCriteria: ["B9 = 300000, B10 = 400000, B11 = 200000."],
      answerKey: [
        { target: "B9", formula: "=AVERAGE(B4:B8)", expectedValue: 300000 },
        { target: "B10", formula: "=MAX(B4:B8)", expectedValue: 400000 },
        { target: "B11", formula: "=MIN(B4:B8)", expectedValue: 200000 },
      ],
      commonMistakes: ["Lupa awalan tanda = pada rumus."],
    },
  },
];