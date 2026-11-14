/* =========================================================
   simulasi.js – halaman Simulasi Ukuran Balok
   1. Slider p, l, t → balok 3D & volume berubah langsung
   2. Eksperimen "dikali 2"
   3. Tantangan: temukan 3 balok berbeda dengan volume target
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const MAKS = 10;
  const slider = {
    p: document.getElementById("sl-p"),
    l: document.getElementById("sl-l"),
    t: document.getElementById("sl-t")
  };
  const NAMA = { p: "Panjang", l: "Lebar", t: "Tinggi" };

  const balok = new Balok3D(document.getElementById("balok-simulasi"), {
    p: 5, l: 3, t: 2,
    skala: window.innerWidth < 600 ? 20 : 28,   // piksel per 1 satuan
    label: true,
    satuan: "",
    sudutX: -24,
    sudutY: -35
  });

  const elAngka = document.getElementById("angka-volume");
  const elRumus = document.getElementById("rumus-volume");
  const elAlas = document.getElementById("luas-alas");
  const elPesan = document.getElementById("pesan-perubahan");

  let volumeLama = 30;

  const ambil = () => ({ p: +slider.p.value, l: +slider.l.value, t: +slider.t.value });

  /* Angka volume bergerak naik/turun dengan halus */
  let animasi;
  function animasiAngka(dari, ke) {
    cancelAnimationFrame(animasi);
    const mulai = performance.now();
    const lama = 350;
    const langkah = (now) => {
      const k = Math.min(1, (now - mulai) / lama);
      elAngka.textContent = Math.round(dari + (ke - dari) * k);
      if (k < 1) animasi = requestAnimationFrame(langkah);
    };
    animasi = requestAnimationFrame(langkah);
  }

  /* Kalimat yang menjelaskan perubahan volume */
  function jelaskan(a, b) {
    if (a === b) return `Volumenya tetap <b>${b}</b>. Ukurannya berbeda, tapi volumenya sama!`;
    if (b > a && b % a === 0) return `Volume naik dari <b>${a}</b> menjadi <b>${b}</b>, yaitu <b>${b / a} kali lipat</b>!`;
    if (a > b && a % b === 0) return `Volume turun dari <b>${a}</b> menjadi <b>${b}</b>, yaitu menjadi <b>1/${a / b}</b>-nya.`;
    return `Volume berubah dari <b>${a}</b> menjadi <b>${b}</b>.`;
  }

  /* Memperbarui semua tampilan */
  function perbarui(pesanKhusus) {
    const { p, l, t } = ambil();
    const V = p * l * t;

    Object.keys(slider).forEach((k) => {
      document.getElementById("out-" + k).textContent = slider[k].value;
      // warna jalur slider sesuai posisi
      const persen = ((slider[k].value - 1) / (MAKS - 1)) * 100;
      slider[k].style.setProperty("--isi", persen + "%");
    });

    balok.ubahUkuran(p, l, t);
    animasiAngka(volumeLama, V);
    elRumus.textContent = `V = ${p} × ${l} × ${t} = ${V}`;
    elAlas.textContent = p * l;
    elPesan.innerHTML = pesanKhusus || jelaskan(volumeLama, V);

    volumeLama = V;
    cekTantangan(p, l, t, V);
  }

  Object.values(slider).forEach((s) => s.addEventListener("input", () => perbarui()));

  /* ---------- Eksperimen ---------- */
  document.querySelectorAll("[data-kali]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const kunci = btn.dataset.kali.split("");
      const terlalu = kunci.filter((k) => +slider[k].value * 2 > MAKS);
      if (terlalu.length) {
        elPesan.innerHTML =
          `⚠️ ${terlalu.map((k) => NAMA[k]).join(" & ")} akan lebih dari ${MAKS} (batas slider). ` +
          `Kecilkan dulu ukurannya, atau tekan <b>Kembali ke 2 × 2 × 2</b>.`;
        return;
      }
      const a = volumeLama;
      kunci.forEach((k) => (slider[k].value = +slider[k].value * 2));
      const b = slider.p.value * slider.l.value * slider.t.value;
      const nama = kunci.map((k) => NAMA[k].toLowerCase()).join(kunci.length === 3 ? ", " : " & ");
      perbarui(`${kunci.length === 3 ? "Panjang, lebar, dan tinggi" : nama.charAt(0).toUpperCase() + nama.slice(1)} dikali 2 → ` +
               `volume dari <b>${a}</b> menjadi <b>${b}</b>, yaitu <b>${b / a} kali lipat</b>!`);
    })
  );

  document.getElementById("btn-reset").addEventListener("click", () => {
    slider.p.value = slider.l.value = slider.t.value = 2;
    perbarui("Balok kembali ke 2 × 2 × 2. Sekarang coba tombol eksperimen!");
  });

  document.getElementById("btn-acak").addEventListener("click", () => {
    Object.values(slider).forEach((s) => (s.value = 1 + Math.floor(Math.random() * MAKS)));
    perbarui();
  });

  /* ---------- Tantangan ---------- */
  // semua target ini punya minimal 3 balok berbeda dengan ukuran 1–10
  const DAFTAR_TARGET = [12, 18, 20, 24, 30, 36, 40, 48, 60, 72];
  let target = 24;
  let temuan = [];          // contoh: ["2×3×4", ...] (diurutkan agar 2×3×4 = 4×3×2)
  let selesai = false;

  const elTarget = document.getElementById("target-volume");
  const elTemuan = document.getElementById("daftar-temuan");
  const elBintang = document.getElementById("bintang-tantangan");
  const elPesanT = document.getElementById("pesan-tantangan");

  function tampilkanTemuan() {
    elTemuan.innerHTML = temuan.length
      ? temuan.map((t) => `<span class="chip-temuan">${t}</span>`).join("")
      : "<small>Balok yang sudah kamu temukan akan muncul di sini.</small>";
    elBintang.innerHTML = [0, 1, 2].map((i) => `<span class="${i < temuan.length ? "dapat" : ""}">${i < temuan.length ? "★" : "☆"}</span>`).join("");
    elBintang.setAttribute("aria-label", `${temuan.length} dari 3 ditemukan`);
  }

  function cekTantangan(p, l, t, V) {
    if (selesai || V !== target) return;
    const kunci = [p, l, t].sort((a, b) => a - b).join(" × ");
    if (temuan.includes(kunci)) {
      elPesanT.textContent = `Balok ${kunci} sudah kamu temukan. Cari ukuran lain, ya!`;
      return;
    }
    temuan.push(kunci);
    tampilkanTemuan();
    if (temuan.length === 3) {
      selesai = true;
      elPesanT.innerHTML = `🎉 Hebat! Kamu menemukan 3 balok berbeda dengan volume ${target}. ` +
        `Ternyata bentuk balok bisa berbeda-beda, tapi volumenya tetap sama.`;
      document.querySelector(".kartu-tantangan").classList.add("berhasil");
    } else {
      elPesanT.textContent = `Mantap! ${p} × ${l} × ${t} = ${target}. Masih ada ${3 - temuan.length} lagi.`;
    }
  }

  document.getElementById("btn-tantangan-baru").addEventListener("click", () => {
    const pilihan = DAFTAR_TARGET.filter((v) => v !== target);
    target = pilihan[Math.floor(Math.random() * pilihan.length)];
    temuan = [];
    selesai = false;
    elTarget.textContent = target;
    elPesanT.textContent = "";
    document.querySelector(".kartu-tantangan").classList.remove("berhasil");
    tampilkanTemuan();
  });

  tampilkanTemuan();
  perbarui("Coba geser salah satu slider!");
});
