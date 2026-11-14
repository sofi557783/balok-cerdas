/* =========================================================
   main.js – skrip umum untuk semua halaman BALOK CERDAS
   1. Menu HP (hamburger)
   2. Menandai menu halaman yang sedang dibuka
   3. Animasi muncul saat di-scroll
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- 1. Menu HP ---------- */
  const tombolMenu = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");

  if (tombolMenu && menu) {
    tombolMenu.addEventListener("click", () => {
      const buka = menu.classList.toggle("terbuka");
      tombolMenu.setAttribute("aria-expanded", buka);
    });

    // tutup menu setelah salah satu link diklik
    menu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        menu.classList.remove("terbuka");
        tombolMenu.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- 2. Menu aktif ---------- */
  const halaman = document.body.dataset.halaman;
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.dataset.halaman === halaman) {
      link.classList.add("aktif");
      link.setAttribute("aria-current", "page");
    }
  });

  /* ---------- 3. Animasi muncul ---------- */
  const elemenMuncul = document.querySelectorAll(".muncul");
  if ("IntersectionObserver" in window) {
    const pengamat = new IntersectionObserver(
      (entri) => {
        entri.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("terlihat");
            pengamat.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    elemenMuncul.forEach((el) => pengamat.observe(el));
  } else {
    elemenMuncul.forEach((el) => el.classList.add("terlihat"));
  }

  /* ---------- 4. Cek pemahaman cepat ----------
     Struktur HTML:
     <div class="cek-soal" data-benar="pesan jika benar" data-salah="petunjuk jika salah">
       <h3>Pertanyaan</h3>
       <div class="cek-pilihan">
         <button>pilihan</button> <button data-jawaban>pilihan benar</button>
       </div>
       <p class="cek-umpan" aria-live="polite"></p>
     </div>
  */
  document.querySelectorAll(".cek-soal").forEach((soal) => {
    const umpan = soal.querySelector(".cek-umpan");
    const tombol = soal.querySelectorAll(".cek-pilihan button");

    tombol.forEach((btn) =>
      btn.addEventListener("click", () => {
        if (btn.hasAttribute("data-jawaban")) {
          btn.classList.add("benar");
          tombol.forEach((b) => (b.disabled = true));
          umpan.className = "cek-umpan benar";
          umpan.textContent = "✔ Benar! " + (soal.dataset.benar || "");
        } else {
          btn.classList.add("salah");
          btn.disabled = true;
          umpan.className = "cek-umpan salah";
          umpan.textContent = "✘ Belum tepat. " + (soal.dataset.salah || "Coba lagi, ya!");
        }
      })
    );
  });
});
