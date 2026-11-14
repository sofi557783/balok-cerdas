/* =========================================================
   kalkulator.js – halaman Kalkulator Volume
   Mode 1: hitung volume dari p, l, t
   Mode 2: cari p / l / t jika volume diketahui
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const NAMA = { p: "Panjang", l: "Lebar", t: "Tinggi" };
  const KE_CM = { mm: 0.1, cm: 1, dm: 10, m: 100 };   // 1 satuan = berapa cm

  const hasil = document.getElementById("hasil");

  /* ---------- Balok 3D ---------- */
  const balok = new Balok3D(document.getElementById("balok-kalkulator"), {
    p: 8, l: 5, t: 3,
    ukuranMaks: window.innerWidth < 600 ? 170 : 200,
    label: true,
    sudutX: -22,
    sudutY: -32
  });
  balok.ubahUkuran(8, 5, 3, { p: "p = ?", l: "l = ?", t: "t = ?" });

  /* Menggambar balok. Ukuran yang terlalu kecil dibanding yang lain
     tetap digambar minimal 12% agar balok tetap terlihat. */
  function gambarBalok(p, l, t, satuan) {
    const maks = Math.max(p, l, t);
    const min = maks * 0.12;
    balok.ubahUkuran(Math.max(p, min), Math.max(l, min), Math.max(t, min), {
      p: `p = ${fmt(p)} ${satuan}`,
      l: `l = ${fmt(l)} ${satuan}`,
      t: `t = ${fmt(t)} ${satuan}`
    });
  }

  /* ---------- Angka ---------- */
  // Membaca angka gaya Indonesia: "2,5" → 2.5 ; "1.200" → 1200
  function baca(teks) {
    let s = teks.trim().replace(/\s/g, "");
    if (s === "") return { error: "Isi dulu angkanya, ya." };
    if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
    else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
    if (!/^\d*\.?\d+$/.test(s)) return { error: "Masukkan angka, contoh 12 atau 2,5." };
    const n = parseFloat(s);
    if (n <= 0) return { error: "Ukuran harus lebih dari 0." };
    if (n > 1e7) return { error: "Angkanya terlalu besar." };
    return { nilai: n };
  }

  // Menulis angka gaya Indonesia: 1200.5 → "1.200,5"
  function fmt(n, desimal = 6) {
    const bulat = Number(n.toPrecision(12));   // buang sisa pembulatan komputer
    return bulat.toLocaleString("id-ID", { maximumFractionDigits: desimal });
  }

  function cekIsian(idInput, idError) {
    const el = document.getElementById(idInput);
    const err = document.getElementById(idError);
    const r = baca(el.value);
    err.textContent = r.error || "";
    el.classList.toggle("tidak-valid", !!r.error);
    el.setAttribute("aria-invalid", !!r.error);
    return r;
  }

  // hapus pesan error begitu siswa mengetik lagi
  document.querySelectorAll(".isian input").forEach((el) =>
    el.addEventListener("input", () => {
      el.classList.remove("tidak-valid");
      el.removeAttribute("aria-invalid");
      const err = el.parentElement.querySelector(".pesan-error");
      if (err) err.textContent = "";
    })
  );

  /* ---------- Kotak konversi satuan ---------- */
  function htmlKonversi(volume, satuan) {
    const cm3 = volume * Math.pow(KE_CM[satuan], 3);
    const daftar = [
      ["cm³", cm3],
      ["mL", cm3],
      ["liter (dm³)", cm3 / 1000],
      ["m³", cm3 / 1e6]
    ];
    return `
      <div class="konversi">
        <small>Dalam satuan lain</small>
        <div class="grid-konversi">
          ${daftar.map(([s, v]) => `<div><b>${fmt(v, 9)}</b><span>${s}</span></div>`).join("")}
        </div>
      </div>`;
  }

  /* ---------- Riwayat ---------- */
  const riwayat = [];
  function tambahRiwayat(teks, isi) {
    riwayat.unshift({ teks, isi });
    if (riwayat.length > 6) riwayat.pop();
    const ul = document.getElementById("daftar-riwayat");
    ul.innerHTML = riwayat
      .map((r, i) => `<li><button class="item-riwayat" data-i="${i}">${r.teks}</button></li>`)
      .join("");
    const wadah = document.getElementById("wadah-riwayat");
    wadah.hidden = false;
    wadah.classList.add("terlihat");
  }

  document.getElementById("daftar-riwayat").addEventListener("click", (e) => {
    const b = e.target.closest(".item-riwayat");
    if (!b) return;
    const { mode, nilai } = riwayat[b.dataset.i].isi;
    gantiTab(mode);
    Object.entries(nilai).forEach(([id, v]) => (document.getElementById(id).value = v));
    if (mode === "cari") aturLabelCari();
    document.getElementById(mode === "volume" ? "form-volume" : "form-cari").requestSubmit();
  });

  document.getElementById("btn-hapus-riwayat").addEventListener("click", () => {
    riwayat.length = 0;
    document.getElementById("daftar-riwayat").innerHTML = "";
    document.getElementById("wadah-riwayat").hidden = true;
  });

  /* ---------- MODE 1: Hitung volume ---------- */
  document.getElementById("form-volume").addEventListener("submit", (e) => {
    e.preventDefault();
    const rp = cekIsian("in-p", "err-p");
    const rl = cekIsian("in-l", "err-l");
    const rt = cekIsian("in-t", "err-t");
    if (rp.error || rl.error || rt.error) {
      document.querySelector("#form-volume .tidak-valid").focus();
      return;
    }

    const p = rp.nilai, l = rl.nilai, t = rt.nilai;
    const s = document.getElementById("in-satuan").value;
    const alas = p * l;
    const V = alas * t;

    gambarBalok(p, l, t, s);

    hasil.innerHTML = `
      <div class="hasil-utama">
        <small>Volume balok</small>
        <b>${fmt(V)} ${s}³</b>
      </div>
      <ol class="langkah-hitung">
        <li><span>Diketahui</span>p = ${fmt(p)} ${s}, l = ${fmt(l)} ${s}, t = ${fmt(t)} ${s}</li>
        <li><span>Rumus</span>V = p × l × t</li>
        <li><span>Substitusi</span>V = ${fmt(p)} × ${fmt(l)} × ${fmt(t)}</li>
        <li><span>Hitung</span>${fmt(p)} × ${fmt(l)} = ${fmt(alas)}, lalu ${fmt(alas)} × ${fmt(t)} = ${fmt(V)}</li>
        <li><span>Jadi</span>volume balok adalah <b>${fmt(V)} ${s}³</b></li>
      </ol>
      ${htmlKonversi(V, s)}
    `;
    hasil.classList.remove("animasi-hasil");
    void hasil.offsetWidth;            // ulangi animasi
    hasil.classList.add("animasi-hasil");

    tambahRiwayat(`${fmt(p)} × ${fmt(l)} × ${fmt(t)} ${s} → <b>${fmt(V)} ${s}³</b>`, {
      mode: "volume",
      nilai: {
        "in-p": document.getElementById("in-p").value,
        "in-l": document.getElementById("in-l").value,
        "in-t": document.getElementById("in-t").value,
        "in-satuan": s
      }
    });
  });

  // contoh cepat
  document.querySelectorAll(".chip-contoh").forEach((b) =>
    b.addEventListener("click", () => {
      document.getElementById("in-p").value = b.dataset.p;
      document.getElementById("in-l").value = b.dataset.l;
      document.getElementById("in-t").value = b.dataset.t;
      document.getElementById("in-satuan").value = b.dataset.s;
      document.getElementById("form-volume").requestSubmit();
    })
  );

  /* ---------- MODE 2: Cari ukuran ---------- */
  const PASANGAN = { t: ["p", "l"], l: ["p", "t"], p: ["l", "t"] };

  function aturLabelCari() {
    const [a, b] = PASANGAN[document.getElementById("in-dicari").value];
    document.getElementById("lbl-a").textContent = `${NAMA[a]} (${a})`;
    document.getElementById("lbl-b").textContent = `${NAMA[b]} (${b})`;
  }
  document.getElementById("in-dicari").addEventListener("change", aturLabelCari);

  document.getElementById("form-cari").addEventListener("submit", (e) => {
    e.preventDefault();
    const rv = cekIsian("in-v", "err-v");
    const ra = cekIsian("in-a", "err-a");
    const rb = cekIsian("in-b", "err-b");
    if (rv.error || ra.error || rb.error) {
      document.querySelector("#form-cari .tidak-valid").focus();
      return;
    }

    const dicari = document.getElementById("in-dicari").value;
    const [ka, kb] = PASANGAN[dicari];
    const s = document.getElementById("in-satuan2").value;
    const V = rv.nilai, a = ra.nilai, b = rb.nilai;
    const kali = a * b;
    const x = V / kali;
    // jika hasilnya harus dibulatkan, beri tanda ≈ (kira-kira)
    const kira = Math.abs(x * 1e6 - Math.round(x * 1e6)) > 1e-6 ? "≈ " : "";

    const ukuran = { [ka]: a, [kb]: b, [dicari]: x };
    gambarBalok(ukuran.p, ukuran.l, ukuran.t, s);

    hasil.innerHTML = `
      <div class="hasil-utama">
        <small>${NAMA[dicari]} balok (${dicari})</small>
        <b>${kira}${fmt(x)} ${s}</b>
      </div>
      <ol class="langkah-hitung">
        <li><span>Diketahui</span>V = ${fmt(V)} ${s}³, ${ka} = ${fmt(a)} ${s}, ${kb} = ${fmt(b)} ${s}</li>
        <li><span>Rumus</span>${dicari} = V : (${ka} × ${kb})</li>
        <li><span>Substitusi</span>${dicari} = ${fmt(V)} : (${fmt(a)} × ${fmt(b)})</li>
        <li><span>Hitung</span>${fmt(a)} × ${fmt(b)} = ${fmt(kali)}, lalu ${fmt(V)} : ${fmt(kali)} ${kira ? "≈" : "="} ${fmt(x)}</li>
        <li><span>Jadi</span>${NAMA[dicari].toLowerCase()} balok adalah <b>${kira}${fmt(x)} ${s}</b></li>
        <li class="cek"><span>Cek</span>${fmt(ukuran.p)} × ${fmt(ukuran.l)} × ${fmt(ukuran.t)} = ${fmt(ukuran.p * ukuran.l * ukuran.t)} ${s}³ ✓</li>
      </ol>
    `;
    hasil.classList.remove("animasi-hasil");
    void hasil.offsetWidth;
    hasil.classList.add("animasi-hasil");

    tambahRiwayat(`V = ${fmt(V)} ${s}³, ${ka} = ${fmt(a)}, ${kb} = ${fmt(b)} → <b>${dicari} = ${fmt(x)} ${s}</b>`, {
      mode: "cari",
      nilai: {
        "in-dicari": dicari,
        "in-v": document.getElementById("in-v").value,
        "in-a": document.getElementById("in-a").value,
        "in-b": document.getElementById("in-b").value,
        "in-satuan2": s
      }
    });
  });

  /* ---------- Tombol hapus ---------- */
  function kosongkan(formId) {
    const form = document.getElementById(formId);
    form.querySelectorAll("input").forEach((i) => {
      i.value = "";
      i.classList.remove("tidak-valid");
    });
    form.querySelectorAll(".pesan-error").forEach((e) => (e.textContent = ""));
    hasil.innerHTML = `<p class="hasil-kosong">Hasil dan langkah perhitungan akan muncul di sini.</p>`;
    balok.ubahUkuran(8, 5, 3, { p: "p = ?", l: "l = ?", t: "t = ?" });
    form.querySelector("input").focus();
  }
  document.getElementById("btn-hapus").addEventListener("click", () => kosongkan("form-volume"));
  document.getElementById("btn-hapus2").addEventListener("click", () => kosongkan("form-cari"));

  /* ---------- Tab mode ---------- */
  const tabs = document.querySelectorAll(".tab");
  function gantiTab(mode) {
    tabs.forEach((t) => {
      const pilih = t.id === "tab-" + mode;
      t.setAttribute("aria-selected", pilih);
      document.getElementById(t.getAttribute("aria-controls")).hidden = !pilih;
    });
  }
  tabs.forEach((tab) =>
    tab.addEventListener("click", () => {
      gantiTab(tab.id.replace("tab-", ""));
      hasil.innerHTML = `<p class="hasil-kosong">Hasil dan langkah perhitungan akan muncul di sini.</p>`;
      balok.ubahUkuran(8, 5, 3, { p: "p = ?", l: "l = ?", t: "t = ?" });
    })
  );
});
