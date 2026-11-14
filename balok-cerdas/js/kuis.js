/* =========================================================
   kuis.js – halaman Kuis
   Alur: isi nama → 10 soal acak → nilai & ringkasan
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const HURUF = ["A", "B", "C", "D", "E"];

  const layar = {
    nama: $("layar-nama"),
    soal: $("layar-soal"),
    hasil: $("layar-hasil")
  };

  let nama = "";
  let soalKuis = [];      // soal yang dipakai (sudah diacak)
  let nomor = 0;          // indeks soal sekarang
  let benar = 0;
  let catatan = [];       // jawaban siswa untuk ringkasan

  /* ---------- Alat bantu ---------- */
  function acak(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function tampilkan(nm) {
    Object.entries(layar).forEach(([k, el]) => (el.hidden = k !== nm));
    // gulir ke atas area kuis agar soal langsung terlihat
    const atas = layar[nm].getBoundingClientRect().top + window.scrollY - 100;
    if (window.scrollY > atas) window.scrollTo({ top: atas, behavior: "smooth" });
  }

  /* ---------- 1. Isi nama ---------- */
  const inNama = $("in-nama");
  const errNama = $("err-nama");

  inNama.addEventListener("input", () => {
    errNama.textContent = "";
    inNama.classList.remove("tidak-valid");
    inNama.removeAttribute("aria-invalid");
  });

  $("form-nama").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = inNama.value.trim().replace(/\s+/g, " ");
    let pesan = "";
    if (n === "") pesan = "Namanya diisi dulu, ya.";
    else if (n.length < 2) pesan = "Nama minimal 2 huruf.";
    else if (!/^[\p{L}][\p{L} .'-]*$/u.test(n)) pesan = "Nama hanya boleh berisi huruf, spasi, titik, atau tanda petik.";

    if (pesan) {
      errNama.textContent = pesan;
      inNama.classList.add("tidak-valid");
      inNama.setAttribute("aria-invalid", "true");
      inNama.focus();
      return;
    }
    nama = n;
    mulaiKuis();
  });

  /* ---------- 2. Soal ---------- */
  function mulaiKuis() {
    soalKuis = acak(BANK_KUIS)
      .slice(0, JUMLAH_SOAL_KUIS)
      .map((s) => {
        // acak urutan pilihan sambil tetap mengingat mana yang benar
        const pilihan = acak(s.pilihan.map((teks, i) => ({ teks, benar: i === s.jawaban })));
        return { ...s, pilihan };
      });
    nomor = 0;
    benar = 0;
    catatan = [];
    $("progres").setAttribute("aria-valuemax", soalKuis.length);
    tampilkan("soal");
    tampilkanSoal();
  }

  function tampilkanSoal() {
    const s = soalKuis[nomor];
    const total = soalKuis.length;

    $("info-nomor").textContent = `Soal ${nomor + 1} dari ${total}`;
    $("info-skor").textContent = `Benar: ${benar}`;
    $("progres-isi").style.width = (nomor / total) * 100 + "%";
    $("progres").setAttribute("aria-valuenow", nomor);

    const elSoal = $("teks-soal");
    elSoal.textContent = s.soal;

    const wadah = $("pilihan-kuis");
    wadah.innerHTML = "";
    s.pilihan.forEach((p, i) => {
      const b = document.createElement("button");
      b.className = "opsi";
      b.innerHTML = `<span class="huruf-opsi">${HURUF[i]}</span><span class="teks-opsi"></span>`;
      b.querySelector(".teks-opsi").textContent = p.teks;
      b.addEventListener("click", () => jawab(i));
      wadah.appendChild(b);
    });

    $("umpan-kuis").hidden = true;
    $("btn-lanjut").hidden = true;

    const kartu = document.querySelector(".kuis-soal");
    kartu.classList.remove("ganti-soal");
    void kartu.offsetWidth;
    kartu.classList.add("ganti-soal");
    elSoal.focus({ preventScroll: true });
  }

  function jawab(i) {
    const s = soalKuis[nomor];
    const tombol = $("pilihan-kuis").querySelectorAll(".opsi");
    const iBenar = s.pilihan.findIndex((p) => p.benar);
    const tepat = i === iBenar;
    if (tepat) benar++;

    tombol.forEach((b, k) => {
      b.disabled = true;
      if (k === iBenar) b.classList.add("benar");
      else if (k === i) b.classList.add("salah");
      else b.classList.add("redup");
    });

    catatan.push({
      soal: s.soal,
      jawabanSiswa: `${HURUF[i]}. ${s.pilihan[i].teks}`,
      jawabanBenar: `${HURUF[iBenar]}. ${s.pilihan[iBenar].teks}`,
      tepat
    });

    const umpan = $("umpan-kuis");
    umpan.className = "umpan-kuis " + (tepat ? "benar" : "salah");
    umpan.innerHTML = `<b>${tepat ? "✔ Benar, mantap!" : "✘ Belum tepat."}</b> <span></span>`;
    umpan.querySelector("span").textContent = s.bahas;
    umpan.hidden = false;

    $("info-skor").textContent = `Benar: ${benar}`;
    $("progres-isi").style.width = ((nomor + 1) / soalKuis.length) * 100 + "%";

    const lanjut = $("btn-lanjut");
    lanjut.textContent = nomor === soalKuis.length - 1 ? "Lihat nilaiku 🎉" : "Soal berikutnya →";
    lanjut.hidden = false;
    lanjut.focus({ preventScroll: true });
  }

  $("btn-lanjut").addEventListener("click", () => {
    nomor++;
    if (nomor < soalKuis.length) tampilkanSoal();
    else tampilkanHasil();
  });

  /* ---------- 3. Hasil ---------- */
  function tampilkanHasil() {
    const total = soalKuis.length;
    const nilai = Math.round((benar / total) * 100);

    tampilkan("hasil");

    // angka & lingkaran nilai bergerak naik
    const lingkar = $("lingkar-nilai");
    const angka = $("angka-nilai");
    const mulai = performance.now();
    const gerak = (now) => {
      const k = Math.min(1, (now - mulai) / 1200);
      const n = Math.round(nilai * (1 - Math.pow(1 - k, 3)));
      angka.textContent = n;
      lingkar.style.setProperty("--nilai", n);
      if (k < 1) requestAnimationFrame(gerak);
    };
    requestAnimationFrame(gerak);
    lingkar.dataset.tingkat = nilai >= 80 ? "tinggi" : nilai >= 60 ? "sedang" : "rendah";

    let judul, pesan;
    if (nilai === 100) {
      judul = `Sempurna, ${nama}!`;
      pesan = "Semua jawabanmu benar! Kamu benar-benar sudah menguasai volume balok. Ka Sofi bangga banget!";
    } else if (nilai >= 80) {
      judul = `Hebat, ${nama}!`;
      pesan = "Pemahamanmu sudah sangat baik. Cek lagi soal yang salah di ringkasan, supaya makin mantap.";
    } else if (nilai >= 60) {
      judul = `Bagus, ${nama}!`;
      pesan = "Kamu sudah di jalur yang benar. Baca lagi pembahasan soal yang salah, lalu coba ulangi kuisnya, ya!";
    } else {
      judul = `Semangat, ${nama}!`;
      pesan = "Tidak apa-apa, semua orang belajar dari kesalahan. Coba pelajari lagi halaman Rumus dan Contoh Soal, lalu ulangi kuisnya. Kamu pasti bisa!";
    }

    const elJudul = $("judul-hasil");
    elJudul.textContent = judul;
    $("pesan-sofi").textContent = pesan;
    $("detail-hasil").textContent = `Kamu menjawab ${benar} dari ${total} soal dengan benar.`;
    $("waktu-hasil").textContent = "Dikerjakan pada " + new Date().toLocaleString("id-ID", {
      day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
    });

    // ringkasan jawaban
    const ol = $("daftar-ringkasan");
    ol.innerHTML = "";
    catatan.forEach((c) => {
      const li = document.createElement("li");
      li.className = c.tepat ? "tepat" : "keliru";
      li.innerHTML = `
        <span class="tanda">${c.tepat ? "✔" : "✘"}</span>
        <div>
          <p class="r-soal"></p>
          <p class="r-jawab">Jawabanmu: <b class="r-siswa"></b></p>
          ${c.tepat ? "" : `<p class="r-jawab">Jawaban benar: <b class="r-benar"></b></p>`}
        </div>`;
      li.querySelector(".r-soal").textContent = c.soal;
      li.querySelector(".r-siswa").textContent = c.jawabanSiswa;
      if (!c.tepat) li.querySelector(".r-benar").textContent = c.jawabanBenar;
      ol.appendChild(li);
    });

    elJudul.focus({ preventScroll: true });
    if (nilai >= 80) konfeti();
  }

  $("btn-ulang").addEventListener("click", mulaiKuis);
  $("btn-ganti-nama").addEventListener("click", () => {
    inNama.value = "";
    tampilkan("nama");
    inNama.focus();
  });
  $("btn-cetak").addEventListener("click", () => window.print());

  /* ---------- Konfeti ---------- */
  function konfeti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const warna = ["#FFC94D", "#56CCF2", "#2F80ED", "#27AE60", "#FF9F43"];
    const wadah = document.createElement("div");
    wadah.className = "konfeti";
    wadah.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 90; i++) {
      const k = document.createElement("i");
      k.style.left = Math.random() * 100 + "vw";
      k.style.background = warna[i % warna.length];
      k.style.animationDelay = Math.random() * 0.8 + "s";
      k.style.animationDuration = 2.2 + Math.random() * 1.6 + "s";
      k.style.setProperty("--putar", Math.random() * 720 - 360 + "deg");
      k.style.setProperty("--geser", Math.random() * 160 - 80 + "px");
      wadah.appendChild(k);
    }
    document.body.appendChild(wadah);
    setTimeout(() => wadah.remove(), 4800);
  }
});
