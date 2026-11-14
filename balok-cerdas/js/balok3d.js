/* =========================================================
   Balok3D – komponen balok 3D yang bisa dipakai ulang
   Dipakai di Beranda, Materi, Rumus, dan Simulasi.

   Cara pakai:
     const balok = new Balok3D(elemenWadah, {
       p: 5, l: 3, t: 2,      // panjang, lebar, tinggi (satuan)
       skala: 40,             // piksel per 1 satuan (atau "auto")
       ukuranMaks: 220,       // dipakai jika skala = "auto"
       label: true,           // tampilkan label p, l, t
       satuan: "cm",
       unsur: true,           // tampilkan titik sudut A–H dan rusuk
       transparan: true,      // sisi tembus pandang
       berputar: false,       // berputar otomatis
       bisaDiputar: true      // bisa diputar dengan mouse / jari
     });
     balok.ubahUkuran(6, 4, 3);
     balok.sorot({ sisi: ["atas"], rusuk: ["AB"], titik: ["A"] });

   Penamaan titik sudut (standar buku pelajaran):
     alas  : A (depan-kiri), B (depan-kanan), C (belakang-kanan), D (belakang-kiri)
     tutup : E di atas A, F di atas B, G di atas C, H di atas D
   ========================================================= */

class Balok3D {
  constructor(wadah, opsi = {}) {
    this.wadah = wadah;
    this.opsi = Object.assign(
      {
        p: 5, l: 3, t: 2,
        skala: "auto",
        ukuranMaks: 220,
        label: false,
        satuan: "cm",
        unsur: false,
        transparan: false,
        berputar: false,
        bisaDiputar: true,
        sudutX: -22,
        sudutY: -35
      },
      opsi
    );

    this.sudutX = this.opsi.sudutX;
    this.sudutY = this.opsi.sudutY;

    this._bangun();
    this.ubahUkuran(this.opsi.p, this.opsi.l, this.opsi.t);
    if (this.opsi.bisaDiputar) this._aktifkanPutar();
  }

  /* Membuat elemen-elemen balok di dalam wadah */
  _bangun() {
    this.wadah.classList.add("balok-scene");
    if (this.opsi.transparan) this.wadah.classList.add("mode-transparan");

    this.elBalok = document.createElement("div");
    this.elBalok.className = "balok";
    if (this.opsi.berputar) this.elBalok.classList.add("berputar");

    // 6 sisi
    this.sisi = {};
    ["depan", "belakang", "kanan", "kiri", "atas", "bawah"].forEach((nama) => {
      this.sisi[nama] = this._buat("balok-sisi " + nama);
    });

    // label p, l, t
    this.label = {};
    if (this.opsi.label) {
      ["p", "l", "t"].forEach((k) => {
        this.label[k] = this._buat("balok-label label-" + k);
      });
    }

    // rusuk & titik sudut
    this.rusuk = {};
    this.titik = {};
    if (this.opsi.unsur) {
      Balok3D.DAFTAR_RUSUK.forEach((nama) => {
        this.rusuk[nama] = this._buat("balok-rusuk");
      });
      "ABCDEFGH".split("").forEach((h) => {
        const el = this._buat("balok-titik");
        el.innerHTML = `<span class="titik-bulat"></span><span class="titik-huruf">${h}</span>`;
        this.titik[h] = el;
      });
    }

    const bayangan = document.createElement("div");
    bayangan.className = "balok-bayangan";

    this.wadah.appendChild(bayangan);
    this.wadah.appendChild(this.elBalok);
    if (!this.opsi.berputar) this._terapkanSudut();
  }

  _buat(kelas) {
    const el = document.createElement("div");
    el.className = kelas;
    this.elBalok.appendChild(el);
    return el;
  }

  /* Koordinat 3D tiap titik sudut (dalam piksel) */
  _koordinat(P, L, T) {
    const x = P / 2, y = T / 2, z = L / 2;
    return {
      A: [-x,  y,  z], B: [ x,  y,  z], C: [ x,  y, -z], D: [-x,  y, -z],
      E: [-x, -y,  z], F: [ x, -y,  z], G: [ x, -y, -z], H: [-x, -y, -z]
    };
  }

  /* Mengubah ukuran balok (dalam satuan, bukan piksel).
     teks (opsional) = { p: "...", l: "...", t: "..." } untuk menimpa tulisan label,
     misalnya saat bentuk gambar disesuaikan tetapi label harus menunjukkan ukuran asli. */
  ubahUkuran(p, l, t, teks = null) {
    this.p = p; this.l = l; this.t = t;

    const s = this.opsi.skala === "auto"
      ? this.opsi.ukuranMaks / Math.max(p, l, t)
      : this.opsi.skala;
    this.s = s;

    const P = p * s, L = l * s, T = t * s;
    this.P = P; this.L = L; this.T = T;
    this.wadah.style.setProperty("--satuan", s + "px");

    // [lebar, tinggi, transform] untuk tiap sisi
    const atur = {
      depan:    [P, T, `translateZ(${L / 2}px)`],
      belakang: [P, T, `rotateY(180deg) translateZ(${L / 2}px)`],
      kanan:    [L, T, `rotateY(90deg) translateZ(${P / 2}px)`],
      kiri:     [L, T, `rotateY(-90deg) translateZ(${P / 2}px)`],
      atas:     [P, L, `rotateX(90deg) translateZ(${T / 2}px)`],
      bawah:    [P, L, `rotateX(-90deg) translateZ(${T / 2}px)`]
    };

    Object.entries(atur).forEach(([nama, [w, h, tf]]) => {
      const el = this.sisi[nama];
      el.style.width = w + "px";
      el.style.height = h + "px";
      el.style.transform = `translate(-50%, -50%) ${tf}`;
    });

    if (this.opsi.label) {
      const u = this.opsi.satuan ? " " + this.opsi.satuan : "";
      const jarak = 22;
      this.label.p.textContent = teks ? teks.p : `p = ${this._angka(p)}${u}`;
      this.label.l.textContent = teks ? teks.l : `l = ${this._angka(l)}${u}`;
      this.label.t.textContent = teks ? teks.t : `t = ${this._angka(t)}${u}`;
      this.label.p.style.transform =
        `translate(-50%, -50%) translate3d(0, ${T / 2 + jarak}px, ${L / 2}px)`;
      this.label.l.style.transform =
        `translate(-50%, -50%) translate3d(${P / 2}px, ${T / 2 + jarak}px, 0) rotateY(90deg)`;
      this.label.t.style.transform =
        `translate(0, -50%) translate3d(${P / 2 + 12}px, 0, ${L / 2}px)`;
    }

    if (this.opsi.unsur) {
      const k = this._koordinat(P, L, T);
      this.koordinat = k;

      Balok3D.DAFTAR_RUSUK.forEach((nama) => {
        const [a, b] = [k[nama[0]], k[nama[1]]];
        const tengah = a.map((v, i) => (v + b[i]) / 2);
        let panjang, putar = "";
        if (a[0] !== b[0]) panjang = P;                        // searah panjang
        else if (a[1] !== b[1]) { panjang = T; putar = "rotateZ(90deg)"; } // tinggi
        else { panjang = L; putar = "rotateY(90deg)"; }        // lebar
        const el = this.rusuk[nama];
        el.style.width = panjang + "px";
        el.style.transform =
          `translate(-50%, -50%) translate3d(${tengah[0]}px, ${tengah[1]}px, ${tengah[2]}px) ${putar}`;
      });

      this._aturTitik();
    }
  }

  /* Titik sudut selalu menghadap ke depan layar agar hurufnya terbaca */
  _aturTitik() {
    if (!this.opsi.unsur || !this.koordinat) return;
    Object.entries(this.titik).forEach(([h, el]) => {
      const [x, y, z] = this.koordinat[h];
      el.style.transform =
        `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) ` +
        `rotateY(${-this.sudutY}deg) rotateX(${-this.sudutX}deg)`;
    });
  }

  /* Menyorot sisi / rusuk / titik tertentu. Kosongkan untuk menghapus sorotan. */
  sorot({ sisi = [], rusuk = [], titik = [] } = {}) {
    Object.entries(this.sisi).forEach(([n, el]) => el.classList.toggle("disorot", sisi.includes(n)));
    Object.entries(this.rusuk).forEach(([n, el]) => el.classList.toggle("disorot", rusuk.includes(n)));
    Object.entries(this.titik).forEach(([n, el]) => el.classList.toggle("disorot", titik.includes(n)));
    this.wadah.classList.toggle("ada-sorotan", sisi.length + rusuk.length + titik.length > 0);
  }

  hentikanPutaran() {
    if (!this.elBalok.classList.contains("berputar")) return;
    // ambil sudut terakhir dari animasi agar tidak "melompat"
    const m = new DOMMatrixReadOnly(getComputedStyle(this.elBalok).transform);
    this.sudutY = Math.atan2(-m.m31, m.m33) * (180 / Math.PI);
    this.elBalok.classList.remove("berputar");
    this._terapkanSudut();
  }

  aturSudut(x, y) {
    this.sudutX = x;
    this.sudutY = y;
    this._terapkanSudut();
  }

  _terapkanSudut() {
    this.elBalok.style.transform =
      `rotateX(${this.sudutX}deg) rotateY(${this.sudutY}deg)`;
    this._aturTitik();
  }

  /* Memutar balok dengan mouse atau sentuhan jari */
  _aktifkanPutar() {
    let tekan = false, x0 = 0, y0 = 0;
    this.wadah.style.cursor = "grab";
    this.wadah.style.touchAction = "pan-y";

    this.wadah.addEventListener("pointerdown", (e) => {
      tekan = true;
      x0 = e.clientX; y0 = e.clientY;
      this.hentikanPutaran();
      this.elBalok.style.transition = "none";
      this.wadah.style.cursor = "grabbing";
      this.wadah.setPointerCapture(e.pointerId);
    });

    this.wadah.addEventListener("pointermove", (e) => {
      if (!tekan) return;
      this.sudutY += (e.clientX - x0) * 0.5;
      this.sudutX = Math.max(-80, Math.min(80, this.sudutX - (e.clientY - y0) * 0.4));
      x0 = e.clientX; y0 = e.clientY;
      this._terapkanSudut();
    });

    const lepas = () => {
      tekan = false;
      this.elBalok.style.transition = "";
      this.wadah.style.cursor = "grab";
    };
    this.wadah.addEventListener("pointerup", lepas);
    this.wadah.addEventListener("pointercancel", lepas);
  }

  _angka(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(1).replace(".", ",");
  }
}

/* 12 rusuk balok: 4 panjang, 4 lebar, 4 tinggi */
Balok3D.DAFTAR_RUSUK = [
  "AB", "DC", "EF", "HG",   // panjang
  "AD", "BC", "EH", "FG",   // lebar
  "AE", "BF", "CG", "DH"    // tinggi
];
