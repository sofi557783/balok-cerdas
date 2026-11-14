/* =========================================================
   data-soal.js – DATA CONTOH SOAL (dari dokumen Ka Sofi)
   Untuk mengubah / menambah soal, cukup edit daftar ini.

   indikator: "penalaran" | "merumuskan" | "menerapkan" | "menafsirkan"
   tahap    : kisi-kisi jawaban per tahap (masing-masing skor 1)
   ========================================================= */

const INDIKATOR = {
  penalaran: {
    nama: "Penalaran Matematis",
    asli: "Mathematical Reasoning",
    deskripsi: "Siswa mampu mengidentifikasi hubungan matematis, membandingkan alternatif, memberikan alasan, dan menentukan keputusan yang dapat dipertanggungjawabkan."
  },
  merumuskan: {
    nama: "Merumuskan Masalah",
    asli: "Formulating Situations Mathematically",
    deskripsi: "Siswa mampu mengidentifikasi informasi relevan, menentukan besaran, dan menerjemahkan situasi nyata menjadi model matematika."
  },
  menerapkan: {
    nama: "Menggunakan Konsep & Prosedur",
    asli: "Employing Mathematical Concepts, Facts, and Procedures",
    deskripsi: "Siswa mampu memilih serta menggunakan konsep, operasi, prosedur, dan strategi matematika untuk memperoleh solusi."
  },
  menafsirkan: {
    nama: "Menafsirkan & Mengevaluasi",
    asli: "Interpreting, Applying, and Evaluating Mathematical Outcomes",
    deskripsi: "Siswa mampu menafsirkan hasil matematika dalam konteks, menilai kewajaran hasil, dan mengambil keputusan berdasarkan perhitungan."
  }
};

const DATA_SOAL = [
  /* ---------------- TABEL 1 ---------------- */
  {
    indikator: "penalaran",
    judul: "Memilih Kotak Penyimpanan",
    soal: "Toko menyediakan dua kotak berbentuk balok. Kotak A berukuran 30 cm × 20 cm × 15 cm, sedangkan kotak B berukuran 25 cm × 24 cm × 16 cm. Raka menyatakan kotak B pasti lebih besar karena lebih tinggi. Apakah kesimpulan Raka benar? Bandingkan volume kedua kotak dan jelaskan alasan matematis Anda.",
    tahap: [
      "Mengidentifikasi ukuran kedua kotak: A (30, 20, 15) cm dan B (25, 24, 16) cm.",
      "Menentukan bahwa yang dibandingkan adalah volume kedua kotak.",
      "Menggunakan rumus V = p × l × t.",
      "V<sub>A</sub> = 30 × 20 × 15 = 9.000 cm³; V<sub>B</sub> = 25 × 24 × 16 = 9.600 cm³.",
      "Menentukan bahwa volume B lebih besar 600 cm³.",
      "Menjelaskan bahwa kesimpulan Raka benar untuk data tersebut, tetapi tinggi saja tidak cukup untuk membandingkan volume; ketiga ukuran harus diperhitungkan."
    ]
  },
  {
    indikator: "merumuskan",
    judul: "Membuat Akuarium",
    soal: "Sebuah akuarium berbentuk balok akan dibuat dengan panjang 60 cm, lebar 35 cm, dan tinggi 40 cm. Pemilik ingin mengetahui kapasitas maksimum akuarium tersebut. Identifikasi informasi yang diketahui, buat model matematika untuk menentukan volumenya, kemudian selesaikan.",
    tahap: [
      "Mengidentifikasi informasi: panjang 60 cm, lebar 35 cm, dan tinggi 40 cm.",
      "Menentukan pertanyaan, yaitu kapasitas/volume akuarium.",
      "Menetapkan hubungan volume balok: V = p × l × t.",
      "Menyusun model: V = 60 × 35 × 40.",
      "Menghitung V = 84.000 cm³.",
      "Menyatakan bahwa kapasitas geometris akuarium adalah 84.000 cm³ atau 84 liter (1.000 cm³ = 1 liter)."
    ]
  },
  {
    indikator: "menerapkan",
    judul: "Menghitung Volume Kotak Paket",
    soal: "Sebuah kotak paket berbentuk balok memiliki panjang 45 cm, lebar 30 cm, dan tinggi 25 cm. Tentukan volume kotak tersebut. Jika ukuran kotak dinyatakan dalam meter, berapa volumenya dalam m³?",
    tahap: [
      "Menuliskan ukuran: p = 45 cm, l = 30 cm, t = 25 cm.",
      "Menentukan yang ditanyakan: volume dalam cm³ dan m³.",
      "Memilih rumus V = p × l × t.",
      "Menghitung V = 45 × 30 × 25.",
      "Mendapatkan V = 33.750 cm³.",
      "Mengonversi 33.750 cm³ = 0,03375 m³, sehingga volume kotak adalah 0,03375 m³."
    ]
  },
  {
    indikator: "menafsirkan",
    judul: "Kapasitas Kotak Penyimpanan",
    soal: "Sebuah kotak penyimpanan berbentuk balok memiliki ukuran bagian dalam 50 cm × 40 cm × 30 cm. Kotak akan digunakan untuk menyimpan 20 paket yang masing-masing berukuran 20 cm × 10 cm × 10 cm. Berdasarkan perbandingan volume, apakah kapasitas kotak cukup? Jelaskan apakah perbandingan volume saja menjamin semua paket dapat disusun masuk.",
    tahap: [
      "Mengidentifikasi ukuran kotak dan satu paket.",
      "Menentukan kebutuhan ruang untuk 20 paket.",
      "Menghitung volume kotak = 50 × 40 × 30 = 60.000 cm³.",
      "Menghitung volume satu paket = 20 × 10 × 10 = 2.000 cm³, sehingga volume 20 paket = 40.000 cm³.",
      "Membandingkan 40.000 cm³ &lt; 60.000 cm³; secara volume total, kapasitas kotak mencukupi.",
      "Mengevaluasi bahwa perbandingan volume saja tidak menjamin paket dapat disusun masuk; dimensi dan cara penataan juga perlu diperiksa."
    ]
  },
  {
    indikator: "penalaran",
    judul: "Menghitung dan Membandingkan Volume Kolam",
    soal: "Sebuah kolam berbentuk balok memiliki ukuran panjang 4 m, lebar 2,5 m, dan kedalaman 1,5 m. Kolam lain memiliki panjang 3,5 m, lebar 3 m, dan kedalaman 1,4 m. Kolam manakah yang memiliki kapasitas lebih besar? Hitung volume keduanya dan jelaskan alasanmu.",
    tahap: [
      "Mengidentifikasi ukuran kolam A (4 m × 2,5 m × 1,5 m) dan kolam B (3,5 m × 3 m × 1,4 m).",
      "Menentukan besaran yang dibandingkan, yaitu volume kedua kolam.",
      "Memilih rumus volume balok, V = p × l × t.",
      "Menghitung volume A = 4 × 2,5 × 1,5 = 15 m³ dan volume B = 3,5 × 3 × 1,4 = 14,7 m³.",
      "Membandingkan hasil: 15 m³ &gt; 14,7 m³, sehingga kolam A lebih besar 0,3 m³.",
      "Menyimpulkan bahwa kolam A memiliki kapasitas lebih besar sebesar 0,3 m³ atau 300 liter."
    ]
  },

  /* ---------------- TABEL 2 ---------------- */
  {
    indikator: "penalaran",
    judul: "Memilih Wadah Air",
    soal: "Panitia memiliki dua wadah berbentuk balok untuk menampung air. Wadah P berukuran panjang 80 cm, lebar 40 cm, dan tinggi 50 cm. Wadah Q berukuran panjang 100 cm, lebar 35 cm, dan tinggi 45 cm. Panitia berpendapat bahwa wadah P memiliki kapasitas lebih besar karena lebih tinggi. Apakah pendapat tersebut benar? Hitung dan bandingkan volume kedua wadah, kemudian berikan alasan.",
    tahap: [
      "Mengidentifikasi ukuran wadah P (80 cm, 40 cm, 50 cm) dan wadah Q (100 cm, 35 cm, 45 cm).",
      "Menentukan besaran yang dibandingkan, yaitu volume masing-masing wadah.",
      "Memilih rumus volume balok, V = p × l × t.",
      "Menghitung volume P = 80 × 40 × 50 = 160.000 cm³ dan volume Q = 100 × 35 × 45 = 157.500 cm³.",
      "Membandingkan hasil: 160.000 cm³ &gt; 157.500 cm³, sehingga volume P lebih besar 2.500 cm³.",
      "Menyimpulkan bahwa pendapat panitia benar untuk kedua wadah tersebut, tetapi perbandingan kapasitas harus berdasarkan ketiga ukuran, bukan tinggi saja."
    ]
  },
  {
    indikator: "merumuskan",
    judul: "Merancang Kotak Hadiah",
    soal: "Sebuah usaha akan membuat kotak hadiah berbentuk balok dengan panjang 30 cm, lebar 20 cm, dan tinggi 15 cm. Pemilik ingin mengetahui banyaknya karton yang dibutuhkan untuk membuat satu kotak tanpa tutup. Identifikasilah informasi yang diketahui dan ditanyakan, susun model matematika yang sesuai, lalu hitung luas karton yang diperlukan.",
    tahap: [
      "Mengidentifikasi ukuran kotak: panjang 30 cm, lebar 20 cm, dan tinggi 15 cm.",
      "Menentukan besaran yang ditanyakan, yaitu luas permukaan kotak tanpa tutup.",
      "Menentukan bahwa kotak tanpa tutup terdiri atas alas dan empat sisi; modelnya L = (p × l) + 2(p × t) + 2(l × t).",
      "Memasukkan ukuran ke model: L = (30 × 20) + 2(30 × 15) + 2(20 × 15).",
      "Menghitung L = 600 + 900 + 600 = 2.100 cm².",
      "Menyatakan bahwa karton minimal yang diperlukan untuk satu kotak adalah 2.100 cm², belum termasuk tambahan untuk lipatan dan sambungan."
    ]
  },
  {
    indikator: "menerapkan",
    judul: "Menghitung Volume Bak Ikan",
    soal: "Sebuah bak ikan berbentuk balok memiliki panjang 1,2 m, lebar 80 cm, dan tinggi 50 cm. Bak akan diisi air hingga penuh. Hitung volume bak dalam cm³ dan liter. (1 liter = 1.000 cm³.)",
    tahap: [
      "Menuliskan ukuran: p = 1,2 m, l = 80 cm, dan t = 50 cm.",
      "Menentukan yang ditanyakan, yaitu volume bak dalam cm³ dan liter.",
      "Menyamakan satuan ke cm: 1,2 m = 120 cm, sehingga p = 120 cm, l = 80 cm, t = 50 cm.",
      "Menggunakan rumus volume balok, V = p × l × t.",
      "Menghitung V = 120 × 80 × 50 = 480.000 cm³.",
      "Mengonversi 480.000 ÷ 1.000 = 480 liter; jadi kapasitas geometris bak adalah 480 liter."
    ]
  },
  {
    indikator: "menafsirkan",
    judul: "Memeriksa Kapasitas Kardus",
    soal: "Sebuah kardus berbentuk balok memiliki ukuran bagian dalam 60 cm × 40 cm × 30 cm. Kardus tersebut akan diisi 12 kotak kecil yang masing-masing berukuran 20 cm × 10 cm × 10 cm. Berdasarkan perbandingan volume, apakah kardus cukup? Jelaskan perhitungan dan apakah hasil perbandingan volume saja sudah menjamin semua kotak kecil dapat dimasukkan.",
    tahap: [
      "Mengidentifikasi ukuran kardus (60 cm × 40 cm × 30 cm) dan satu kotak kecil (20 cm × 10 cm × 10 cm).",
      "Menentukan kebutuhan ruang untuk 12 kotak kecil dan kapasitas kardus.",
      "Menghitung volume kardus = 60 × 40 × 30 = 72.000 cm³.",
      "Menghitung volume satu kotak kecil = 20 × 10 × 10 = 2.000 cm³, sehingga volume 12 kotak = 12 × 2.000 = 24.000 cm³.",
      "Membandingkan 24.000 cm³ &lt; 72.000 cm³; secara jumlah volume, kardus memiliki kapasitas yang cukup.",
      "Menjelaskan bahwa perbandingan volume saja belum menjamin semua kotak dapat disusun masuk. Dimensi, orientasi, dan cara penataan perlu diperiksa. Untuk ukuran ini, susunan 3 kotak sepanjang 60 cm, 4 kotak sepanjang 40 cm, dan 1 lapis setinggi 10 cm dapat memuat 12 kotak."
    ]
  },
  {
    indikator: "penalaran",
    judul: "Menentukan Kapasitas Bak Penampung",
    soal: "Sebuah bak penampung air berbentuk balok memiliki panjang 150 cm, lebar 80 cm, dan tinggi 100 cm. Bak tersebut akan diisi menggunakan ember yang dapat menampung 20 liter air. Berapa liter kapasitas bak dan berapa kali pengisian ember diperlukan agar bak penuh? Jelaskan langkah perhitunganmu.",
    tahap: [
      "Mengidentifikasi ukuran bak: panjang 150 cm, lebar 80 cm, dan tinggi 100 cm; kapasitas ember 20 liter.",
      "Menentukan dua hal yang ditanyakan, yaitu volume bak dalam liter dan banyak pengisian ember.",
      "Memilih rumus volume balok, V = p × l × t, serta konversi 1.000 cm³ = 1 liter.",
      "Menyusun perhitungan: V = 150 × 80 × 100 cm³.",
      "Menghitung V = 1.200.000 cm³ = 1.200 liter; banyak pengisian = 1.200 ÷ 20.",
      "Menyimpulkan bahwa kapasitas bak adalah 1.200 liter dan diperlukan 60 kali pengisian ember."
    ]
  }
];
