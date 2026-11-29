<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;
use App\Models\LearningLevel;
use App\Models\Lesson;
use App\Models\LessonExample;
use App\Models\Exercise;
use App\Models\ExerciseOption;
use App\Models\Formula;

class ExcelmateSeeder extends Seeder
{
    public function run(): void
    {
        // 1. LEVELS
        $lvl1 = LearningLevel::create(['name' => 'Pemula', 'slug' => 'pemula', 'order' => 1]);
        $lvl2 = LearningLevel::create(['name' => 'Dasar', 'slug' => 'dasar', 'order' => 2]);
        $lvl3 = LearningLevel::create(['name' => 'Menengah', 'slug' => 'menengah', 'order' => 3]);
        $lvl4 = LearningLevel::create(['name' => 'Lanjutan', 'slug' => 'lanjutan', 'order' => 4]);

        // 2. CATEGORIES
        $catL1 = Category::create(['name' => 'Pengenalan Excel', 'slug' => 'pengenalan-excel', 'color' => 'mint', 'icon' => 'BookOpen']);
        $catL2 = Category::create(['name' => 'Rumus & Fungsi Dasar', 'slug' => 'rumus-dasar', 'color' => 'blue', 'icon' => 'Calculator']);
        $catL3 = Category::create(['name' => 'Rumus & Referensi Lanjutan', 'slug' => 'rumus-lanjutan', 'color' => 'lavender', 'icon' => 'GitBranch']);
        $catL4 = Category::create(['name' => 'Pengolahan & Pembersihan Data', 'slug' => 'pengolahan-data', 'color' => 'pink', 'icon' => 'BarChart']);
        $catL5 = Category::create(['name' => 'Analisis & Penyajian Data', 'slug' => 'analisis-data', 'color' => 'yellow', 'icon' => 'PieChart']);

        // 3. LESSONS DATA (26 Materi)
        $lessonsData = [
            // LEVEL 1
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 1,
                'title' => 'Pengenalan Microsoft Excel dan Antarmuka', 'slug' => 'pengenalan-antarmuka-excel',
                'intro' => 'Kenali tampilan dasar Microsoft Excel dan bagian-bagiannya.',
                'content' => [
                    'apa_itu' => 'Microsoft Excel adalah aplikasi lembar kerja (spreadsheet) berbentuk tabel. Tampilannya terdiri dari kotak-kotak kecil yang disebut Cell.',
                    'mengapa' => 'Sebelum bisa membuat rumus, kamu wajib tahu cara membaca posisi sebuah cell dan bagian-bagian antarmuka Excel.',
                    'sintaks' => "Bagian penting antarmuka:\n1. Ribbon: Menu di bagian atas (Home, Insert, dll).\n2. Formula Bar: Tempat melihat/menulis isi cell.\n3. Grid: Area kotak-kotak berisi Kolom (A, B, C) dan Baris (1, 2, 3)."
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 2,
                'title' => 'Workbook, Worksheet, Row, Column, Cell, dan Range', 'slug' => 'workbook-worksheet-cell',
                'intro' => 'Pahami istilah dasar seperti Workbook, Worksheet, Row, Column, Cell, dan Range.',
                'content' => [
                    'apa_itu' => 'Workbook adalah satu file Excel utuh. Di dalamnya terdapat beberapa Worksheet (lembar kerja). Setiap pertemuan Kolom dan Baris disebut Cell (contoh: A1). Kumpulan cell disebut Range (contoh: A1:B5).',
                    'mengapa' => 'Memahami istilah ini penting agar kamu tidak bingung saat membaca tutorial Excel.',
                    'sintaks' => "Contoh Penulisan:\n- Cell tunggal: A1\n- Range vertikal: A1:A10\n- Range horizontal: A1:J1"
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 3,
                'title' => 'Memasukkan, Mengedit, dan Menghapus Data', 'slug' => 'input-edit-hapus-data',
                'intro' => 'Belajar cara mengetik, memperbaiki, dan menghapus data di Excel.',
                'content' => [
                    'apa_itu' => 'Untuk memasukkan data, klik cell lalu ketik. Untuk mengedit, tekan F2 atau klik dua kali. Untuk menghapus, tekan tombol Delete (menghapus isi) atau klik kanan > Delete (menghapus baris/kolom).',
                    'mengapa' => 'Ini adalah operasi paling dasar yang akan kamu lakukan setiap hari di Excel.',
                    'sintaks' => "Tips:\n- Tekan Enter untuk menyimpan dan pindah ke bawah.\n- Tekan Tab untuk menyimpan dan pindah ke kanan."
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 4,
                'title' => 'Mengatur Workbook, Worksheet, Baris, dan Kolom', 'slug' => 'mengatur-workbook-worksheet',
                'intro' => 'Cara menambah, menghapus, mengganti nama sheet, dan mengatur lebar kolom/baris.',
                'content' => [
                    'apa_itu' => 'Workbook bisa berisi banyak Worksheet. Kamu bisa menambah sheet baru dengan klik ikon +, mengganti nama dengan klik kanan tab sheet, dan mengatur lebar kolom dengan drag garis di antara header kolom.',
                    'mengapa' => 'Mengatur workbook yang rapi memudahkan navigasi dan pencarian data.',
                    'sintaks' => "Cara:\n- Tambah Sheet: Klik + di tab sheet.\n- Ganti Nama: Klik kanan tab > Rename.\n- Lebar Kolom: Drag garis di header kolom."
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 5,
                'title' => 'Membuat Border, Tabel, dan Merge Cell', 'slug' => 'membuat-tabel-border',
                'intro' => 'Belajar membuat tabel rapi dengan border, merge cell, dan pengaturan tampilan.',
                'content' => [
                    'apa_itu' => "Tabel yang rapi terdiri dari border (garis tepi), merge cell (menggabungkan cell), dan pengaturan lebar kolom/baris. Border membuat data lebih mudah dibaca, sedangkan merge cell digunakan untuk judul tabel.",
                    'mengapa' => "Tabel yang rapi akan membuat laporan lebih profesional dan mudah dipahami oleh pembaca.",
                    'sintaks' => "Langkah membuat tabel:\n1. Blok data yang ingin dijadikan tabel.\n2. Klik tab Home > Borders > All Borders.\n3. Untuk judul tabel, blok beberapa cell (misal A1:C1) lalu klik Merge & Center.\n4. Atur lebar kolom dengan drag garis di header kolom."
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 6,
                'title' => 'Format Cell: Angka, Tanggal, Mata Uang, dan Persentase', 'slug' => 'format-cell',
                'intro' => 'Mengatur format angka, mata uang, tanggal, dan persentase.',
                'content' => [
                    'apa_itu' => 'Excel bisa mengubah tampilan angka menjadi Rupiah, persentase, atau tanggal tanpa mengubah nilai aslinya. Caranya ada di menu Home > Number Format.',
                    'mengapa' => 'Laporan keuangan akan terlihat lebih profesional jika angka ditampilkan sebagai mata uang (Rp) dan rapi.',
                    'sintaks' => "Contoh:\n- 1000 diubah ke format Rupiah menjadi Rp1.000\n- 0.5 diubah ke format Persentase menjadi 50%"
                ],
            ],
            [
                'category_id' => $catL1->id, 'learning_level_id' => $lvl1->id, 'order' => 7,
                'title' => 'Operasi Matematika dan Operator Excel', 'slug' => 'operasi-matematika',
                'intro' => 'Melakukan perhitungan dasar (+, -, *, /, ^) di Excel.',
                'content' => [
                    'apa_itu' => 'Excel bisa digunakan seperti kalkulator. Kamu cukup mengetikkan tanda sama dengan (=) di awal, lalu masukkan angka dan operator matematika.',
                    'mengapa' => 'Lebih efisien daripada memakai kalkulator terpisah, karena hasilnya bisa langsung masuk ke dalam tabel.',
                    'sintaks' => "Operator Excel:\n+ (Tambah)\n- (Kurang)\n* (Kali)\n/ (Bagi)\n^ (Pangkat)\n\nContoh: =10 + 5 * 2"
                ],
            ],
        
            // LEVEL 2
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 8,
                'title' => 'SUM — Menjumlahkan Data', 'slug' => 'fungsi-sum',
                'intro' => 'Menjumlahkan banyak angka sekaligus dengan cepat.',
                'content' => [
                    'apa_itu' => 'SUM adalah fungsi untuk menjumlahkan seluruh angka dalam sebuah rentang.',
                    'mengapa' => 'Menghemat waktu dan mengurangi kesalahan hitung manual.',
                    'sintaks' => "=SUM(number1, [number2], ...)\nContoh: =SUM(A1:A10)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 9,
                'title' => 'AVERAGE — Menghitung Rata-rata', 'slug' => 'fungsi-average',
                'intro' => 'Menghitung nilai rata-rata dari sekumpulan data.',
                'content' => [
                    'apa_itu' => 'AVERAGE menjumlahkan semua angka lalu membaginya dengan jumlah data.',
                    'mengapa' => 'Memberikan gambaran umum tentang performa data tanpa harus menghitung manual.',
                    'sintaks' => "=AVERAGE(number1, [number2], ...)\nContoh: =AVERAGE(B2:B10)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 10,
                'title' => 'MAX dan MIN — Mencari Nilai Tertinggi dan Terendah', 'slug' => 'fungsi-max-min',
                'intro' => 'Mencari nilai tertinggi (MAX) dan terendah (MIN).',
                'content' => [
                    'apa_itu' => 'MAX mencari angka paling besar, MIN mencari angka paling kecil dari sebuah rentang data.',
                    'mengapa' => 'Berguna untuk mencari siapa siswa dengan nilai tertinggi, atau produk dengan penjualan terendah.',
                    'sintaks' => "=MAX(range) / =MIN(range)\nContoh: =MAX(C1:C10)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 11,
                'title' => 'COUNT, COUNTA, dan COUNTBLANK', 'slug' => 'fungsi-count',
                'intro' => 'Menghitung jumlah cell yang berisi angka, teks, atau kosong.',
                'content' => [
                    'apa_itu' => 'COUNT menghitung jumlah cell berisi angka. COUNTA menghitung cell yang tidak kosong (termasuk teks). COUNTBLANK menghitung cell yang kosong.',
                    'mengapa' => 'Sangat membantu saat kita ingin tahu ada berapa banyak data yang sudah terisi dalam sebuah tabel.',
                    'sintaks' => "=COUNT(range) / =COUNTA(range) / =COUNTBLANK(range)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 12,
                'title' => 'IF — Membuat Kondisi Logika', 'slug' => 'fungsi-if',
                'intro' => 'Membuat keputusan otomatis berdasarkan kondisi tertentu.',
                'content' => [
                    'apa_itu' => 'Fungsi IF mengecek apakah suatu kondisi BENAR atau SALAH. Jika benar, hasil A muncul. Jika salah, hasil B muncul.',
                    'mengapa' => 'Sangat penting untuk membuat laporan otomatis, seperti menentukan status kelulusan (Lulus/Tidak Lulus).',
                    'sintaks' => "=IF(logical_test, value_if_true, value_if_false)\nContoh: =IF(A1>=75, \"Lulus\", \"Gagal\")"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 13,
                'title' => 'AND, OR, dan IF Bertingkat', 'slug' => 'fungsi-and-or',
                'intro' => 'Menggabungkan beberapa kondisi logika.',
                'content' => [
                    'apa_itu' => 'AND bernilai BENAR jika semua kondisi terpenuhi. OR bernilai BENAR jika salah satu kondisi terpenuhi. IF bertingkat artinya IF di dalam IF.',
                    'mengapa' => 'Membuat logika yang lebih kompleks, seperti diskon jika belanja > 100rb DAN member VIP.',
                    'sintaks' => "=IF(AND(A1>10, B1<5), \"Ya\", \"Tidak\")"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 14,
                'title' => 'SUMIF dan SUMIFS', 'slug' => 'fungsi-sumif-sumifs',
                'intro' => 'Menjumlahkan data berdasarkan kriteria tertentu.',
                'content' => [
                    'apa_itu' => 'SUMIF menjumlahkan data hanya jika memenuhi satu kriteria. SUMIFS bisa digunakan untuk banyak kriteria sekaligus.',
                    'mengapa' => 'Sangat berguna saat ingin menghitung total penjualan khusus untuk produk tertentu saja.',
                    'sintaks' => "=SUMIF(range_kriteria, kriteria, range_jumlah)\nContoh: =SUMIF(A1:A10, \"Apel\", B1:B10)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 15,
                'title' => 'COUNTIF dan COUNTIFS', 'slug' => 'fungsi-countif',
                'intro' => 'Menghitung jumlah data berdasarkan kriteria tertentu.',
                'content' => [
                    'apa_itu' => 'COUNTIF menghitung berapa banyak data yang cocok dengan kriteria tertentu.',
                    'mengapa' => 'Misalnya, ingin menghitung ada berapa banyak siswa laki-laki di kelas.',
                    'sintaks' => "=COUNTIF(range, kriteria)\nContoh: =COUNTIF(B2:B100, \"Laki-laki\")"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 16,
                'title' => 'AVERAGEIF dan AVERAGEIFS', 'slug' => 'fungsi-averageif',
                'intro' => 'Menghitung rata-rata data berdasarkan kriteria tertentu.',
                'content' => [
                    'apa_itu' => 'AVERAGEIF mencari rata-rata hanya untuk data yang memenuhi kriteria.',
                    'mengapa' => 'Berguna untuk mencari rata-rata nilai khusus untuk siswa perempuan saja, misalnya.',
                    'sintaks' => "=AVERAGEIF(range_kriteria, kriteria, range_rata-rata)"
                ],
            ],
            [
                'category_id' => $catL2->id, 'learning_level_id' => $lvl2->id, 'order' => 17,
                'title' => 'Fungsi Teks: LEFT, RIGHT, MID, LEN, TRIM, dan CONCAT', 'slug' => 'fungsi-teks',
                'intro' => 'Mengolah data teks seperti memotong dan menggabungkan.',
                'content' => [
                    'apa_itu' => 'LEFT mengambil teks dari kiri, RIGHT dari kanan, MID dari tengah, LEN menghitung panjang teks, TRIM menghapus spasi berlebih, CONCAT menggabungkan teks.',
                    'mengapa' => 'Sangat penting saat mengolah data nama, alamat, atau kode barang.',
                    'sintaks' => "=LEFT(A1, 3) // Ambil 3 huruf dari kiri\n=CONCAT(A1, B1) // Gabungkan isi A1 dan B1"
                ],
            ],

            // LEVEL 3
            [
                'category_id' => $catL3->id, 'learning_level_id' => $lvl3->id, 'order' => 18,
                'title' => 'Relative, Absolute, dan Mixed Cell Reference', 'slug' => 'cell-reference',
                'intro' => 'Memahami perbedaan referensi sel relatif (A1), absolut ($A$1), dan campuran.',
                'content' => [
                    'apa_itu' => "Relative (A1): Alamat cell yang berubah saat rumus disalin. Jika kamu menyalin rumus dari D2 ke D3, referensi A1 akan berubah menjadi A2.\n\nAbsolute (\$A\$1): Alamat cell yang terkunci. Kolom dan baris tidak berubah saat rumus disalin.\n\nMixed (\$A1 atau A\$1): Hanya salah satu bagian yang terkunci.\n- \$A1: Kolom A terkunci, baris bisa berubah.\n- A\$1: Baris 1 terkunci, kolom bisa berubah.",
                    'mengapa' => "Kunci untuk membuat rumus yang bisa di-copy ke seluruh tabel tanpa harus mengetik ulang. Jika tidak memahami ini, rumus kamu akan menghasilkan hasil yang salah saat disalin.",
                    'sintaks' => "Relative: =C2*11%\nAbsolute: =C2*\$G\$1\nMixed: =\$C2*D\$1"
                ],
            ],
            [
                'category_id' => $catL3->id, 'learning_level_id' => $lvl3->id, 'order' => 19,
                'title' => 'Fungsi Tanggal dan Waktu', 'slug' => 'fungsi-tanggal-waktu',
                'intro' => 'Mengolah data tanggal dan waktu dengan TODAY, NOW, DAY, MONTH, YEAR, dll.',
                'content' => [
                    'apa_itu' => 'Excel menyimpan tanggal sebagai angka serial. Fungsi seperti TODAY(), NOW(), DAY(), MONTH(), YEAR() membantu mengekstrak informasi dari tanggal.',
                    'mengapa' => 'Sangat penting untuk laporan keuangan, absensi, atau jadwal proyek.',
                    'sintaks' => "=TODAY() // Tanggal hari ini\n=MONTH(A1) // Mengambil bulan dari tanggal di A1"
                ],
            ],
            [
                'category_id' => $catL3->id, 'learning_level_id' => $lvl3->id, 'order' => 20,
                'title' => 'VLOOKUP, HLOOKUP, dan XLOOKUP', 'slug' => 'fungsi-lookup',
                'intro' => 'Mencari data dari tabel referensi. Sangat berguna untuk menggabungkan data dari dua tabel berbeda.',
                'content' => [
                    'apa_itu' => 'VLOOKUP mencari nilai di kolom paling kiri sebuah tabel, lalu mengembalikan nilai dari kolom lain. HLOOKUP secara horizontal. XLOOKUP versi modern yang lebih fleksibel.',
                    'mengapa' => 'Sangat sering dipakai di dunia kerja untuk menggabungkan dua tabel data yang berbeda.',
                    'sintaks' => "=VLOOKUP(nilai_dicari, tabel_referensi, nomor_kolom, FALSE)\n=VLOOKUP(D2, A2:B10, 2, FALSE)"
                ],
            ],
            [
                'category_id' => $catL3->id, 'learning_level_id' => $lvl3->id, 'order' => 21,
                'title' => 'IFERROR dan Penanganan Kesalahan Formula', 'slug' => 'fungsi-iferror',
                'intro' => 'Menangani error seperti #N/A, #DIV/0!, atau #VALUE! agar laporan tetap rapi.',
                'content' => [
                    'apa_itu' => 'IFERROR membungkus rumus. Jika rumus menghasilkan error, ia akan menampilkan nilai alternatif (misal: "Data tidak ditemukan" atau 0) alih-alih pesan error.',
                    'mengapa' => 'Membuat laporan terlihat profesional dan mudah dibaca, tanpa pesan error yang menakutkan.',
                    'sintaks' => "=IFERROR(rumus, nilai_jika_error)\nContoh: =IFERROR(VLOOKUP(...), \"Tidak ada\")"
                ],
            ],

            // LEVEL 4
            [
                'category_id' => $catL4->id, 'learning_level_id' => $lvl3->id, 'order' => 22,
                'title' => 'Sorting dan Filtering Data', 'slug' => 'sorting-filtering',
                'intro' => 'Mengurutkan data dan menyaring data berdasarkan kriteria.',
                'content' => [
                    'apa_itu' => 'Sorting mengurutkan data (A-Z atau Z-A). Filter menyembunyikan baris yang tidak sesuai kriteria.',
                    'mengapa' => 'Membantu menemukan data spesifik dengan cepat.',
                    'sintaks' => "Sort: Tab Data > Sort.\nFilter: Tab Data > Filter (Ctrl+Shift+L)."
                ],
            ],
            [
                'category_id' => $catL4->id, 'learning_level_id' => $lvl3->id, 'order' => 23,
                'title' => 'Conditional Formatting', 'slug' => 'conditional-formatting',
                'intro' => 'Mewarnai cell otomatis berdasarkan aturan tertentu.',
                'content' => [
                    'apa_itu' => 'Conditional Formatting memberi warna atau ikon pada cell yang memenuhi kondisi. Contoh: nilai di bawah 70 berwarna merah.',
                    'mengapa' => 'Membuat data penting langsung terlihat secara visual.',
                    'sintaks' => "Tab Home > Conditional Formatting > Pilih aturan."
                ],
            ],
            [
                'category_id' => $catL4->id, 'learning_level_id' => $lvl3->id, 'order' => 24,
                'title' => 'Data Validation dan Dropdown', 'slug' => 'data-validation',
                'intro' => 'Membatasi input data dan membuat dropdown list.',
                'content' => [
                    'apa_itu' => 'Data Validation membatasi jenis data yang boleh dimasukkan (misal hanya 1-100). Bisa juga digunakan untuk membuat dropdown list.',
                    'mengapa' => 'Mencegah kesalahan input data.',
                    'sintaks' => "Tab Data > Data Validation."
                ],
            ],

            // LEVEL 5
            [
                'category_id' => $catL5->id, 'learning_level_id' => $lvl4->id, 'order' => 25,
                'title' => 'Membuat Chart dan Grafik', 'slug' => 'membuat-chart',
                'intro' => 'Mengubah data menjadi grafik visual (Column, Line, Pie, dll).',
                'content' => [
                    'apa_itu' => 'Chart adalah representasi visual dari data. Excel menyediakan berbagai jenis chart seperti Column, Line, Pie, Bar, dan Scatter.',
                    'mengapa' => 'Grafik memudahkan pembaca memahami tren dan pola data.',
                    'sintaks' => "Pilih data > Insert > Chart."
                ],
            ],
            [
                'category_id' => $catL5->id, 'learning_level_id' => $lvl4->id, 'order' => 26,
                'title' => 'PivotTable dan PivotChart', 'slug' => 'pivottable-dashboard',
                'intro' => 'Merangkum ribuan data menjadi tabel ringkas dan grafik interaktif.',
                'content' => [
                    'apa_itu' => 'PivotTable merangkum data besar menjadi tabel ringkas. PivotChart adalah versi grafik dari PivotTable.',
                    'mengapa' => 'Dibutuhkan oleh manajer atau analis untuk mengambil keputusan bisnis.',
                    'sintaks' => "Pilih data > Insert > PivotTable."
                ],
            ],
        ];

        foreach ($lessonsData as $data) {
            $lesson = Lesson::create($data);
            LessonExample::create([
                'lesson_id' => $lesson->id, 'title' => 'Contoh Penerapan ' . $lesson->title,
                'case_description' => 'Perhatikan contoh penggunaan fungsi ini.',
                'data_table' => [['Data 1', '100'], ['Data 2', '200']],
                'question' => 'Bagaimana cara mengaplikasikannya?', 'formula_used' => 'Lihat sintaks.',
                'steps' => ['Langkah 1', 'Langkah 2'], 'final_result' => 'Selesai.',
            ]);
            for ($i = 1; $i <= 5; $i++) {
                $ex = Exercise::create(['lesson_id' => $lesson->id, 'question' => 'Soal ' . $i, 'type' => 'multiple_choice', 'order' => $i]);
                ExerciseOption::create(['exercise_id' => $ex->id, 'label' => 'A', 'text' => 'Benar', 'is_correct' => true]);
                ExerciseOption::create(['exercise_id' => $ex->id, 'label' => 'B', 'text' => 'Salah', 'is_correct' => false]);
            }
        }

                // 5. KAMUS RUMUS
                $formulas = [

                    // MATEMATIKA & STATISTIK DASAR
                    [
                        'name' => 'SUM',
                        'slug' => 'sum',
                        'cat' => 'Matematika',
                        'desc' => 'Menjumlahkan angka.',
                        'syntax' => '=SUM(number1, ...)',
                        'ex' => '=SUM(B1:B3)',
                        'case' => 'Menjumlahkan total belanja.',
                        'res' => 'Total belanja Rp45.000.',
                        'before' => [['Beras', '15000'], ['Minyak', '20000'], ['Gula', '10000'], ['Total', '=SUM(B1:B3)']],
                        'after' => [['Beras', '15000'], ['Minyak', '20000'], ['Gula', '10000'], ['Total', '45000']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'AVERAGE',
                        'slug' => 'average',
                        'cat' => 'Statistik',
                        'desc' => 'Rata-rata.',
                        'syntax' => '=AVERAGE(number1, ...)',
                        'ex' => '=AVERAGE(B1:B3)',
                        'case' => 'Rata-rata nilai ujian.',
                        'res' => 'Rata-rata 80.',
                        'before' => [['Siswa A', '80'], ['Siswa B', '90'], ['Siswa C', '70'], ['Rata-rata', '=AVERAGE(B1:B3)']],
                        'after' => [['Siswa A', '80'], ['Siswa B', '90'], ['Siswa C', '70'], ['Rata-rata', '80']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
        
                    // STATISTIK
                    [
                        'name' => 'MAX',
                        'slug' => 'max',
                        'cat' => 'Statistik',
                        'desc' => 'Mencari nilai tertinggi.',
                        'syntax' => '=MAX(range)',
                        'ex' => '=MAX(C1:C10)',
                        'case' => 'Nilai tertinggi siswa.',
                        'res' => 'Nilai tertinggi 95.',
                        'before' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['MAX', '=MAX(B1:B3)']],
                        'after' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['MAX', '95']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'MIN',
                        'slug' => 'min',
                        'cat' => 'Statistik',
                        'desc' => 'Mencari nilai terendah.',
                        'syntax' => '=MIN(range)',
                        'ex' => '=MIN(C1:C10)',
                        'case' => 'Nilai terendah siswa.',
                        'res' => 'Nilai terendah 70.',
                        'before' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['MIN', '=MIN(B1:B3)']],
                        'after' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['MIN', '70']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'COUNT',
                        'slug' => 'count',
                        'cat' => 'Statistik',
                        'desc' => 'Menghitung jumlah data angka.',
                        'syntax' => '=COUNT(range)',
                        'ex' => '=COUNT(A1:A10)',
                        'case' => 'Menghitung jumlah siswa.',
                        'res' => 'Ada 3 siswa.',
                        'before' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['Jumlah', '=COUNT(B1:B3)']],
                        'after' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', '80'], ['Jumlah', '3']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'COUNTA',
                        'slug' => 'counta',
                        'cat' => 'Statistik',
                        'desc' => 'Menghitung data tidak kosong.',
                        'syntax' => '=COUNTA(range)',
                        'ex' => '=COUNTA(A1:A10)',
                        'case' => 'Menghitung semua baris terisi.',
                        'res' => 'Ada 3 data.',
                        'before' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', 'Teks'], ['Jumlah', '=COUNTA(B1:B3)']],
                        'after' => [['Siswa A', '70'], ['Siswa B', '95'], ['Siswa C', 'Teks'], ['Jumlah', '3']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'COUNTBLANK',
                        'slug' => 'countblank',
                        'cat' => 'Statistik',
                        'desc' => 'Menghitung sel kosong.',
                        'syntax' => '=COUNTBLANK(range)',
                        'ex' => '=COUNTBLANK(A1:A10)',
                        'case' => 'Menghitung sel yang kosong.',
                        'res' => 'Ada 1 sel kosong.',
                        'before' => [['Siswa A', '70'], ['Siswa B', ''], ['Siswa C', '80'], ['Kosong', '=COUNTBLANK(B1:B3)']],
                        'after' => [['Siswa A', '70'], ['Siswa B', ''], ['Siswa C', '80'], ['Kosong', '1']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
        
                    // LOGIKA
                    [
                        'name' => 'IF',
                        'slug' => 'if',
                        'cat' => 'Logika',
                        'desc' => 'Membuat kondisi logika.',
                        'syntax' => '=IF(test, true, false)',
                        'ex' => '=IF(A1>=75, "Lulus", "Gagal")',
                        'case' => 'Mengecek kelulusan siswa.',
                        'res' => 'Andi Lulus.',
                        'before' => [['Andi', '80', '=IF(B1>=75, "Lulus", "Gagal")']],
                        'after' => [['Andi', '80', 'Lulus']],
                        'hl_before' => ['C1'],
                        'hl_after' => ['C1']
                    ],
                    [
                        'name' => 'AND',
                        'slug' => 'and',
                        'cat' => 'Logika',
                        'desc' => 'Mengecek semua kondisi benar.',
                        'syntax' => '=AND(cond1, cond2)',
                        'ex' => '=IF(AND(A1>50, B1="Lulus"), "Ya", "Tidak")',
                        'case' => 'Siswa lulus jika nilai > 50 DAN status Lulus.',
                        'res' => 'Ya.',
                        'before' => [['Andi', '80', 'Lulus', '=IF(AND(B1>50, C1="Lulus"), "Ya", "Tidak")']],
                        'after' => [['Andi', '80', 'Lulus', 'Ya']],
                        'hl_before' => ['D1'],
                        'hl_after' => ['D1']
                    ],
                    [
                        'name' => 'OR',
                        'slug' => 'or',
                        'cat' => 'Logika',
                        'desc' => 'Mengecek salah satu kondisi benar.',
                        'syntax' => '=OR(cond1, cond2)',
                        'ex' => '=IF(OR(A1>50, B1="Lulus"), "Ya", "Tidak")',
                        'case' => 'Siswa lulus jika nilai > 50 ATAU status Lulus.',
                        'res' => 'Ya.',
                        'before' => [['Andi', '30', 'Lulus', '=IF(OR(B1>50, C1="Lulus"), "Ya", "Tidak")']],
                        'after' => [['Andi', '30', 'Lulus', 'Ya']],
                        'hl_before' => ['D1'],
                        'hl_after' => ['D1']
                    ],
        
                    // TEKS
                    [
                        'name' => 'LEFT',
                        'slug' => 'left',
                        'cat' => 'Teks',
                        'desc' => 'Mengambil karakter dari kiri.',
                        'syntax' => '=LEFT(text, num)',
                        'ex' => '=LEFT("ExcelMate", 5)',
                        'case' => 'Mengambil 5 huruf pertama.',
                        'res' => 'Excel.',
                        'before' => [['Teks', 'ExcelMate'], ['Hasil', '=LEFT(A1, 5)']],
                        'after' => [['Teks', 'ExcelMate'], ['Hasil', 'Excel']],
                        'hl_before' => ['B2'],
                        'hl_after' => ['B2']
                    ],
                    [
                        'name' => 'RIGHT',
                        'slug' => 'right',
                        'cat' => 'Teks',
                        'desc' => 'Mengambil karakter dari kanan.',
                        'syntax' => '=RIGHT(text, num)',
                        'ex' => '=RIGHT("ExcelMate", 4)',
                        'case' => 'Mengambil 4 huruf terakhir.',
                        'res' => 'Mate.',
                        'before' => [['Teks', 'ExcelMate'], ['Hasil', '=RIGHT(A1, 4)']],
                        'after' => [['Teks', 'ExcelMate'], ['Hasil', 'Mate']],
                        'hl_before' => ['B2'],
                        'hl_after' => ['B2']
                    ],
                    [
                        'name' => 'MID',
                        'slug' => 'mid',
                        'cat' => 'Teks',
                        'desc' => 'Mengambil karakter dari tengah.',
                        'syntax' => '=MID(text, start, num)',
                        'ex' => '=MID("ExcelMate", 3, 2)',
                        'case' => 'Mengambil 2 huruf dari posisi ke-3.',
                        'res' => 'ce.',
                        'before' => [['Teks', 'ExcelMate'], ['Hasil', '=MID(A1, 3, 2)']],
                        'after' => [['Teks', 'ExcelMate'], ['Hasil', 'ce']],
                        'hl_before' => ['B2'],
                        'hl_after' => ['B2']
                    ],
                    [
                        'name' => 'LEN',
                        'slug' => 'len',
                        'cat' => 'Teks',
                        'desc' => 'Menghitung panjang teks.',
                        'syntax' => '=LEN(text)',
                        'ex' => '=LEN("ExcelMate")',
                        'case' => 'Menghitung jumlah karakter.',
                        'res' => '9 karakter.',
                        'before' => [['Teks', 'ExcelMate'], ['Panjang', '=LEN(A1)']],
                        'after' => [['Teks', 'ExcelMate'], ['Panjang', '9']],
                        'hl_before' => ['B2'],
                        'hl_after' => ['B2']
                    ],
                    [
                        'name' => 'TRIM',
                        'slug' => 'trim',
                        'cat' => 'Teks',
                        'desc' => 'Menghapus spasi berlebih.',
                        'syntax' => '=TRIM(text)',
                        'ex' => '=TRIM("  Excel  ")',
                        'case' => 'Membersihkan spasi berlebih.',
                        'res' => 'Excel.',
                        'before' => [['Teks', '  Excel  '], ['Bersih', '=TRIM(A1)']],
                        'after' => [['Teks', '  Excel  '], ['Bersih', 'Excel']],
                        'hl_before' => ['B2'],
                        'hl_after' => ['B2']
                    ],
                    [
                        'name' => 'CONCAT',
                        'slug' => 'concat',
                        'cat' => 'Teks',
                        'desc' => 'Menggabungkan teks.',
                        'syntax' => '=CONCAT(text1, text2)',
                        'ex' => '=CONCAT("Excel", "Mate")',
                        'case' => 'Menggabungkan dua teks.',
                        'res' => 'ExcelMate.',
                        'before' => [['Kata 1', 'Excel'], ['Kata 2', 'Mate'], ['Gabung', '=CONCAT(A1, B1)']],
                        'after' => [['Kata 1', 'Excel'], ['Kata 2', 'Mate'], ['Gabung', 'ExcelMate']],
                        'hl_before' => ['A3'],
                        'hl_after' => ['A3']
                    ],
        
                    // MATEMATIKA DENGAN KRITERIA
                    [
                        'name' => 'SUMIF',
                        'slug' => 'sumif',
                        'cat' => 'Matematika',
                        'desc' => 'Menjumlahkan dengan kriteria.',
                        'syntax' => '=SUMIF(range, criteria, sum_range)',
                        'ex' => '=SUMIF(A1:A3, "Apel", B1:B3)',
                        'case' => 'Menjumlahkan penjualan Apel saja.',
                        'res' => 'Total Apel 150.',
                        'before' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Total Apel', '=SUMIF(A1:A3, "Apel", B1:B3)']],
                        'after' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Total Apel', '150']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'SUMIFS',
                        'slug' => 'sumifs',
                        'cat' => 'Matematika',
                        'desc' => 'Menjumlahkan dengan banyak kriteria.',
                        'syntax' => '=SUMIFS(sum_range, crit_range1, crit1, ...)',
                        'ex' => '=SUMIFS(C1:C3, A1:A3, "Apel", B1:B3, "Lunas")',
                        'case' => 'Menjumlahkan Apel yang Lunas.',
                        'res' => 'Total 100.',
                        'before' => [['Apel', 'Lunas', '100'], ['Jeruk', 'Lunas', '200'], ['Apel', 'Belum', '50'], ['Total', '=SUMIFS(C1:C3, A1:A3, "Apel", B1:B3, "Lunas")']],
                        'after' => [['Apel', 'Lunas', '100'], ['Jeruk', 'Lunas', '200'], ['Apel', 'Belum', '50'], ['Total', '100']],
                        'hl_before' => ['C4'],
                        'hl_after' => ['C4']
                    ],
                    [
                        'name' => 'COUNTIF',
                        'slug' => 'countif',
                        'cat' => 'Statistik',
                        'desc' => 'Menghitung dengan kriteria.',
                        'syntax' => '=COUNTIF(range, criteria)',
                        'ex' => '=COUNTIF(A1:A3, "Apel")',
                        'case' => 'Menghitung ada berapa Apel.',
                        'res' => 'Ada 2 Apel.',
                        'before' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Jumlah Apel', '=COUNTIF(A1:A3, "Apel")']],
                        'after' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Jumlah Apel', '2']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'COUNTIFS',
                        'slug' => 'countifs',
                        'cat' => 'Statistik',
                        'desc' => 'Menghitung dengan banyak kriteria.',
                        'syntax' => '=COUNTIFS(range1, crit1, range2, crit2)',
                        'ex' => '=COUNTIFS(A1:A3, "Apel", B1:B3, "Lunas")',
                        'case' => 'Menghitung Apel yang Lunas.',
                        'res' => 'Ada 1.',
                        'before' => [['Apel', 'Lunas'], ['Jeruk', 'Lunas'], ['Apel', 'Belum'], ['Jumlah', '=COUNTIFS(A1:A3, "Apel", B1:B3, "Lunas")']],
                        'after' => [['Apel', 'Lunas'], ['Jeruk', 'Lunas'], ['Apel', 'Belum'], ['Jumlah', '1']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'AVERAGEIF',
                        'slug' => 'averageif',
                        'cat' => 'Statistik',
                        'desc' => 'Rata-rata dengan kriteria.',
                        'syntax' => '=AVERAGEIF(range, criteria, avg_range)',
                        'ex' => '=AVERAGEIF(A1:A3, "Apel", B1:B3)',
                        'case' => 'Rata-rata nilai Apel saja.',
                        'res' => 'Rata-rata Apel 75.',
                        'before' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Rata-rata Apel', '=AVERAGEIF(A1:A3, "Apel", B1:B3)']],
                        'after' => [['Apel', '100'], ['Jeruk', '200'], ['Apel', '50'], ['Rata-rata Apel', '75']],
                        'hl_before' => ['B4'],
                        'hl_after' => ['B4']
                    ],
                    [
                        'name' => 'AVERAGEIFS',
                        'slug' => 'averageifs',
                        'cat' => 'Statistik',
                        'desc' => 'Rata-rata dengan banyak kriteria.',
                        'syntax' => '=AVERAGEIFS(avg_range, crit_range1, crit1, ...)',
                        'ex' => '=AVERAGEIFS(C1:C3, A1:A3, "Apel", B1:B3, "Lunas")',
                        'case' => 'Rata-rata Apel yang Lunas.',
                        'res' => 'Rata-rata 100.',
                        'before' => [['Apel', 'Lunas', '100'], ['Jeruk', 'Lunas', '200'], ['Apel', 'Belum', '50'], ['Rata-rata', '=AVERAGEIFS(C1:C3, A1:A3, "Apel", B1:B3, "Lunas")']],
                        'after' => [['Apel', 'Lunas', '100'], ['Jeruk', 'Lunas', '200'], ['Apel', 'Belum', '50'], ['Rata-rata', '100']],
                        'hl_before' => ['C4'],
                        'hl_after' => ['C4']
                    ],
        
                    // PENCARIAN (LOOKUP)
                    [
                        'name' => 'VLOOKUP',
                        'slug' => 'vlookup',
                        'cat' => 'Lookup',
                        'desc' => 'Mencari data vertikal.',
                        'syntax' => '=VLOOKUP(...)',
                        'ex' => '=VLOOKUP(D1, A1:B3, 2, FALSE)',
                        'case' => 'Mencari harga Jeruk.',
                        'res' => 'Harga 7000.',
                        'before' => [['Apel', '5000', '', 'Jeruk', '=VLOOKUP(D1, A1:B3, 2, FALSE)'], ['Jeruk', '7000', '', '', ''], ['Mangga', '8000', '', '', '']],
                        'after' => [['Apel', '5000', '', 'Jeruk', '7000'], ['Jeruk', '7000', '', '', ''], ['Mangga', '8000', '', '', '']],
                        'hl_before' => ['E1'],
                        'hl_after' => ['E1']
                    ],
                    [
                        'name' => 'HLOOKUP',
                        'slug' => 'hlookup',
                        'cat' => 'Lookup',
                        'desc' => 'Mencari data horizontal.',
                        'syntax' => '=HLOOKUP(...)',
                        'ex' => '=HLOOKUP(B1, A1:B3, 2, FALSE)',
                        'case' => 'Mencari data horizontal.',
                        'res' => 'Hasil ditemukan.',
                        'before' => [['Header1', 'Header2', 'Header3'], ['Data1', 'Data2', 'Data3'], ['=HLOOKUP("Header2", A1:C2, 2, FALSE)', '', '']],
                        'after' => [['Header1', 'Header2', 'Header3'], ['Data1', 'Data2', 'Data3'], ['Data2', '', '']],
                        'hl_before' => ['A3'],
                        'hl_after' => ['A3']
                    ],
                    [
                        'name' => 'XLOOKUP',
                        'slug' => 'xlookup',
                        'cat' => 'Lookup',
                        'desc' => 'Pencarian modern.',
                        'syntax' => '=XLOOKUP(lookup, array, return)',
                        'ex' => '=XLOOKUP(D1, A1:A3, B1:B3)',
                        'case' => 'Mencari harga Jeruk dengan XLOOKUP.',
                        'res' => 'Harga 7000.',
                        'before' => [['Apel', '5000', '', 'Jeruk', '=XLOOKUP(D1, A1:A3, B1:B3)'], ['Jeruk', '7000', '', '', ''], ['Mangga', '8000', '', '', '']],
                        'after' => [['Apel', '5000', '', 'Jeruk', '7000'], ['Jeruk', '7000', '', '', ''], ['Mangga', '8000', '', '', '']],
                        'hl_before' => ['E1'],
                        'hl_after' => ['E1']
                    ],
        
                    // IFERROR
                    [
                        'name' => 'IFERROR',
                        'slug' => 'iferror',
                        'cat' => 'Logika',
                        'desc' => 'Menangani error.',
                        'syntax' => '=IFERROR(value, value_if_error)',
                        'ex' => '=IFERROR(10/0, "Error")',
                        'case' => 'Mengubah #DIV/0! menjadi teks.',
                        'res' => 'Error.',
                        'before' => [['Pembagian', '=10/0']],
                        'after' => [['Pembagian', '#DIV/0!']],
                        'hl_before' => ['B1'],
                        'hl_after' => ['B1']
                    ],
                ];
        
                // SIMPAN DATA FORMULA KE DATABASE
                foreach ($formulas as $formula) {
                    Formula::create([
                        'name' => $formula['name'],
                        'slug' => $formula['slug'],
                        'category' => $formula['cat'],
                        'description' => $formula['desc'],
                        'syntax' => $formula['syntax'],
                        'example' => $formula['ex'],
                        'study_case' => $formula['case'],
                        'study_result' => $formula['res'],
                        'case_table_before' => $formula['before'],
                        'case_table_after' => $formula['after'],
                    ]);
                }
            }
        }