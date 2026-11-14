/* =========================================================
   data-kuis.js – BANK SOAL KUIS
   Untuk mengganti soal, cukup edit daftar ini.

   pilihan : 4 pilihan jawaban (urutannya akan diacak otomatis)
   jawaban : nomor urut pilihan yang benar, dimulai dari 0
             (0 = pilihan pertama, 1 = kedua, dst.)
   bahas   : pembahasan singkat yang muncul setelah menjawab

   Jika soal di bank lebih dari JUMLAH_SOAL_KUIS,
   kuis akan mengambil soal secara acak.
   ========================================================= */

const JUMLAH_SOAL_KUIS = 10;

const BANK_KUIS = [
  {
    soal: "Rumus volume balok yang benar adalah…",
    pilihan: ["V = p × l × t", "V = 2 × (pl + pt + lt)", "V = p + l + t", "V = s × s × s"],
    jawaban: 0,
    bahas: "Volume balok = panjang × lebar × tinggi. Rumus 2 × (pl + pt + lt) adalah luas permukaan, sedangkan s × s × s adalah volume kubus."
  },
  {
    soal: "Sebuah balok memiliki panjang 8 cm, lebar 5 cm, dan tinggi 4 cm. Volume balok tersebut adalah…",
    pilihan: ["160 cm³", "17 cm³", "120 cm³", "184 cm³"],
    jawaban: 0,
    bahas: "V = 8 × 5 × 4 = 40 × 4 = 160 cm³."
  },
  {
    soal: "Kotak pensil berbentuk balok berukuran 20 cm × 6 cm × 4 cm. Berapa volume kotak pensil itu?",
    pilihan: ["480 cm³", "30 cm³", "240 cm³", "400 cm³"],
    jawaban: 0,
    bahas: "V = 20 × 6 × 4 = 120 × 4 = 480 cm³."
  },
  {
    soal: "Sebuah akuarium berukuran panjang 50 cm, lebar 30 cm, dan tinggi 40 cm. Jika diisi air sampai penuh, berapa liter air yang dibutuhkan?",
    pilihan: ["60 liter", "6 liter", "600 liter", "120 liter"],
    jawaban: 0,
    bahas: "V = 50 × 30 × 40 = 60.000 cm³. Karena 1 liter = 1.000 cm³, maka 60.000 : 1.000 = 60 liter."
  },
  {
    soal: "Volume sebuah balok 240 cm³. Jika panjangnya 10 cm dan lebarnya 6 cm, berapa tingginya?",
    pilihan: ["4 cm", "6 cm", "24 cm", "2 cm"],
    jawaban: 0,
    bahas: "t = V : (p × l) = 240 : (10 × 6) = 240 : 60 = 4 cm."
  },
  {
    soal: "Sebuah balok memiliki luas alas 45 cm² dan tinggi 8 cm. Volume balok tersebut adalah…",
    pilihan: ["360 cm³", "53 cm³", "90 cm³", "180 cm³"],
    jawaban: 0,
    bahas: "V = luas alas × tinggi = 45 × 8 = 360 cm³."
  },
  {
    soal: "Jika panjang, lebar, dan tinggi sebuah balok masing-masing dibuat menjadi 2 kali semula, volumenya menjadi…",
    pilihan: ["8 kali semula", "2 kali semula", "4 kali semula", "6 kali semula"],
    jawaban: 0,
    bahas: "Ketiga ukuran dikali 2, jadi volumenya dikali 2 × 2 × 2 = 8. Kamu bisa membuktikannya di halaman Simulasi."
  },
  {
    soal: "2,5 m³ sama dengan … liter.",
    pilihan: ["2.500 liter", "250 liter", "25.000 liter", "25 liter"],
    jawaban: 0,
    bahas: "1 m³ = 1.000 dm³ = 1.000 liter. Jadi 2,5 m³ = 2,5 × 1.000 = 2.500 liter."
  },
  {
    soal: "Bak mandi berbentuk balok berukuran panjang 1 m, lebar 80 cm, dan tinggi 50 cm. Volume bak mandi tersebut adalah…",
    pilihan: ["400 liter", "4.000 liter", "40 liter", "4 liter"],
    jawaban: 0,
    bahas: "Samakan satuan dulu: 1 m = 100 cm. V = 100 × 80 × 50 = 400.000 cm³ = 400.000 : 1.000 = 400 liter."
  },
  {
    soal: "Sebuah kardus berukuran 60 cm × 40 cm × 30 cm akan diisi kotak berbentuk kubus dengan rusuk 10 cm. Paling banyak berapa kotak yang muat?",
    pilihan: ["72 kotak", "36 kotak", "48 kotak", "720 kotak"],
    jawaban: 0,
    bahas: "Sepanjang 60 cm muat 6 kotak, sepanjang 40 cm muat 4 kotak, dan setinggi 30 cm muat 3 lapis. Jadi 6 × 4 × 3 = 72 kotak."
  }
];
