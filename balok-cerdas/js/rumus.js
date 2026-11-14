/* =========================================================
   rumus.js – halaman Rumus Volume
   Animasi mengisi balok dengan kubus satuan lapis demi lapis.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const P = 4, L = 3, T = 3;             // ukuran balok (satuan)
  const WARNA_LAPIS = ["#FFC94D", "#FF9F43", "#FFD97A"];
  const JEDA = 45;                       // jeda antar kubus (ms)

  const balok = new Balok3D(document.getElementById("balok-isi"), {
    p: P, l: L, t: T,
    skala: window.innerWidth < 600 ? 38 : 46,   // lebih kecil di HP
    label: true,
    satuan: "",
    transparan: true,
    sudutX: -24,
    sudutY: -34
  });

  const s = balok.s;
  const ukuranKubus = s * 0.9;           // sedikit lebih kecil agar ada celah

  const elLapis = document.getElementById("info-lapis");
  const elKubus = document.getElementById("info-kubus");
  const pikir = [1, 2, 3, 4].map((n) => document.getElementById("pikir-" + n));

  let lapisTerisi = 0;
  let sibuk = false;
  let kubusDibuat = [];

  /* Membuat satu kubus satuan di posisi (i, j, k) */
  function buatKubus(i, j, k, jeda) {
    const x = -balok.P / 2 + s * (i + 0.5);
    const y =  balok.T / 2 - s * (j + 0.5);   // j = 0 adalah lapis paling bawah
    const z =  balok.L / 2 - s * (k + 0.5);   // k = 0 adalah baris paling depan

    const pos = document.createElement("div");
    pos.className = "kubus-pos";
    pos.style.transform = `translate3d(${x}px, ${y}px, ${z}px)`;

    const kubus = document.createElement("div");
    kubus.className = "kubus";
    kubus.style.setProperty("--k", ukuranKubus + "px");
    kubus.style.setProperty("--warna", WARNA_LAPIS[j % WARNA_LAPIS.length]);
    kubus.innerHTML = "<i></i><i></i><i></i><i></i><i></i><i></i>";
    pos.appendChild(kubus);
    kubusDibuat.push(pos);

    // kubus dimunculkan satu per satu supaya terlihat "jatuh" bergantian
    setTimeout(() => balok.elBalok.appendChild(pos), jeda);
  }

  function perbaruiInfo() {
    elLapis.textContent = `${lapisTerisi} dari ${T}`;
    elKubus.textContent = lapisTerisi * P * L;

    pikir[0].classList.toggle("nyala", lapisTerisi >= 1);
    pikir[1].classList.toggle("nyala", lapisTerisi >= 1);
    pikir[2].classList.toggle("nyala", lapisTerisi >= 2);
    pikir[3].classList.toggle("nyala", lapisTerisi === T);

    document.getElementById("btn-lapis").disabled = lapisTerisi === T;
    document.getElementById("btn-penuh").disabled = lapisTerisi === T;
  }

  /* Mengisi satu lapis; mengembalikan lama animasinya (ms) */
  function isiLapis(jedaAwal = 0) {
    const j = lapisTerisi;
    let n = 0;
    for (let k = 0; k < L; k++) {
      for (let i = 0; i < P; i++) {
        buatKubus(i, j, k, jedaAwal + n * JEDA);
        n++;
      }
    }
    lapisTerisi++;
    return jedaAwal + n * JEDA + 450;
  }

  function jalankan(fungsi) {
    if (sibuk || lapisTerisi === T) return;
    sibuk = true;
    const lama = fungsi();
    // angka diperbarui setelah kubus selesai jatuh
    setTimeout(() => {
      perbaruiInfo();
      sibuk = false;
    }, lama);
  }

  document.getElementById("btn-lapis").addEventListener("click", () =>
    jalankan(() => isiLapis())
  );

  document.getElementById("btn-penuh").addEventListener("click", () =>
    jalankan(() => {
      let jeda = 0;
      while (lapisTerisi < T) jeda = isiLapis(jeda) - 450 + 150;
      return jeda + 300;
    })
  );

  document.getElementById("btn-kosong").addEventListener("click", () => {
    if (sibuk) return;
    kubusDibuat.forEach((el) => el.remove());
    kubusDibuat = [];
    lapisTerisi = 0;
    perbaruiInfo();
  });

  perbaruiInfo();
});
