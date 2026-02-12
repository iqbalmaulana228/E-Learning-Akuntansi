/* =========================================
   AkuntansiPro — script.js
   Navigation + Quiz Engine + Progress Tracking
   ========================================= */

'use strict';

// ===== STATE =====
const state = {
  currentPage: 'home',
  currentQuiz: null,
  currentQuestion: 0,
  userAnswers: [],
  score: 0,
  xp: 0,
  quizScores: {},       // { 0: 80, 1: 70, ... }
  completedLevels: [],   // [0, 1, 2, ...]
  readLevels: [],        // [0, 1, 2, ...] - levels that have been read
  completedModules: [],  // [1, 2] - modules that have been completed
};

// ===== PAGE NAMES =====
const pageTitles = {
  home: 'Beranda',
  roadmap: 'Peta Belajar',
  module1: 'Modul 1: Akuntansi Dasar',
  module2: 'Modul 2: Akuntansi Sektor Publik',
  level0: 'Level 0 — Pra-Akuntansi',
  level1: 'Level 1 — Konsep Dasar',
  level2: 'Level 2 — Operasional',
  level3: 'Level 3 — Siklus Akuntansi',
  level4: 'Level 4 — Laporan Keuangan',
  level5: 'Level 5 — Analisis & Penguatan',
  level6: 'Level 6 — Expert',
  level7: 'Level 7 — Pengantar Akuntansi Publik',
  level8: 'Level 8 — Pengelolaan Keuangan Publik',
  level9: 'Level 9 — Audit & Etika Publik',
  quiz: 'Quiz & Ujian',
  'quiz-public': 'Quiz Modul Publik',
  progress: 'Progres Saya',
};

// ===== QUIZ DATABASE =====
const quizData = [
  // ---- LEVEL 0: PRA-AKUNTANSI ----
  {
    level: 0,
    levelName: 'Level 0 — Pra-Akuntansi',
    questions: [
      {
        q: 'Apa yang dimaksud dengan transaksi keuangan?',
        opts: [
          'Pembicaraan antara dua orang tentang uang',
          'Kejadian ekonomi yang mempengaruhi posisi keuangan suatu entitas',
          'Pembuatan laporan keuangan tahunan',
          'Perhitungan keuntungan bisnis'
        ],
        correct: 1,
        explain: 'Transaksi keuangan adalah setiap kejadian ekonomi yang mempengaruhi posisi keuangan suatu entitas, seperti penjualan, pembelian, atau pembayaran.'
      },
      {
        q: 'Dokumen manakah yang merupakan BUKTI TRANSAKSI yang valid?',
        opts: ['Buku catatan harian pemilik', 'Kuitansi resmi bertanda tangan', 'Janji lisan dari pembeli', 'Email tidak resmi'],
        correct: 1,
        explain: 'Kuitansi resmi bertanda tangan adalah bukti transaksi yang valid dan dapat digunakan sebagai dasar pencatatan akuntansi.'
      },
      {
        q: 'Prinsip "No document, no entry" dalam akuntansi berarti...',
        opts: [
          'Akuntansi tidak memerlukan dokumen apapun',
          'Setiap transaksi harus didukung bukti tertulis sebelum dicatat',
          'Entri jurnal boleh dibuat tanpa bukti jika jumlahnya kecil',
          'Dokumen hanya diperlukan untuk transaksi di atas Rp 1 juta'
        ],
        correct: 1,
        explain: 'Prinsip ini menegaskan bahwa setiap pencatatan akuntansi HARUS didukung oleh bukti transaksi yang sah dan dapat diverifikasi.'
      },
      {
        q: 'Warung Makan Ibu Sari menjual nasi goreng dan menerima uang tunai. Ini adalah contoh dari...',
        opts: ['Kewajiban bisnis', 'Transaksi keuangan', 'Penyesuaian akuntansi', 'Laporan keuangan'],
        correct: 1,
        explain: 'Penjualan nasi goreng dengan menerima uang tunai adalah contoh transaksi keuangan — ada pertukaran nilai antara dua pihak.'
      },
      {
        q: 'Siapa sajakah yang membutuhkan informasi akuntansi? (pilih yang PALING lengkap)',
        opts: [
          'Hanya pemilik bisnis',
          'Hanya bank dan kreditur',
          'Pemilik, investor, kreditur, pemerintah, dan manajemen',
          'Hanya pemerintah untuk keperluan pajak'
        ],
        correct: 2,
        explain: 'Informasi akuntansi dibutuhkan oleh berbagai pihak: pemilik (kinerja bisnis), investor (keputusan investasi), kreditur (kemampuan bayar), pemerintah (pajak), dan manajemen (pengambilan keputusan).'
      },
      {
        q: 'Dokumen yang diterbitkan oleh penjual kepada pembeli sebagai tagihan disebut...',
        opts: ['Kuitansi', 'Nota', 'Faktur (Invoice)', 'Slip Bank'],
        correct: 2,
        explain: 'Faktur atau Invoice adalah dokumen yang diterbitkan penjual kepada pembeli yang berisi rincian barang/jasa dan jumlah yang harus dibayar.'
      },
      {
        q: 'Apa bentuk badan usaha yang TERPISAH secara hukum dari pemiliknya?',
        opts: ['Usaha perorangan', 'Firma', 'Perseroan Terbatas (PT)', 'Kemitraan tidak resmi'],
        correct: 2,
        explain: 'Perseroan Terbatas (PT) adalah entitas hukum yang terpisah dari pemiliknya. Pemilik hanya bertanggung jawab sebatas saham yang dimiliki.'
      },
      {
        q: 'Manakah yang BUKAN merupakan tujuan akuntansi?',
        opts: [
          'Menyediakan informasi untuk pengambilan keputusan',
          'Mencatat dan merangkum transaksi keuangan',
          'Menentukan kebijakan pemasaran perusahaan',
          'Melaporkan posisi keuangan kepada pihak berkepentingan'
        ],
        correct: 2,
        explain: 'Menentukan kebijakan pemasaran adalah tugas departemen pemasaran, bukan fungsi akuntansi. Akuntansi berfokus pada informasi keuangan.'
      },
      {
        q: 'Pak Budi meminjam uang dari bank untuk bisnisnya. Dokumen yang menjadi bukti transaksi ini adalah...',
        opts: ['Buku tabungan Pak Budi', 'Perjanjian kredit dan slip setoran bank', 'Kartu nama Pak Budi', 'Nota pembelian barang'],
        correct: 1,
        explain: 'Perjanjian kredit dan slip setoran bank adalah bukti resmi transaksi pinjaman yang dapat digunakan sebagai dasar pencatatan akuntansi.'
      },
      {
        q: 'Akuntansi sering disebut sebagai "bahasa bisnis" karena...',
        opts: [
          'Akuntansi menggunakan bahasa Inggris secara internasional',
          'Akuntansi menyediakan informasi keuangan yang dapat dipahami semua pihak berkepentingan',
          'Akuntan harus mahir berbahasa asing',
          'Laporan keuangan ditulis dalam bahasa formal'
        ],
        correct: 1,
        explain: 'Akuntansi disebut bahasa bisnis karena informasi keuangan yang dihasilkan dapat dipahami dan dikomunikasikan kepada semua pihak yang berkepentingan dengan bisnis.'
      }
    ]
  },

  // ---- LEVEL 1: KONSEP DASAR ----
  {
    level: 1,
    levelName: 'Level 1 — Konsep Dasar',
    questions: [
      {
        q: 'Persamaan dasar akuntansi yang benar adalah...',
        opts: [
          'Aset = Kewajiban − Ekuitas',
          'Aset = Kewajiban + Ekuitas',
          'Ekuitas = Aset + Kewajiban',
          'Kewajiban = Aset + Ekuitas'
        ],
        correct: 1,
        explain: 'Persamaan dasar akuntansi adalah: Aset = Kewajiban + Ekuitas. Ini adalah fondasi seluruh sistem double-entry bookkeeping.'
      },
      {
        q: 'Konsep "Entitas Bisnis" berarti...',
        opts: [
          'Perusahaan adalah entitas yang akan terus hidup',
          'Keuangan bisnis harus dipisahkan dari keuangan pribadi pemilik',
          'Bisnis harus memiliki minimal 2 pemilik',
          'Akuntansi harus menggunakan mata uang yang sama'
        ],
        correct: 1,
        explain: 'Konsep entitas bisnis mengharuskan keuangan bisnis dan keuangan pribadi pemilik dipisahkan secara total, meskipun pemilik adalah satu-satunya pemilik bisnis.'
      },
      {
        q: 'Going Concern dalam akuntansi berarti...',
        opts: [
          'Perusahaan sedang mengalami masalah keuangan',
          'Diasumsikan perusahaan akan terus beroperasi dalam jangka panjang',
          'Laporan keuangan dibuat setiap tahun',
          'Perusahaan harus terus berkembang'
        ],
        correct: 1,
        explain: 'Going Concern (kelangsungan usaha) adalah asumsi bahwa perusahaan akan terus beroperasi tanpa batas waktu, kecuali ada bukti sebaliknya. Ini mempengaruhi cara penilaian aset.'
      },
      {
        q: 'Toko Makmur membeli komputer seharga Rp 8 juta tunai. Apa dampaknya terhadap persamaan akuntansi?',
        opts: [
          'Aset bertambah Rp 8 juta, Kewajiban bertambah Rp 8 juta',
          'Aset tetap, tetapi komposisi berubah (Kas turun, Peralatan naik)',
          'Ekuitas berkurang Rp 8 juta',
          'Kewajiban berkurang Rp 8 juta'
        ],
        correct: 1,
        explain: 'Pembelian tunai hanya mengubah komposisi aset: Kas berkurang Rp 8 juta dan Peralatan (Komputer) bertambah Rp 8 juta. Total aset tidak berubah, persamaan tetap seimbang.'
      },
      {
        q: 'Perbedaan UTAMA basis kas dan basis akrual adalah...',
        opts: [
          'Basis kas lebih akurat dari basis akrual',
          'Basis akrual mencatat saat transaksi terjadi; basis kas mencatat saat uang berpindah',
          'Basis akrual hanya untuk perusahaan besar',
          'Tidak ada perbedaan signifikan antara keduanya'
        ],
        correct: 1,
        explain: 'Basis akrual mencatat pendapatan/beban ketika terjadi, meski uang belum berpindah. Basis kas hanya mencatat saat uang diterima/dibayar. Akrual lebih mencerminkan realitas ekonomi.'
      },
      {
        q: 'Manakah yang termasuk kelompok ASET?',
        opts: ['Hutang bank', 'Modal pemilik', 'Piutang dagang', 'Pendapatan diterima dimuka'],
        correct: 2,
        explain: 'Piutang dagang adalah uang yang akan diterima dari pelanggan, sehingga merupakan ASET. Hutang bank adalah kewajiban, modal pemilik adalah ekuitas, pendapatan diterima dimuka adalah kewajiban.'
      },
      {
        q: 'Beban Gaji Januari dibayar pada bulan Februari. Dengan basis AKRUAL, kapan beban ini dicatat?',
        opts: ['Februari, saat dibayar', 'Januari, saat beban terjadi', 'Tidak perlu dicatat sampai dibayar', 'Dibagi rata antara Januari dan Februari'],
        correct: 1,
        explain: 'Dengan basis akrual, beban dicatat saat terjadi, bukan saat dibayar. Gaji Januari dicatat di Januari sebagai beban dan hutang gaji.'
      },
      {
        q: 'Manakah yang termasuk kelompok KEWAJIBAN?',
        opts: ['Kas', 'Beban gaji', 'Hutang dagang', 'Peralatan'],
        correct: 2,
        explain: 'Hutang dagang adalah kewajiban — uang yang harus dibayar kepada pemasok. Kas dan peralatan adalah aset. Beban gaji adalah akun beban.'
      },
      {
        q: 'Perusahaan memiliki Aset Rp 200 juta dan Kewajiban Rp 75 juta. Berapakah Ekuitas perusahaan?',
        opts: ['Rp 275 juta', 'Rp 125 juta', 'Rp 200 juta', 'Rp 75 juta'],
        correct: 1,
        explain: 'Dari persamaan: Ekuitas = Aset − Kewajiban = 200 juta − 75 juta = Rp 125 juta.'
      },
      {
        q: 'Konsep Periodisasi dalam akuntansi bertujuan untuk...',
        opts: [
          'Membatasi usia perusahaan',
          'Membagi kinerja bisnis ke dalam periode waktu tertentu agar dapat diperbandingkan',
          'Memastikan semua transaksi dicatat setiap hari',
          'Menggunakan periode yang sama dengan pesaing'
        ],
        correct: 1,
        explain: 'Periodisasi membagi operasi bisnis ke dalam periode waktu tertentu (bulan, kuartal, tahun) sehingga kinerja dapat diukur dan diperbandingkan antar periode.'
      }
    ]
  },

  // ---- LEVEL 2: OPERASIONAL ----
  {
    level: 2,
    levelName: 'Level 2 — Dasar Operasional',
    questions: [
      {
        q: 'Saldo normal akun KAS adalah...',
        opts: ['Kredit', 'Debit', 'Bisa keduanya', 'Tidak memiliki saldo normal'],
        correct: 1,
        explain: 'Kas adalah akun ASET, dan semua akun aset memiliki saldo normal DEBIT — artinya bertambah saat didebit dan berkurang saat dikredit.'
      },
      {
        q: 'Perusahaan menerima pembayaran dari pelanggan sebesar Rp 5 juta secara tunai. Jurnal yang benar adalah...',
        opts: [
          'Debit Pendapatan Rp 5 juta / Kredit Kas Rp 5 juta',
          'Debit Kas Rp 5 juta / Kredit Pendapatan Rp 5 juta',
          'Debit Kas Rp 5 juta / Kredit Piutang Rp 5 juta',
          'Debit Pendapatan Rp 5 juta / Kredit Piutang Rp 5 juta'
        ],
        correct: 1,
        explain: 'Saat menerima kas, Kas (aset) BERTAMBAH → didebit. Pendapatan (ekuitas) BERTAMBAH → dikredit. Maka: Debit Kas / Kredit Pendapatan.'
      },
      {
        q: 'Fungsi UTAMA jurnal umum dalam akuntansi adalah...',
        opts: [
          'Meringkas posisi keuangan perusahaan',
          'Mencatat semua transaksi secara kronologis dengan format debit/kredit',
          'Menghitung laba rugi perusahaan',
          'Menyimpan saldo setiap akun'
        ],
        correct: 1,
        explain: 'Jurnal umum berfungsi sebagai catatan kronologis semua transaksi keuangan perusahaan dalam format debit/kredit yang baku.'
      },
      {
        q: 'Akun HUTANG DAGANG memiliki saldo normal...',
        opts: ['Debit', 'Kredit', 'Nol', 'Tergantung transaksi'],
        correct: 1,
        explain: 'Hutang Dagang adalah akun KEWAJIBAN. Semua akun kewajiban memiliki saldo normal KREDIT — bertambah saat dikredit dan berkurang saat didebit.'
      },
      {
        q: '"Posting ke buku besar" berarti...',
        opts: [
          'Membuat laporan keuangan',
          'Memindahkan data dari jurnal ke akun-akun individual di buku besar',
          'Menghitung neraca saldo',
          'Membuat jurnal penyesuaian'
        ],
        correct: 1,
        explain: 'Posting adalah proses memindahkan data dari jurnal ke akun-akun individual yang sesuai di buku besar, sehingga kita bisa melihat saldo tiap akun.'
      },
      {
        q: 'Perusahaan membayar gaji karyawan Rp 3 juta tunai. Jurnal yang benar...',
        opts: [
          'Debit Kas 3 juta / Kredit Beban Gaji 3 juta',
          'Debit Beban Gaji 3 juta / Kredit Kas 3 juta',
          'Debit Hutang Gaji 3 juta / Kredit Kas 3 juta',
          'Debit Kas 3 juta / Kredit Modal 3 juta'
        ],
        correct: 1,
        explain: 'Beban Gaji (beban) BERTAMBAH → didebit. Kas (aset) BERKURANG → dikredit. Maka: Debit Beban Gaji / Kredit Kas.'
      },
      {
        q: 'Dalam setiap entri jurnal, hubungan antara total debit dan total kredit adalah...',
        opts: [
          'Total debit harus lebih besar dari total kredit',
          'Total debit harus selalu sama dengan total kredit',
          'Total kredit harus lebih besar dari total debit',
          'Tidak ada aturan baku'
        ],
        correct: 1,
        explain: 'Ini adalah prinsip dasar double-entry: setiap entri jurnal HARUS memiliki total debit = total kredit. Jika tidak sama, ada kesalahan.'
      },
      {
        q: 'Perusahaan membeli peralatan Rp 10 juta dengan kredit (belum bayar). Jurnalnya...',
        opts: [
          'Debit Kas 10 juta / Kredit Peralatan 10 juta',
          'Debit Peralatan 10 juta / Kredit Hutang 10 juta',
          'Debit Beban 10 juta / Kredit Kas 10 juta',
          'Debit Modal 10 juta / Kredit Peralatan 10 juta'
        ],
        correct: 1,
        explain: 'Peralatan (aset) BERTAMBAH → didebit. Hutang (kewajiban) BERTAMBAH karena belum dibayar → dikredit. Tidak ada kas yang berpindah.'
      },
      {
        q: 'Buku Besar (General Ledger) berisi...',
        opts: [
          'Hanya akun kas dan bank',
          'Saldo semua akun individual yang digunakan perusahaan',
          'Hanya transaksi bulan terakhir',
          'Hanya akun-akun neraca'
        ],
        correct: 1,
        explain: 'Buku Besar berisi semua akun yang digunakan perusahaan (aset, kewajiban, ekuitas, pendapatan, dan beban), masing-masing dengan saldo yang diperbarui setelah setiap posting.'
      },
      {
        q: 'Akun PENDAPATAN JASA memiliki saldo normal...',
        opts: ['Debit', 'Kredit', 'Bisa debit atau kredit', 'Selalu nol di akhir periode'],
        correct: 1,
        explain: 'Pendapatan adalah bagian dari ekuitas. Akun pendapatan memiliki saldo normal KREDIT — bertambah saat dikredit. Pada akhir periode, saldo pendapatan ditutup ke ekuitas.'
      }
    ]
  },

  // ---- LEVEL 3: SIKLUS AKUNTANSI ----
  {
    level: 3,
    levelName: 'Level 3 — Siklus Akuntansi',
    questions: [
      {
        q: 'Tujuan utama Neraca Saldo (Trial Balance) adalah...',
        opts: [
          'Menyusun laporan keuangan',
          'Memverifikasi bahwa total debit = total kredit setelah semua posting',
          'Menghitung pajak perusahaan',
          'Mencatat transaksi akhir periode'
        ],
        correct: 1,
        explain: 'Neraca saldo disusun untuk memverifikasi keseimbangan matematis buku besar — bahwa total semua saldo debit sama dengan total semua saldo kredit.'
      },
      {
        q: 'Jurnal penyesuaian PERLU dibuat untuk...',
        opts: [
          'Semua transaksi rutin harian',
          'Menyesuaikan akun agar mencerminkan kondisi sesungguhnya di akhir periode',
          'Menutup akun di akhir tahun buku',
          'Membetulkan kesalahan jurnal yang sudah diposting'
        ],
        correct: 1,
        explain: 'Jurnal penyesuaian dibuat di akhir periode untuk menyesuaikan saldo akun agar sesuai kondisi aktual. Contoh: mengakui beban yang sudah terjadi tapi belum dicatat.'
      },
      {
        q: 'Gaji bulan Desember Rp 5 juta belum dibayar per 31 Desember. Jurnal penyesuaiannya adalah...',
        opts: [
          'Debit Kas 5 juta / Kredit Beban Gaji 5 juta',
          'Debit Beban Gaji 5 juta / Kredit Hutang Gaji 5 juta',
          'Debit Hutang Gaji 5 juta / Kredit Kas 5 juta',
          'Tidak perlu jurnal sampai gaji dibayar'
        ],
        correct: 1,
        explain: 'Beban Gaji sudah terjadi (Desember) meski belum dibayar → debit Beban Gaji. Kewajiban membayar timbul → kredit Hutang Gaji. Ini adalah contoh accrued expense.'
      },
      {
        q: 'Perusahaan membayar sewa gedung 1 tahun Rp 12 juta di muka pada 1 Januari. Per 31 Maret, jurnal penyesuaian untuk sewa yang sudah terpakai adalah...',
        opts: [
          'Debit Beban Sewa 3 juta / Kredit Kas 3 juta',
          'Debit Beban Sewa 3 juta / Kredit Sewa Dibayar Dimuka 3 juta',
          'Debit Sewa Dibayar Dimuka 12 juta / Kredit Kas 12 juta',
          'Debit Beban Sewa 12 juta / Kredit Sewa Dimuka 12 juta'
        ],
        correct: 1,
        explain: '3 bulan dari 12 bulan = 3/12 × Rp 12 juta = Rp 3 juta. Sewa Dibayar Dimuka (aset) berkurang → kredit. Beban Sewa bertambah → debit.'
      },
      {
        q: 'Urutan BENAR dalam siklus akuntansi adalah...',
        opts: [
          'Laporan Keuangan → Jurnal → Buku Besar → Neraca Saldo',
          'Bukti Transaksi → Jurnal → Buku Besar → Neraca Saldo → Laporan Keuangan',
          'Neraca Saldo → Jurnal → Buku Besar → Laporan Keuangan',
          'Jurnal → Neraca Saldo → Buku Besar → Laporan Keuangan'
        ],
        correct: 1,
        explain: 'Siklus akuntansi yang benar: Bukti Transaksi → Jurnal → Buku Besar → Neraca Saldo → Jurnal Penyesuaian → NS Setelah Penyesuaian → Laporan Keuangan.'
      },
      {
        q: 'Neraca Saldo menunjukkan total Debit Rp 150 juta dan total Kredit Rp 145 juta. Ini berarti...',
        opts: [
          'Perusahaan merugi Rp 5 juta',
          'Ada kesalahan dalam pencatatan yang harus dicari',
          'Neraca saldo sudah benar, selisih normal',
          'Perlu ditambahkan akun baru untuk menyeimbangkan'
        ],
        correct: 1,
        explain: 'Total debit HARUS sama dengan total kredit. Jika tidak seimbang, ada kesalahan posting atau pencatatan yang harus ditelusuri dan diperbaiki.'
      },
      {
        q: 'Akumulasi Penyusutan (Accumulated Depreciation) dicatat sebagai...',
        opts: ['Aset', 'Pengurang Aset (Contra Asset)', 'Kewajiban', 'Beban'],
        correct: 1,
        explain: 'Akumulasi penyusutan adalah akun kontra aset (contra asset) yang disajikan sebagai pengurang dari aset tetap bruto untuk mendapatkan nilai buku neto.'
      },
      {
        q: 'Peralatan seharga Rp 20 juta, umur 5 tahun, nilai sisa Rp 0. Beban penyusutan tahunan dengan metode garis lurus adalah...',
        opts: ['Rp 2 juta', 'Rp 4 juta', 'Rp 5 juta', 'Rp 10 juta'],
        correct: 1,
        explain: 'Metode garis lurus: (Harga Perolehan − Nilai Sisa) / Umur = (20 juta − 0) / 5 = Rp 4 juta per tahun.'
      },
      {
        q: 'Jurnal penyesuaian untuk penyusutan adalah...',
        opts: [
          'Debit Aset Tetap / Kredit Kas',
          'Debit Beban Penyusutan / Kredit Akumulasi Penyusutan',
          'Debit Kas / Kredit Beban Penyusutan',
          'Debit Akumulasi Penyusutan / Kredit Aset Tetap'
        ],
        correct: 1,
        explain: 'Beban Penyusutan (beban) bertambah → didebit. Akumulasi Penyusutan (contra aset) bertambah → dikredit. Aset tetap sendiri TIDAK langsung dikurangi.'
      },
      {
        q: 'Neraca Saldo Setelah Penyesuaian digunakan untuk...',
        opts: [
          'Memverifikasi kesalahan dalam jurnal',
          'Sebagai dasar langsung dalam penyusunan laporan keuangan',
          'Menggantikan buku besar',
          'Menghitung pajak tahunan'
        ],
        correct: 1,
        explain: 'NS Setelah Penyesuaian memuat saldo semua akun yang sudah disesuaikan, dan inilah data yang langsung digunakan untuk menyusun laporan keuangan.'
      }
    ]
  },

  // ---- LEVEL 4: LAPORAN KEUANGAN ----
  {
    level: 4,
    levelName: 'Level 4 — Laporan Keuangan',
    questions: [
      {
        q: 'Rumus LABA BERSIH yang benar adalah...',
        opts: [
          'Laba Bersih = Aset − Kewajiban',
          'Laba Bersih = Total Pendapatan − Total Beban',
          'Laba Bersih = Modal + Prive',
          'Laba Bersih = Kas Masuk − Kas Keluar'
        ],
        correct: 1,
        explain: 'Laba Bersih = Total Pendapatan − Total Beban. Jika hasilnya positif = laba; negatif = rugi.'
      },
      {
        q: 'Laporan yang menunjukkan POSISI KEUANGAN perusahaan pada satu titik waktu adalah...',
        opts: ['Laporan Laba Rugi', 'Laporan Arus Kas', 'Neraca (Balance Sheet)', 'Laporan Perubahan Modal'],
        correct: 2,
        explain: 'Neraca (Balance Sheet) menunjukkan posisi keuangan pada tanggal tertentu: apa yang dimiliki (aset), apa yang dihutang (kewajiban), dan hak pemilik (ekuitas).'
      },
      {
        q: 'Rumus Laporan Perubahan Modal adalah...',
        opts: [
          'Modal Akhir = Modal Awal + Pendapatan − Beban',
          'Modal Akhir = Modal Awal + Laba Bersih − Prive',
          'Modal Akhir = Aset − Kewajiban + Laba',
          'Modal Akhir = Modal Awal × (1 + pertumbuhan)'
        ],
        correct: 1,
        explain: 'Modal Akhir = Modal Awal + Laba Bersih − Prive (penarikan pemilik). Laba menambah modal, prive mengurangi modal.'
      },
      {
        q: 'Laporan Arus Kas dibagi menjadi 3 aktivitas: Operasi, Investasi, dan...',
        opts: ['Tabungan', 'Pendanaan (Financing)', 'Pemasaran', 'Akuntansi'],
        correct: 1,
        explain: '3 aktivitas dalam Laporan Arus Kas: (1) Operasi — kegiatan bisnis utama, (2) Investasi — beli/jual aset jangka panjang, (3) Pendanaan — hutang bank, penerbitan saham, dividen.'
      },
      {
        q: 'Perusahaan A: Pendapatan Rp 80 juta, Total Beban Rp 55 juta. Laba bersihnya...',
        opts: ['Rp 135 juta', 'Rp 55 juta', 'Rp 25 juta', 'Rp 80 juta'],
        correct: 2,
        explain: 'Laba Bersih = Pendapatan − Beban = 80 juta − 55 juta = Rp 25 juta.'
      },
      {
        q: 'Manakah yang TIDAK termasuk dalam Neraca?',
        opts: ['Kas', 'Hutang Bank', 'Beban Gaji', 'Modal'],
        correct: 2,
        explain: 'Beban Gaji ada di Laporan Laba Rugi, bukan di Neraca. Neraca hanya berisi akun aset, kewajiban, dan ekuitas yang bersifat permanen.'
      },
      {
        q: 'Urutan yang benar dalam menyusun laporan keuangan adalah...',
        opts: [
          'Neraca → Laba Rugi → Perubahan Modal → Arus Kas',
          'Laba Rugi → Perubahan Modal → Neraca → Arus Kas',
          'Perubahan Modal → Neraca → Laba Rugi → Arus Kas',
          'Arus Kas → Neraca → Laba Rugi → Perubahan Modal'
        ],
        correct: 1,
        explain: 'Laporan keuangan disusun berurutan karena saling berhubungan: Laba Rugi menghasilkan laba yang digunakan di Laporan Perubahan Modal, lalu modal akhir masuk ke Neraca.'
      },
      {
        q: 'Arus kas dari AKTIVITAS OPERASI mencakup...',
        opts: [
          'Pembelian mesin baru',
          'Pembayaran dividen kepada pemegang saham',
          'Penerimaan kas dari penjualan produk dan pembayaran gaji',
          'Penerimaan pinjaman dari bank'
        ],
        correct: 2,
        explain: 'Aktivitas operasi mencakup semua arus kas dari kegiatan bisnis utama: penjualan, pembayaran kepada pemasok dan karyawan, dll. Beli mesin = investasi. Dividen/pinjaman = pendanaan.'
      },
      {
        q: 'Jika Total Aset = Rp 300 juta dan Total Kewajiban = Rp 120 juta, maka di Neraca, Total Ekuitas adalah...',
        opts: ['Rp 420 juta', 'Rp 120 juta', 'Rp 180 juta', 'Rp 300 juta'],
        correct: 2,
        explain: 'Dari persamaan: Ekuitas = Aset − Kewajiban = 300 juta − 120 juta = Rp 180 juta. Neraca HARUS seimbang.'
      },
      {
        q: 'Laporan mana yang menunjukkan apakah perusahaan MENGUNTUNGKAN selama satu periode?',
        opts: ['Neraca', 'Laporan Arus Kas', 'Laporan Perubahan Modal', 'Laporan Laba Rugi'],
        correct: 3,
        explain: 'Laporan Laba Rugi (Income Statement) menunjukkan pendapatan dan beban selama suatu periode, menghasilkan laba atau rugi bersih.'
      }
    ]
  },

  // ---- LEVEL 5: ANALISIS ----
  {
    level: 5,
    levelName: 'Level 5 — Analisis Keuangan',
    questions: [
      {
        q: 'Current Ratio mengukur...',
        opts: [
          'Kemampuan menghasilkan laba dari aset',
          'Kemampuan membayar hutang jangka pendek dengan aset lancar',
          'Perbandingan hutang terhadap modal',
          'Efisiensi penggunaan modal kerja'
        ],
        correct: 1,
        explain: 'Current Ratio = Aset Lancar / Kewajiban Lancar. Mengukur kemampuan perusahaan membayar hutang jangka pendek. Nilai ideal > 2x.'
      },
      {
        q: 'Perusahaan memiliki Aset Lancar Rp 200 juta dan Kewajiban Lancar Rp 80 juta. Current Ratio-nya adalah...',
        opts: ['0.4x', '1.25x', '2.5x', '4x'],
        correct: 2,
        explain: 'Current Ratio = 200 / 80 = 2.5x. Ini berarti untuk setiap Rp 1 hutang lancar, perusahaan memiliki Rp 2.50 aset lancar untuk membayarnya.'
      },
      {
        q: 'Net Profit Margin sebesar 15% berarti...',
        opts: [
          'Aset menghasilkan laba 15%',
          'Dari setiap Rp 100 pendapatan, Rp 15 menjadi laba bersih',
          'Hutang perusahaan adalah 15% dari modal',
          'Perusahaan tumbuh 15% per tahun'
        ],
        correct: 1,
        explain: 'Net Profit Margin = Laba Bersih / Pendapatan × 100%. Nilai 15% berarti setiap Rp 100 pendapatan menghasilkan Rp 15 laba bersih.'
      },
      {
        q: 'Debt to Equity Ratio (DER) yang TINGGI mengindikasikan...',
        opts: [
          'Perusahaan sangat menguntungkan',
          'Perusahaan sangat bergantung pada hutang — risiko keuangan lebih tinggi',
          'Perusahaan memiliki banyak kas',
          'Perusahaan tidak memerlukan modal eksternal'
        ],
        correct: 1,
        explain: 'DER tinggi berarti proporsi hutang jauh lebih besar dari modal sendiri. Ini meningkatkan risiko keuangan karena beban bunga yang tinggi.'
      },
      {
        q: 'Return on Assets (ROA) digunakan untuk mengukur...',
        opts: [
          'Kemampuan bayar hutang',
          'Efisiensi aset dalam menghasilkan laba',
          'Pertumbuhan penjualan',
          'Nilai pasar perusahaan'
        ],
        correct: 1,
        explain: 'ROA = Laba Bersih / Total Aset × 100%. Mengukur seberapa efisien manajemen menggunakan aset untuk menghasilkan laba.'
      },
      {
        q: 'Manakah yang PALING BERBAHAYA bagi kelangsungan bisnis jangka pendek?',
        opts: [
          'DER yang tinggi',
          'Net Profit Margin yang rendah',
          'Current Ratio di bawah 1x',
          'ROA yang rendah'
        ],
        correct: 2,
        explain: 'Current Ratio di bawah 1x berarti aset lancar tidak cukup untuk membayar hutang lancar. Ini menandakan krisis likuiditas jangka pendek yang bisa menyebabkan gagal bayar.'
      },
      {
        q: 'Rekonsiliasi bank bertujuan untuk...',
        opts: [
          'Menghitung bunga bank',
          'Mencocokkan saldo kas di buku perusahaan dengan saldo rekening koran bank',
          'Mengajukan pinjaman ke bank',
          'Membayar tagihan bank'
        ],
        correct: 1,
        explain: 'Rekonsiliasi bank mencocokkan saldo kas di buku besar perusahaan dengan saldo yang tercatat di rekening koran bank, untuk menemukan selisih dan memastikan keakuratan.'
      },
      {
        q: 'Kesalahan PALING umum pemula akuntansi adalah...',
        opts: [
          'Mencatat terlalu sering',
          'Mencampur keuangan pribadi dan bisnis',
          'Menggunakan software akuntansi',
          'Membuat laporan keuangan'
        ],
        correct: 1,
        explain: 'Mencampur keuangan pribadi dan bisnis adalah kesalahan paling umum. Ini melanggar konsep entitas bisnis dan membuat laporan keuangan tidak akurat.'
      },
      {
        q: 'Analisis VERTIKAL laporan keuangan berarti...',
        opts: [
          'Membandingkan data antar beberapa tahun',
          'Membandingkan setiap item sebagai persentase dari total (misalnya: total aset atau total pendapatan)',
          'Menganalisis data dari atas ke bawah',
          'Membandingkan dengan perusahaan kompetitor'
        ],
        correct: 1,
        explain: 'Analisis vertikal menyatakan setiap akun sebagai persentase dari angka dasar (misal: setiap komponen aset sebagai % total aset), memudahkan perbandingan antar perusahaan.'
      },
      {
        q: 'Laba Bersih Rp 30 juta, Total Aset Rp 200 juta. ROA perusahaan ini adalah...',
        opts: ['6.67%', '15%', '30%', '0.67%'],
        correct: 1,
        explain: 'ROA = Laba Bersih / Total Aset × 100% = 30 / 200 × 100% = 15%.'
      }
    ]
  },

  // ---- LEVEL 6: EXPERT ----
  {
    level: 6,
    levelName: 'Level 6 — Expert',
    questions: [
      {
        q: 'IFRS 15 mengatur tentang...',
        opts: [
          'Sewa dan lease', 'Penyusutan aset tetap',
          'Pengakuan pendapatan dari kontrak dengan pelanggan',
          'Instrumen keuangan derivatif'
        ],
        correct: 2,
        explain: 'IFRS 15 (Revenue from Contracts with Customers) mengatur kapan dan bagaimana pendapatan diakui, berdasarkan 5 tahap: identifikasi kontrak, identifikasi kewajiban kinerja, tentukan harga transaksi, alokasikan harga, dan akui pendapatan.'
      },
      {
        q: 'Perbedaan UTAMA IFRS dan US GAAP dalam hal pendekatan standar...',
        opts: [
          'IFRS berbasis aturan (rules-based), GAAP berbasis prinsip (principles-based)',
          'IFRS berbasis prinsip (principles-based), GAAP berbasis aturan (rules-based)',
          'Keduanya menggunakan pendekatan yang sama',
          'IFRS lebih detail dari GAAP'
        ],
        correct: 1,
        explain: 'IFRS bersifat principles-based (memberikan prinsip umum, butuh judgment), sedangkan US GAAP bersifat rules-based (aturan lebih spesifik dan detail).'
      },
      {
        q: 'Deferred Revenue (Pendapatan Diterima Dimuka) dicatat sebagai...',
        opts: ['Aset', 'Pendapatan langsung', 'Kewajiban', 'Ekuitas'],
        correct: 2,
        explain: 'Deferred Revenue adalah KEWAJIBAN karena perusahaan sudah menerima uang tetapi belum menyerahkan produk/jasa. Akan diakui sebagai pendapatan saat kewajiban kinerja terpenuhi.'
      },
      {
        q: 'Metode penyusutan SALDO MENURUN (Double Declining Balance) menghasilkan...',
        opts: [
          'Beban penyusutan yang sama setiap tahun',
          'Beban penyusutan yang lebih besar di tahun-tahun awal',
          'Beban penyusutan yang lebih besar di tahun-tahun akhir',
          'Beban penyusutan berdasarkan unit yang diproduksi'
        ],
        correct: 1,
        explain: 'Metode saldo menurun menghasilkan beban penyusutan lebih besar di awal dan semakin kecil seiring waktu, karena persentase tetap diterapkan pada nilai buku yang terus berkurang.'
      },
      {
        q: 'Manakah yang DIIZINKAN di US GAAP tetapi TIDAK diizinkan di IFRS?',
        opts: ['FIFO', 'Average Cost', 'LIFO', 'Specific Identification'],
        correct: 2,
        explain: 'Metode LIFO (Last In First Out) untuk penilaian persediaan diizinkan oleh US GAAP tetapi DILARANG oleh IFRS, karena IFRS menilai LIFO tidak mencerminkan arus fisik barang yang sebenarnya.'
      },
      {
        q: 'IFRS 16 tentang Sewa (Leases) menentukan bahwa...',
        opts: [
          'Semua sewa dicatat sebagai beban operasional',
          'Hampir semua sewa harus dikapitalisasi di neraca sebagai aset hak-guna dan liabilitas sewa',
          'Hanya sewa keuangan yang muncul di neraca',
          'Sewa tidak berpengaruh pada laporan keuangan'
        ],
        correct: 1,
        explain: 'IFRS 16 mewajibkan lessee untuk mengakui hampir semua sewa di neraca sebagai Right-of-Use Asset (aset hak-guna) dan lease liability, kecuali sewa jangka pendek dan sewa aset bernilai rendah.'
      },
      {
        q: 'Dalam akuntansi akrual lanjutan, "Accrued Revenue" (Pendapatan yang Masih Harus Diterima) dicatat dengan...',
        opts: [
          'Debit Pendapatan / Kredit Piutang',
          'Debit Piutang / Kredit Pendapatan',
          'Debit Kas / Kredit Pendapatan',
          'Debit Pendapatan / Kredit Kas'
        ],
        correct: 1,
        explain: 'Accrued Revenue: pendapatan sudah earned tapi uang belum diterima. Piutang (aset) bertambah → debit. Pendapatan bertambah → kredit.'
      },
      {
        q: 'Standar akuntansi Indonesia (PSAK) mengacu pada...',
        opts: ['US GAAP sepenuhnya', 'IFRS melalui proses konvergensi dan adopsi', 'Standar Jepang (J-GAAP)', 'Tidak mengacu pada standar internasional manapun'],
        correct: 1,
        explain: 'Indonesia telah mengadopsi IFRS melalui PSAK (Pernyataan Standar Akuntansi Keuangan) yang dikeluarkan oleh IAI (Ikatan Akuntan Indonesia), dengan beberapa penyesuaian lokal.'
      },
      {
        q: 'Goodwill dalam akuntansi muncul ketika...',
        opts: [
          'Perusahaan memiliki reputasi yang baik',
          'Perusahaan diakuisisi dengan harga lebih tinggi dari nilai wajar aset neto',
          'Perusahaan memiliki merek dagang yang kuat',
          'Laba perusahaan terus meningkat'
        ],
        correct: 1,
        explain: 'Goodwill = Harga Akuisisi − Nilai Wajar Aset Neto. Muncul ketika perusahaan dibeli melebihi nilai wajar aset bersihnya, mencerminkan nilai tak berwujud seperti reputasi, pelanggan setia, dll.'
      },
      {
        q: 'Impairment aset (penurunan nilai) harus diakui ketika...',
        opts: [
          'Nilai pasar aset turun setiap tahun',
          'Nilai tercatat aset melebihi nilai yang dapat dipulihkan (recoverable amount)',
          'Aset sudah berumur lebih dari 5 tahun',
          'Perusahaan ingin mengurangi pajak'
        ],
        correct: 1,
        explain: 'Sesuai IAS 36, impairment diakui ketika carrying amount (nilai tercatat) aset melebihi recoverable amount-nya. Selisihnya diakui sebagai kerugian penurunan nilai.'
      }
    ]
  }
];

// ===== NAVIGATION =====
function navigateTo(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  // Show target
  const target = document.getElementById(`page-${page}`);
  if (target) target.classList.add('active');

  // Update nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (navItem) navItem.classList.add('active');

  // Update topnav title
  const titleEl = document.getElementById('topnavTitle');
  if (titleEl) titleEl.textContent = pageTitles[page] || page;

  state.currentPage = page;

  // Scroll to top
  document.querySelector('.page-container')?.scrollTo(0, 0);

  // Close sidebar on mobile
  closeSidebar();

  // Update progress page if needed
  if (page === 'progress') renderProgressPage();

  // Initialize arrays if not exists
  if (!state.readLevels) state.readLevels = [];
  if (!state.completedModules) state.completedModules = [];

  // Award XP for first time reading a level
  if (page.startsWith('level')) {
    const levelNum = parseInt(page.replace('level', ''));
    if (!state.readLevels.includes(levelNum)) {
      state.readLevels.push(levelNum);
      state.xp += 50;
      updateXpDisplay();
    }
  }
}

// ===== SIDEBAR TOGGLE =====
document.getElementById('menuBtn')?.addEventListener('click', openSidebar);
document.getElementById('sidebarClose')?.addEventListener('click', closeSidebar);
document.getElementById('overlay')?.addEventListener('click', closeSidebar);

function openSidebar() {
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('overlay')?.classList.add('show');
}
function closeSidebar() {
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('show');
}

// ===== QUIZ ENGINE =====
let currentQuizData = null;
let currentQIndex = 0;
let userAnswers = [];

function startQuiz(levelIndex) {
  currentQuizData = quizData[levelIndex];
  currentQIndex = 0;
  userAnswers = [];

  // Shuffle questions
  currentQuizData.questions = shuffleArray([...currentQuizData.questions]);

  // Show quiz active section
  document.getElementById('quizSelection').classList.add('hidden');
  document.getElementById('quizActive').classList.remove('hidden');
  document.getElementById('quizResult').classList.add('hidden');

  document.getElementById('quizLevelTag').textContent = currentQuizData.levelName;

  renderQuestion();
}

// Shuffle array function
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function renderQuestion() {
  const q = currentQuizData.questions[currentQIndex];
  const total = currentQuizData.questions.length;

  document.getElementById('qnNumber').textContent = String(currentQIndex + 1).padStart(2, '0');
  document.getElementById('qnText').textContent = q.q;
  document.getElementById('quizProgressText').textContent = `Soal ${currentQIndex + 1} dari ${total}`;
  document.getElementById('quizProgressFill').style.width = `${((currentQIndex + 1) / total) * 100}%`;

  // Clear feedback and next btn
  const feedbackEl = document.getElementById('quizFeedback');
  feedbackEl.textContent = '';
  feedbackEl.className = 'quiz-feedback';
  document.getElementById('quizNextBtn').classList.add('hidden');

  // Render options
  const optContainer = document.getElementById('quizOptions');
  optContainer.innerHTML = '';

  const letters = ['A', 'B', 'C', 'D'];
  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.innerHTML = `<span class="opt-letter">${letters[i]}</span><span>${opt}</span>`;
    btn.addEventListener('click', () => selectAnswer(i));
    optContainer.appendChild(btn);
  });
}

function selectAnswer(selectedIndex) {
  const q = currentQuizData.questions[currentQIndex];
  userAnswers.push(selectedIndex);

  // Disable all options
  const options = document.querySelectorAll('.quiz-option');
  options.forEach(opt => opt.disabled = true);

  // Mark correct/wrong
  options.forEach((opt, i) => {
    if (i === q.correct) opt.classList.add('correct');
    else if (i === selectedIndex && selectedIndex !== q.correct) opt.classList.add('wrong');
  });

  // Show feedback
  const feedbackEl = document.getElementById('quizFeedback');
  const isCorrect = selectedIndex === q.correct;
  feedbackEl.className = `quiz-feedback show ${isCorrect ? 'correct' : 'wrong'}`;
  feedbackEl.innerHTML = `<strong>${isCorrect ? '✅ Benar!' : '❌ Kurang tepat.'}</strong><br/>${q.explain}`;

  // Show next button
  const nextBtn = document.getElementById('quizNextBtn');
  nextBtn.classList.remove('hidden');

  const isLast = currentQIndex === currentQuizData.questions.length - 1;
  nextBtn.textContent = isLast ? 'Lihat Hasil →' : 'Soal Berikutnya →';
}

function nextQuestion() {
  currentQIndex++;
  if (currentQIndex >= currentQuizData.questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  // Calculate score
  const total = currentQuizData.questions.length;
  let correct = 0;
  userAnswers.forEach((ans, i) => {
    if (ans === currentQuizData.questions[i].correct) correct++;
  });

  const pct = Math.round((correct / total) * 100);
  const passed = pct >= 70;
  const levelIndex = currentQuizData.level;

  // Save to state
  state.quizScores[levelIndex] = pct;
  if (passed && !state.completedLevels.includes(levelIndex)) {
    state.completedLevels.push(levelIndex);
    state.xp += correct * 10;
  }

  // Add read XP if first time visiting level
  if (!state.readLevels.includes(levelIndex)) {
    state.readLevels.push(levelIndex);
    state.xp += 50;
  }

  saveProgress();

  // Update score display in quiz selection
  updateScoreDisplays();
  updateGlobalProgress();

  // Show result section
  document.getElementById('quizActive').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');

  document.getElementById('resultIcon').textContent = pct === 100 ? '🏆' : passed ? '🎉' : '📚';
  document.getElementById('resultScore').textContent = `${correct}/${total}`;
  document.getElementById('resultPct').textContent = `${pct}%`;

  const msgEl = document.getElementById('resultMsg');
  if (pct === 100) { msgEl.style.color = '#ffd700'; msgEl.textContent = 'Sempurna! Luar biasa!'; }
  else if (pct >= 80) { msgEl.style.color = '#81c784'; msgEl.textContent = 'Sangat bagus! Terus semangat!'; }
  else if (pct >= 70) { msgEl.style.color = '#81c784'; msgEl.textContent = 'Lulus! Kerja bagus.'; }
  else { msgEl.style.color = '#ef9a9a'; msgEl.textContent = 'Belum lulus. Pelajari ulang materinya ya!'; }

  // Detailed result
  const detail = document.getElementById('resultDetail');
  detail.innerHTML = `
    <div class="rd-item"><span>Nilai</span><span class="${passed ? 'rd-correct' : 'rd-wrong'}">${pct}% ${passed ? '(LULUS)' : '(BELUM LULUS)'}</span></div>
    <div class="rd-item"><span>Jawaban Benar</span><span class="rd-correct">${correct} soal</span></div>
    <div class="rd-item"><span>Jawaban Salah</span><span class="rd-wrong">${total - correct} soal</span></div>
    <div class="rd-item"><span>Batas Lulus</span><span>70%</span></div>
    <div class="rd-item"><span>XP Diperoleh</span><span style="color:var(--gold-light)">+${passed ? correct * 10 : 0} XP</span></div>
  `;

  updateXpDisplay();
}

function retakeQuiz() {
  startQuiz(currentQuizData.level);
}

function backToQuizMenu() {
  document.getElementById('quizSelection').classList.remove('hidden');
  document.getElementById('quizActive').classList.add('hidden');
  document.getElementById('quizResult').classList.add('hidden');
  currentQuizData = null;
}

function exitQuiz() {
  if (confirm('Keluar dari quiz? Progres soal ini tidak akan disimpan.')) {
    backToQuizMenu();
  }
}

// ===== UPDATE SCORE DISPLAYS =====
function updateScoreDisplays() {
  for (let i = 0; i <= 9; i++) {
    const el = document.getElementById(`score-l${i}`);
    if (!el) continue;
    if (state.quizScores[i] !== undefined) {
      const pct = state.quizScores[i];
      const passed = pct >= 70;
      el.textContent = `Nilai: ${pct}% ${passed ? '✓ Lulus' : '✗ Ulangi'}`;
      el.className = `ql-score ${passed ? 'passed' : 'failed'}`;
    }
  }
}

// ===== XP DISPLAY =====
function updateXpDisplay() {
  const el = document.getElementById('xpDisplay');
  if (el) el.textContent = `${state.xp} XP`;
}

// ===== GLOBAL PROGRESS =====
function updateGlobalProgress() {
  const total = 10;
  const done = state.completedLevels.length;
  const pct = Math.round((done / total) * 100);
  const barEl = document.getElementById('globalProgressBar');
  const pctEl = document.getElementById('globalProgressPct');
  if (barEl) barEl.style.width = `${pct}%`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

// ===== PROGRESS PAGE =====
const levelInfo = [
  { name: 'Pra-Akuntansi', color: 'var(--l0)' },
  { name: 'Konsep Dasar', color: 'var(--l1)' },
  { name: 'Dasar Operasional', color: 'var(--l2)' },
  { name: 'Siklus Akuntansi', color: 'var(--l3)' },
  { name: 'Laporan Keuangan', color: 'var(--l4)' },
  { name: 'Analisis & Penguatan', color: 'var(--l5)' },
  { name: 'Expert Level', color: 'var(--l6)' },
  { name: 'Pengantar Akuntansi Publik', color: 'var(--l7)' },
  { name: 'Pengelolaan Keuangan Publik', color: 'var(--l8)' },
  { name: 'Audit & Etika Publik', color: 'var(--l9)' },
];

function renderProgressPage() {
  // Overview
  document.getElementById('poXp').textContent = state.xp;
  document.getElementById('poCompleted').textContent = `${state.completedLevels.length}/10`;

  const scores = Object.values(state.quizScores);
  const best = scores.length > 0 ? Math.max(...scores) + '%' : '—';
  document.getElementById('poBestScore').textContent = best;

  // Level items
  const container = document.getElementById('progressLevels');
  container.innerHTML = '';

  levelInfo.forEach((info, i) => {
    const score = state.quizScores[i];
    const done = state.completedLevels.includes(i);
    const notDone = score === undefined;

    const statusText = notDone ? 'Belum dikerjakan' : (done ? `✓ Lulus — ${score}%` : `✗ ${score}% — Ulangi`);
    const statusColor = notDone ? 'var(--text3)' : (done ? '#81c784' : '#ef9a9a');
    const barW = notDone ? 0 : score;

    container.innerHTML += `
      <div class="pl-item">
        <div class="pl-header">
          <div class="nav-badge" style="background:${info.color}">${i}</div>
          <div class="pl-title">Level ${i} — ${info.name}</div>
          <div class="pl-status" style="color:${statusColor}">${statusText}</div>
        </div>
        <div class="pl-bar-bg">
          <div class="pl-bar-fill" style="width:${barW}%;background:${info.color}"></div>
        </div>
      </div>
    `;
  });
}

// ===== PROGRESS PERSISTENCE =====
function saveProgress() {
  try {
    localStorage.setItem('akuntansiPro_progress', JSON.stringify(state));
  } catch (e) {
    console.warn('Could not save progress to localStorage:', e);
  }
}

function loadProgress() {
  try {
    const saved = localStorage.getItem('akuntansiPro_progress');
    if (saved) {
      const savedState = JSON.parse(saved);
      Object.assign(state, savedState);
    }
  } catch (e) {
    console.warn('Could not load progress from localStorage:', e);
  }
}

// ===== MODULE COMPLETION =====
function completeModule(moduleIndex) {
  if (!state.completedModules.includes(moduleIndex)) {
    state.completedModules.push(moduleIndex);
    state.xp += 500; // Bonus XP for completing a module
    updateXpDisplay();
    saveProgress();

    // Show completion message
    alert(`🎉 Selamat! Anda telah menyelesaikan Modul ${moduleIndex} dan mendapatkan 500 XP bonus!`);
  } else {
    alert('Modul ini sudah diselesaikan sebelumnya.');
  }
}

// ===== INIT =====
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const page = item.getAttribute('data-page');
    if (page) navigateTo(page);
  });
});

// Initialize
loadProgress();
navigateTo('home');
updateXpDisplay();
updateGlobalProgress();
