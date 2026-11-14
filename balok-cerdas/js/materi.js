/* =========================================================
   materi.js – halaman Mengenal Balok
   1. Balok & kubus kecil (perbandingan)
   2. Balok interaktif: sorot sisi, rusuk, titik sudut
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Balok vs kubus ---------- */
  new Balok3D(document.getElementById("mini-balok"), {
    p: 6, l: 3, t: 3.5, ukuranMaks: 110, bisaDiputar: false
  });
  new Balok3D(document.getElementById("mini-kubus"), {
    p: 4, l: 4, t: 4, ukuranMaks: 80, bisaDiputar: false
  });

  /* ---------- 2. Balok interaktif ---------- */
  const balok = new Balok3D(document.getElementById("balok-unsur"), {
    p: 6, l: 4, t: 3.5,
    ukuranMaks: 220,
    unsur: true,
    transparan: true,
    sudutX: -20,
    sudutY: -32
  });

  const semuaPilih = document.querySelectorAll(".pilih");

  semuaPilih.forEach((btn) => {
    btn.addEventListener("click", () => {
      const sudahAktif = btn.classList.contains("aktif");
      semuaPilih.forEach((b) => b.classList.remove("aktif"));

      // klik tombol yang sama sekali lagi = hapus sorotan
      if (sudahAktif) {
        balok.sorot();
        return;
      }

      btn.classList.add("aktif");
      const ambil = (nama) => (btn.dataset[nama] ? btn.dataset[nama].split(",") : []);
      let rusuk = ambil("rusuk");
      if (rusuk[0] === "semua") rusuk = Balok3D.DAFTAR_RUSUK;

      balok.sorot({ sisi: ambil("sisi"), rusuk, titik: ambil("titik") });
    });
  });

  /* ---------- 3. Tab Sisi / Rusuk / Titik Sudut ---------- */
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        const pilih = t === tab;
        t.setAttribute("aria-selected", pilih);
        document.getElementById(t.getAttribute("aria-controls")).hidden = !pilih;
      });
      semuaPilih.forEach((b) => b.classList.remove("aktif"));
      balok.sorot();
    });
  });
});
