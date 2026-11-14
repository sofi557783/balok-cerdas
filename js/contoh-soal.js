/* =========================================================
   contoh-soal.js – halaman Contoh Soal
   Membuat kartu soal dari DATA_SOAL (js/data-soal.js),
   filter per indikator, pembahasan buka-tutup,
   dan skor mandiri (centang tahap yang benar).
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const wadah = document.getElementById("daftar-soal");
  const wadahFilter = document.getElementById("filter-indikator");
  const elTotal = document.getElementById("skor-total");
  const elTotalMaks = document.getElementById("skor-total-maks");
  const elJumlah = document.getElementById("jumlah-soal");

  /* ---------- 1. Membuat kartu soal ---------- */
  DATA_SOAL.forEach((s, idx) => {
    const no = idx + 1;
    const ind = INDIKATOR[s.indikator];
    const maks = s.tahap.length;

    const kartu = document.createElement("article");
    kartu.className = "kartu-soal muncul";
    kartu.dataset.indikator = s.indikator;
    kartu.id = "soal-" + no;

    kartu.innerHTML = `
      <header class="soal-kepala">
        <span class="nomor-soal">${no}</span>
        <div class="soal-judul">
          <span class="tag-indikator tag-${s.indikator}" title="${ind.asli}">${ind.nama}</span>
          <h3>${s.judul}</h3>
        </div>
        <span class="skor-maks">Skor maks. ${maks}</span>
      </header>

      <p class="soal-teks">${s.soal}</p>

      <div class="soal-aksi">
        <button class="btn btn-utama btn-kecil btn-bahas" aria-expanded="false" aria-controls="bahas-${no}">
          Lihat pembahasan
        </button>
        <span class="soal-saran">💡 Kerjakan dulu di buku, baru buka pembahasannya.</span>
      </div>

      <div class="pembahasan" id="bahas-${no}" hidden>
        <p class="petunjuk-centang">
          Bandingkan dengan jawabanmu. <b>Centang</b> tahap yang sudah kamu kerjakan dengan benar
          untuk menghitung skormu.
        </p>
        <ol class="daftar-tahap">
          ${s.tahap.map((t, i) => `
            <li style="--urutan:${i}">
              <label>
                <input type="checkbox" class="centang-tahap">
                <span class="kotak-centang" aria-hidden="true"></span>
                <span class="isi-tahap"><b>Tahap ${i + 1}</b>${t}</span>
                <span class="poin">+1</span>
              </label>
            </li>`).join("")}
        </ol>
        <div class="skor-diri">
          <span>Skormu untuk soal ini</span>
          <b><span class="skor-soal">0</span> / ${maks}</b>
        </div>
      </div>
    `;
    wadah.appendChild(kartu);
  });

  /* ---------- 2. Buka / tutup pembahasan ---------- */
  wadah.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-bahas");
    if (!btn) return;
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const buka = panel.hidden;
    panel.hidden = !buka;
    btn.setAttribute("aria-expanded", buka);
    btn.textContent = buka ? "Tutup pembahasan" : "Lihat pembahasan";
    btn.classList.toggle("btn-utama", !buka);
    btn.classList.toggle("btn-terang", buka);
  });

  /* ---------- 3. Skor mandiri ---------- */
  function hitungSkor() {
    let total = 0, maks = 0;
    wadah.querySelectorAll(".kartu-soal").forEach((kartu) => {
      const skor = kartu.querySelectorAll(".centang-tahap:checked").length;
      kartu.querySelector(".skor-soal").textContent = skor;
      kartu.classList.toggle("sempurna", skor === kartu.querySelectorAll(".centang-tahap").length);
      if (!kartu.hidden) {
        total += skor;
        maks += kartu.querySelectorAll(".centang-tahap").length;
      }
    });
    elTotal.textContent = total;
    elTotalMaks.textContent = maks;
    document.getElementById("skor-mini").textContent = total;
    document.getElementById("skor-mini-maks").textContent = maks;
  }
  wadah.addEventListener("change", (e) => {
    if (e.target.classList.contains("centang-tahap")) hitungSkor();
  });

  /* ---------- 4. Filter per indikator ---------- */
  const jumlahPer = {};
  DATA_SOAL.forEach((s) => (jumlahPer[s.indikator] = (jumlahPer[s.indikator] || 0) + 1));

  const pilihan = [["semua", "Semua soal", DATA_SOAL.length]].concat(
    Object.keys(INDIKATOR)
      .filter((k) => jumlahPer[k])
      .map((k) => [k, INDIKATOR[k].nama, jumlahPer[k]])
  );

  pilihan.forEach(([kunci, nama, n], i) => {
    const b = document.createElement("button");
    b.className = "chip-filter" + (kunci !== "semua" ? " chip-" + kunci : "");
    b.dataset.filter = kunci;
    b.setAttribute("aria-pressed", i === 0);
    b.innerHTML = `${nama} <span>${n}</span>`;
    wadahFilter.appendChild(b);
  });

  wadahFilter.addEventListener("click", (e) => {
    const b = e.target.closest(".chip-filter");
    if (!b) return;
    wadahFilter.querySelectorAll(".chip-filter").forEach((c) => c.setAttribute("aria-pressed", c === b));
    let tampil = 0;
    wadah.querySelectorAll(".kartu-soal").forEach((kartu) => {
      const cocok = b.dataset.filter === "semua" || kartu.dataset.indikator === b.dataset.filter;
      kartu.hidden = !cocok;
      if (cocok) {
        tampil++;
        kartu.classList.add("terlihat");
      }
    });
    elJumlah.textContent = tampil;
    hitungSkor();
  });

  /* ---------- 5. Ulangi (hapus semua centang) ---------- */
  document.getElementById("btn-ulang-skor").addEventListener("click", () => {
    wadah.querySelectorAll(".centang-tahap").forEach((c) => (c.checked = false));
    hitungSkor();
  });

  elJumlah.textContent = DATA_SOAL.length;
  hitungSkor();

  // kartu yang dibuat lewat JS juga diberi animasi muncul
  if ("IntersectionObserver" in window) {
    const pengamat = new IntersectionObserver((entri) => {
      entri.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("terlihat");
          pengamat.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    wadah.querySelectorAll(".muncul").forEach((el) => pengamat.observe(el));
  } else {
    wadah.querySelectorAll(".muncul").forEach((el) => el.classList.add("terlihat"));
  }
});
