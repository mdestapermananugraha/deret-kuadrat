// ===============================
// DATA SKOR KUIS
// ===============================

let benar = 0;

const sudahBenar = [false, false, false, false, false];
const jumlahSalah = [0, 0, 0, 0, 0];
const pembahasanTerbuka = [false, false, false, false, false];


// ===============================
// UPDATE SKOR
// ===============================

function updateSkor() {
  const skorTxt = document.getElementById("skor-txt");
  const progress = document.getElementById("prog");

  // DIPERBAIKI: dicek dulu agar tidak error kalau elemen belum terbaca
  if (!skorTxt || !progress) return;

  skorTxt.textContent = benar + " / 5";
  progress.style.width = (benar / 5 * 100) + "%";
}


// ===============================
// FEEDBACK JAWABAN
// ===============================

function tampilFeedback(n, ok) {
  const fb = document.getElementById("fb" + n);

  // DIPERBAIKI: mencegah error jika id feedback tidak ditemukan
  if (!fb) return;

  fb.className = "feedback " + (ok ? "fb-benar" : "fb-salah");

  if (ok) {
    fb.innerHTML = "✅ Benar!";
  } else {
    if (jumlahSalah[n - 1] < 2) {
      fb.innerHTML =
        "❌ Belum tepat. Kamu sudah salah " +
        jumlahSalah[n - 1] +
        " kali. Pembahasan terbuka setelah salah 2 kali.";
    } else {
      fb.innerHTML = "❌ Belum tepat. Pembahasan sudah bisa dibuka.";
    }
  }

  fb.style.display = "flex";
}


// ===============================
// BUKA AKSES PEMBAHASAN
// ===============================

function bukaAksesPembahasan(n) {
  const btn = document.getElementById("btnKunci" + n);

  // DIPERBAIKI: mencegah error kalau tombol pembahasan tidak ditemukan
  if (!btn) return;

  pembahasanTerbuka[n - 1] = true;

  btn.disabled = false;
  btn.classList.remove("terkunci");
  btn.classList.add("terbuka");
  btn.textContent = "lihat pembahasan";
}


// ===============================
// CEK JAWABAN KUIS
// ===============================

function cek(n, kunci) {
  const input = document.getElementById("j" + n);

  // DIPERBAIKI: mencegah error kalau input jawaban tidak ditemukan
  if (!input) return;

  const val = Number(input.value);

  if (input.value.trim() === "") {
    const fb = document.getElementById("fb" + n);

    if (fb) {
      fb.className = "feedback fb-salah";
      fb.innerHTML = "⚠️ Isi jawaban dulu sebelum diperiksa.";
      fb.style.display = "flex";
    }

    return;
  }

  const ok = val === kunci;

  if (ok) {
    if (!sudahBenar[n - 1]) {
      sudahBenar[n - 1] = true;
      benar++;
      updateSkor();
    }

    tampilFeedback(n, true);
    return;
  }

  // Jika jawaban salah
  if (sudahBenar[n - 1]) {
    sudahBenar[n - 1] = false;
    benar--;
    updateSkor();
  }

  jumlahSalah[n - 1]++;

  if (jumlahSalah[n - 1] >= 2 && !pembahasanTerbuka[n - 1]) {
    bukaAksesPembahasan(n);
  }

  tampilFeedback(n, false);
}


// ===============================
// LIHAT / TUTUP PEMBAHASAN
// ===============================

function lihatKunci(n) {
  if (!pembahasanTerbuka[n - 1]) {
    return;
  }

  const kunciBox = document.getElementById("kunci" + n);
  const btn = document.getElementById("btnKunci" + n);

  // DIPERBAIKI: mencegah error jika elemen tidak ditemukan
  if (!kunciBox || !btn) return;

  const sedangTampil = kunciBox.style.display === "block";

  kunciBox.style.display = sedangTampil ? "none" : "block";
  btn.textContent = sedangTampil ? "lihat pembahasan" : "tutup pembahasan";
}


// ===============================
// KALKULATOR DERET KUADRAT
// ===============================

function hitungDeret() {
  const nInput = document.getElementById("nilaiN");
  const hasil = document.getElementById("hasilKalkulator");

  // DIPERBAIKI: mencegah error jika elemen kalkulator tidak ditemukan
  if (!nInput || !hasil) return;

  const n = parseInt(nInput.value);

  if (isNaN(n) || n <= 0) {
    hasil.innerHTML = "⚠️ Masukkan nilai n yang benar. Nilai n harus lebih dari 0.";
    return;
  }

  const jumlah = (n * (n + 1) * (2 * n + 1)) / 6;

  let deret = "";

  for (let i = 1; i <= n; i++) {
    deret += i + "²";

    if (i < n) {
      deret += " + ";
    }
  }

  hasil.innerHTML = `
    <strong>Deret:</strong><br>
    ${deret}<br><br>

    <strong>Rumus:</strong><br>
    S<sub>n</sub> = n(n + 1)(2n + 1) / 6<br><br>

    <strong>Substitusi:</strong><br>
    S<sub>${n}</sub> = ${n}(${n} + 1)(2(${n}) + 1) / 6<br>
    S<sub>${n}</sub> = ${n} × ${n + 1} × ${2 * n + 1} / 6<br><br>

    <strong>Hasil:</strong><br>
    S<sub>${n}</sub> = <strong>${jumlah}</strong>
  `;
}


// ===============================
// FITUR TANYA MATERI DERET KUADRAT
// ===============================

function cariNDariJumlahDeretKuadrat(teks) {
  teks = teks.toLowerCase();

  // Ambil angka setelah tanda =
  const cocokJumlah = teks.match(/=\s*(\d+)/);

  // Cek apakah soal meminta mencari n
  const mintaN =
    teks.includes("carilah n") ||
    teks.includes("tentukan n") ||
    teks.includes("nilai n") ||
    teks.includes("mencari n");

  if (!cocokJumlah || !mintaN) {
    return null;
  }

  const target = parseInt(cocokJumlah[1]);

  for (let n = 1; n <= 1000; n++) {
    const jumlah = (n * (n + 1) * (2 * n + 1)) / 6;

    if (jumlah === target) {
      return `
✅ Soal yang terbaca:
Mencari nilai n dari jumlah deret kuadrat.

Diketahui:
1² + 2² + 3² + ⋯ + n² = ${target}

Rumus:
Sₙ = n(n + 1)(2n + 1) / 6

Dicoba:
n = ${n}

Perhitungan:
${n} × ${n + 1} × ${2 * n + 1} / 6 = ${target}

Jawaban:
Nilai n adalah ${n}.
      `;
    }
  }

  return `
✅ Soal yang terbaca:
Mencari nilai n dari jumlah deret kuadrat.

Diketahui:
1² + 2² + 3² + ⋯ + n² = ${target}

Jawaban:
Nilai n tidak ditemukan sampai batas maksimal n = 1000.
  `;
}

const BATAS_N = 1000;

function jawabPertanyaan() {
  const inputEl = document.getElementById("pertanyaan");
  const hasil = document.getElementById("hasilTanyaDeret");

  if (!inputEl || !hasil) return;

  const inputAsli = inputEl.value.trim();

  if (inputAsli === "") {
    hasil.innerHTML = `
      <h3>⚠️ Pertanyaan masih kosong</h3>
      <p>Silakan masukkan soal deret kuadrat terlebih dahulu.</p>
    `;
    return;
  }

  const soal = normalisasiSoal(inputAsli);
  const soalRapat = soal.replace(/\s+/g, "");

  // 1. Format: Mencari n dari jumlah deret kuadrat
  // Contoh:
  // Jumlah 1² + 2² + ... + n² adalah 385. Tentukan n.
  // Mencari n dari jumlah deret kuadrat 385
  const polaCariN =
  soal.match(/1\^2\s*\+\s*2\^2\s*\+\s*3\^2\s*\+\s*\.\.\.\s*\+\s*n\^2\s*(?:=|adalah)\s*(\d+)/) ||
  soal.match(/1\^2\s*\+\s*2\^2\s*\+\s*\.\.\.\s*\+\s*n\^2\s*(?:=|adalah)\s*(\d+)/) ||
  soalRapat.match(/1\^2\+2\^2\+3\^2\+\.\.\.\+n\^2=(\d+)/) ||
  soalRapat.match(/1\^2\+2\^2\+\.\.\.\+n\^2=(\d+)/) ||
  soalRapat.match(/1\^2\+2\^2\+3\^2\+\.\.\.\+n2=(\d+)/) ||
  soalRapat.match(/1\^2\+2\^2\+\.\.\.\+n2=(\d+)/) ||
  soal.match(/(?:jumlah|total).*?(?:adalah|=)\s*(\d+).*?(?:tentukan|cari|mencari|carilah)\s*n/) ||
  soal.match(/(?:mencari|cari|tentukan|carilah)\s*n.*?(?:jumlah|total).*?(\d+)\s*$/) ||
  soal.match(/=\s*(\d+).*?(?:carilah|cari|tentukan)\s*n/);

  if (polaCariN) {
    const target = parseInt(polaCariN[1]);
    const nKetemu = cariNDariJumlah(target);

    if (nKetemu !== null) {
      hasil.innerHTML = `
        <h3>✅ Soal yang terbaca:</h3>
        <p>Mencari nilai n dari jumlah deret kuadrat.</p>

        <h3>Diketahui:</h3>
        <p>1² + 2² + 3² + ... + n² = <b>${target}</b></p>

        <h3>Pengecekan:</h3>
        <p>1² + 2² + 3² + ... + ${nKetemu}² = <b>${target}</b></p>

        <h3>Jawaban:</h3>
        <p>Nilai n adalah <b>${nKetemu}</b>.</p>
      `;
    } else {
      hasil.innerHTML = `
        <h3>⚠️ Nilai n tidak ditemukan</h3>
        <p>Tidak ada nilai n dari 1 sampai ${BATAS_N} yang menghasilkan jumlah <b>${target}</b>.</p>
      `;
    }

    return;
  }

  // 2. Format: Deret kuadrat dari a sampai b
  // Contoh: deret kuadrat dari 3 sampai 10
  const polaRentang =
    soal.match(/(?:deret\s*)?\^2\s*dari\s*(\d+)\s*(?:sampai|hingga|ke)\s*(\d+)/) ||
    soal.match(/(?:deret\s*)?kuadrat\s*dari\s*(\d+)\s*(?:sampai|hingga|ke)\s*(\d+)/) ||
    soal.match(/dari\s*(\d+)\s*(?:sampai|hingga|ke)\s*(\d+)/);

  if (polaRentang) {
    const a = parseInt(polaRentang[1]);
    const b = parseInt(polaRentang[2]);

    if (!cekBatas(hasil, a) || !cekBatas(hasil, b)) return;

    if (a > b) {
      hasil.innerHTML = `
        <h3>⚠️ Format kurang tepat</h3>
        <p>Angka awal tidak boleh lebih besar dari angka akhir.</p>
        <p>Contoh benar: <b>deret kuadrat dari 3 sampai 8</b></p>
      `;
      return;
    }

    const total = jumlahKuadratRentang(a, b);
    hasil.innerHTML = tampilRentangKuadrat(a, b, total);
    return;
  }
  // 2b. Format: total hingga suku ke-n
// Contoh: Sebuah pola berbentuk persegi bertambah mengikuti jumlah kuadrat bilangan. Hitung total hingga suku ke-75.
const polaTotalSuku =
  soal.match(/(?:total|jumlah|hitung).*?(?:hingga|sampai)\s*suku\s*ke[-\s]*(\d+)/) ||
  soal.match(/(?:hingga|sampai)\s*suku\s*ke[-\s]*(\d+)/);

if (polaTotalSuku) {
  const n = parseInt(polaTotalSuku[1]);

  if (!cekBatas(hasil, n)) return;

  const jumlah = rumusDeretKuadrat(n);

  hasil.innerHTML = `
    <h3>✅ Soal cerita terbaca:</h3>
    <p>Soal menanyakan total deret kuadrat hingga suku ke-${n}.</p>

    <h3>Bentuk deret:</h3>
    <p>1² + 2² + 3² + ... + ${n}²</p>

    <h3>Rumus:</h3>
    <p>S<sub>n</sub> = n(n + 1)(2n + 1) / 6</p>

    <h3>Perhitungan:</h3>
    <p>S<sub>${n}</sub> = ${n}(${n} + 1)(2 × ${n} + 1) / 6</p>
    <p>S<sub>${n}</sub> = ${n} × ${n + 1} × ${2 * n + 1} / 6</p>
    <p>S<sub>${n}</sub> = <b>${jumlah}</b></p>

    <h3>Jawaban:</h3>
    <p>Total deret kuadrat hingga suku ke-${n} adalah <b>${jumlah}</b>.</p>
  `;
  return;
}

  // 3. Format: Suku ke-n deret kuadrat
  // Contoh: suku ke-7 deret kuadrat
  const polaSuku = soal.match(/suku\s*ke[-\s]*(\d+)/);

  if (polaSuku) {
    const n = parseInt(polaSuku[1]);

    if (!cekBatas(hasil, n)) return;

    const nilai = n * n;

    hasil.innerHTML = `
      <h3>✅ Soal yang terbaca:</h3>
      <p>Menentukan suku ke-${n} dari deret kuadrat.</p>

      <h3>Rumus:</h3>
      <p>U<sub>n</sub> = n²</p>

      <h3>Perhitungan:</h3>
      <p>U<sub>${n}</sub> = ${n}² = ${n} × ${n} = <b>${nilai}</b></p>

      <h3>Jawaban:</h3>
      <p>Suku ke-${n} deret kuadrat adalah <b>${nilai}</b>.</p>
    `;
    return;
  }

  // 4. Format: Total pola kuadrat sampai hari ke-n
  // Contoh: total pola kuadrat sampai hari ke-20
  const polaHari =
    soal.match(/(?:total|jumlah).*?(?:pola\s*)?\^2.*?hari\s*ke[-\s]*(\d+)/) ||
    soal.match(/(?:hingga|sampai)\s*hari\s*ke[-\s]*(\d+)/) ||
    soal.match(/(?:total|jumlah).*?(?:pola\s*)?kuadrat.*?hari\s*ke[-\s]*(\d+)/) ||
    soal.match(/(?:total|jumlah).*?sampai\s*hari\s*ke[-\s]*(\d+)/) ||
    soal.match(/selama\s*(\d+)\s*hari/);

  if (polaHari) {
    const n = parseInt(polaHari[1]);

    if (!cekBatas(hasil, n)) return;

    const jumlah = rumusDeretKuadrat(n);

    hasil.innerHTML = `
      <h3>✅ Soal cerita terbaca:</h3>
      <p>Soal menanyakan total pola kuadrat sampai hari ke-${n}.</p>

      <h3>Bentuk deret:</h3>
      <p>1² + 2² + 3² + ... + ${n}²</p>

      <h3>Rumus:</h3>
      <p>S<sub>n</sub> = n(n + 1)(2n + 1) / 6</p>

      <h3>Perhitungan:</h3>
      <p>S<sub>${n}</sub> = ${n}(${n} + 1)(2 × ${n} + 1) / 6</p>
      <p>S<sub>${n}</sub> = ${n} × ${n + 1} × ${2 * n + 1} / 6</p>
      <p>S<sub>${n}</sub> = <b>${jumlah}</b></p>

      <h3>Jawaban:</h3>
      <p>Total pola kuadrat sampai hari ke-${n} adalah <b>${jumlah}</b>.</p>
    `;
    return;
  }

  // 5. Format utama: 1² + 2² + ... + n²
  // Bisa membaca:
  // 1² + 2² + ... + 15²
  // 1^2 + 2^2 + ... + 15^2
  // 12 + 22 + 32 + ... + 152
  // input berantakan dari HP:
  // 1
  // 2
  // +2
  // 2
  // +3
  // 2
  // +⋯+15
  // 2
  const polaDariSatu =
    soalRapat.match(/1\^2\+2\^2(?:\+3\^2)?\+\.\.\.\+(\d+)\^2/) ||
    soalRapat.match(/1\^2\+2\^2(?:\+3\^2)?\+⋯\+(\d+)\^2/) ||
    soalRapat.match(/12\+22(?:\+32)?\+\.\.\.\+(\d+)2/) ||
    soalRapat.match(/12\+22(?:\+32)?\+⋯\+(\d+)2/);

  if (polaDariSatu) {
    const n = parseInt(polaDariSatu[1]);

    if (!cekBatas(hasil, n)) return;

    const jumlah = rumusDeretKuadrat(n);
    hasil.innerHTML = tampilJumlahDariSatu(n, jumlah);
    return;
  }

  // 6. Format S-n
  // Contoh: S15, S 15, hitung S100
  const polaSn = soal.match(/\bs\s*[-_]?(\d+)\b/);

  if (polaSn) {
    const n = parseInt(polaSn[1]);

    if (!cekBatas(hasil, n)) return;

    const jumlah = rumusDeretKuadrat(n);
    hasil.innerHTML = tampilJumlahDariSatu(n, jumlah);
    return;
  }

  // 7. Format n = angka
  // Contoh: n = 15
  const polaN = soal.match(/\bn\s*=\s*(\d+)/);

  if (polaN) {
    const n = parseInt(polaN[1]);

    if (!cekBatas(hasil, n)) return;

    const jumlah = rumusDeretKuadrat(n);
    hasil.innerHTML = tampilJumlahDariSatu(n, jumlah);
    return;
  }

  // Format rentang dengan titik-titik:
// Contoh:
// 100² + 101² + ... + 150²
// 100^2 + 101^2 + ⋯ + 150^2
// Input dari HP/Word:
// 100
// 2
// +101
// 2
// +⋯+150
// 2
const polaRentangTitik =
  soalRapat.match(/(\d+)\^2\+(\d+)\^2\+\.\.\.\+(\d+)\^2/) ||
  soalRapat.match(/(\d+)\^2\+(\d+)\^2\+⋯\+(\d+)\^2/);

if (polaRentangTitik) {
  const a = parseInt(polaRentangTitik[1]);
  const angkaKedua = parseInt(polaRentangTitik[2]);
  const b = parseInt(polaRentangTitik[3]);

  if (!cekBatas(hasil, a) || !cekBatas(hasil, b)) return;

  if (a > b) {
    hasil.innerHTML = `
      <h3>⚠️ Format kurang tepat</h3>
      <p>Angka awal tidak boleh lebih besar dari angka akhir.</p>
      <p>Contoh benar: <b>100² + 101² + ... + 150²</b></p>
    `;
    return;
  }

  if (angkaKedua !== a + 1) {
    hasil.innerHTML = `
      <h3>⚠️ Pola deret kurang tepat</h3>
      <p>Setelah ${a}² seharusnya ${a + 1}² jika deretnya berurutan.</p>
      <p>Contoh benar: <b>${a}² + ${a + 1}² + ... + ${b}²</b></p>
    `;
    return;
  }

  const total = jumlahKuadratRentang(a, b);

  hasil.innerHTML = `
    <h3>✅ Soal yang terbaca:</h3>
    <p>Deret kuadrat dari ${a} sampai ${b}.</p>

    <h3>Bentuk deret:</h3>
    <p>${a}² + ${a + 1}² + ${a + 2}² + ... + ${b}²</p>

    <h3>Rumus:</h3>
    <p>S<sub>${a}-${b}</sub> = S<sub>${b}</sub> - S<sub>${a - 1}</sub></p>

    <h3>Perhitungan:</h3>
    <p>S<sub>${b}</sub> = ${b}(${b} + 1)(2 × ${b} + 1) / 6</p>
    <p>S<sub>${a - 1}</sub> = ${a - 1}(${a - 1} + 1)(2 × ${a - 1} + 1) / 6</p>
    <p>Jumlah = <b>${total}</b></p>

    <h3>Jawaban:</h3>
    <p>Total deret kuadrat dari ${a} sampai ${b} adalah <b>${total}</b>.</p>
  `;
  return;
}
  // 8. Format angka kuadrat langsung
  // Contoh: 3² + 4² + 5²
  const daftarKuadrat = soalRapat.match(/\d+\^2/g);

  if (daftarKuadrat && daftarKuadrat.length >= 2) {
    const angka = daftarKuadrat.map(item => parseInt(item.replace("^2", "")));

    if (angka.some(n => n > BATAS_N)) {
      tampilMaksimalN(hasil);
      return;
    }

    const total = angka.reduce((sum, n) => sum + n * n, 0);
    const deret = angka.map(n => `${n}²`).join(" + ");
    const hitung = angka.map(n => n * n).join(" + ");

    hasil.innerHTML = `
      <h3>✅ Soal yang terbaca:</h3>
      <p>Menghitung jumlah kuadrat dari beberapa angka.</p>

      <h3>Deret:</h3>
      <p>${deret}</p>

      <h3>Perhitungan:</h3>
      <p>${hitung} = <b>${total}</b></p>

      <h3>Jawaban:</h3>
      <p>Hasilnya adalah <b>${total}</b>.</p>
    `;
    return;
  }

  hasil.innerHTML = `
    <h3>⚠️ Soal belum dikenali</h3>
    <p>Soal yang kamu masukkan:</p>
    <p><b>${escapeHTML(inputAsli)}</b></p>

    <p>Gunakan salah satu format berikut:</p>
    <ol>
      <li>Hitung 1² + 2² + ... + 15²</li>
      <li>Deret kuadrat dari 3 sampai 10</li>
      <li>Suku ke-7 deret kuadrat</li>
      <li>Total pola kuadrat sampai hari ke-20</li>
      <li>Jumlah 1² + 2² + ... + n² adalah 385. Tentukan n.</li>
      <li>Tentukan S15</li>
      <li>Hitung jumlah: 12 + 22 + 32 + ⋯ + 152</li>
    </ol>

    <p><b>Maksimal n = ${BATAS_N}</b></p>
  `;
}


// ===============================
// NORMALISASI INPUT PENGGUNA
// ===============================

function normalisasiSoal(teks) {
  let hasil = teks.toLowerCase();

  hasil = hasil
    .replaceAll("²", "^2")
    .replaceAll("₂", "2")
    .replaceAll("…", "...")
    .replaceAll("⋯", "...")
    .replaceAll("pangkat dua", "^2")
    .replaceAll("pangkat 2", "^2")
    .replaceAll("persegi", "^2");

  // Jangan ganti kata "kuadrat" di kalimat menjadi ^2
  // karena bisa bikin kalimat jadi aneh.
  // Jadi bagian replaceAll("kuadrat", "^2") dihapus.

  // Ubah angka yang turun baris:
  // 1
  // 2
  // menjadi 1^2
  hasil = hasil.replace(/(\d+)\s+2\b/g, "$1^2");

  // Ubah n yang turun baris:
  // n
  // 2
  // menjadi n^2
  hasil = hasil.replace(/\bn\s+2\b/g, "n^2");

  // Rapikan simbol pangkat
  hasil = hasil.replace(/(\d+)\s*\^\s*2/g, "$1^2");
  hasil = hasil.replace(/\bn\s*\^\s*2/g, "n^2");

  // Rapikan plus
  hasil = hasil.replace(/\s*\+\s*/g, " + ");

  return hasil;
}

// ===============================
// RUMUS DAN PERHITUNGAN
// ===============================

function rumusDeretKuadrat(n) {
  return (n * (n + 1) * (2 * n + 1)) / 6;
}

function jumlahKuadratRentang(a, b) {
  let total = 0;

  for (let i = a; i <= b; i++) {
    total += i * i;
  }

  return total;
}

function cariNDariJumlah(target) {
  for (let n = 1; n <= BATAS_N; n++) {
    if (rumusDeretKuadrat(n) === target) {
      return n;
    }
  }

  return null;
}

function cekBatas(hasil, n) {
  if (isNaN(n) || n <= 0) {
    hasil.innerHTML = `
      <h3>⚠️ Angka tidak valid</h3>
      <p>Nilai n harus berupa bilangan bulat positif.</p>
    `;
    return false;
  }

  if (n > BATAS_N) {
    tampilMaksimalN(hasil);
    return false;
  }

  return true;
}


// ===============================
// TAMPILAN HASIL
// ===============================

function tampilMaksimalN(hasil) {
  hasil.innerHTML = `
    <h3>⚠️ Melebihi batas</h3>
    <p>Program ini hanya menerima nilai n maksimal <b>${BATAS_N}</b>.</p>
  `;
}

function tampilJumlahDariSatu(n, jumlah) {
  return `
    <h3>✅ Soal yang terbaca:</h3>
    <p>Deret kuadrat dari 1 sampai ${n}.</p>

    <h3>Bentuk deret:</h3>
    <p>1² + 2² + 3² + ... + ${n}²</p>

    <h3>Rumus:</h3>
    <p>S<sub>n</sub> = n(n + 1)(2n + 1) / 6</p>

    <h3>Perhitungan:</h3>
    <p>S<sub>${n}</sub> = ${n}(${n} + 1)(2 × ${n} + 1) / 6</p>
    <p>S<sub>${n}</sub> = ${n} × ${n + 1} × ${2 * n + 1} / 6</p>
    <p>S<sub>${n}</sub> = <b>${jumlah}</b></p>

    <h3>Jawaban:</h3>
    <p>Total deret kuadrat dari 1 sampai ${n} adalah <b>${jumlah}</b>.</p>
  `;
}

function tampilRentangKuadrat(a, b, total) {
  let deret = "";
  let hitung = "";

  for (let i = a; i <= b; i++) {
    deret += `${i}²`;
    hitung += `${i * i}`;

    if (i < b) {
      deret += " + ";
      hitung += " + ";
    }
  }

  return `
    <h3>✅ Soal yang terbaca:</h3>
    <p>Deret kuadrat dari ${a} sampai ${b}.</p>

    <h3>Bentuk deret:</h3>
    <p>${deret}</p>

    <h3>Perhitungan:</h3>
    <p>${hitung} = <b>${total}</b></p>

    <h3>Jawaban:</h3>
    <p>Total deret kuadrat dari ${a} sampai ${b} adalah <b>${total}</b>.</p>
  `;
}

function escapeHTML(teks) {
  return teks
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// ===============================
// AMBIL NILAI N DARI PERTANYAAN
// ===============================

function ambilNilaiN(teks) {
  const polaN = [
    /n\s*=\s*(\d+)/,
    /sampai\s+hari\s+ke[-\s]?(\d+)/,
    /hari\s+ke[-\s]?(\d+)/,
    /selama\s+(\d+)\s+hari/,
    /sampai\s+(\d+)/,
    /hingga\s+(\d+)/,
    /ke[-\s]?(\d+)/,
    /\.\.\.\s*\+\s*(\d+)/,
    /sampai\s+n\s*=\s*(\d+)/
  ];

  for (let i = 0; i < polaN.length; i++) {
    const cocok = teks.match(polaN[i]);

    if (cocok) {
      return parseInt(cocok[1]);
    }
  }

  const semuaAngka = teks.match(/\d+/g);

  if (semuaAngka && semuaAngka.length > 0) {
    return parseInt(semuaAngka[semuaAngka.length - 1]);
  }

  return null;
}


// ===============================
// AMBIL NILAI PANGKAT DARI PERTANYAAN
// ===============================

function ambilNilaiPangkat(teks) {
  if (teks.includes("²")) return 2;
  if (teks.includes("³")) return 3;
  if (teks.includes("⁴")) return 4;
  if (teks.includes("⁵")) return 5;

  const polaPangkat = [
    /\^(\d+)/,
    /pangkat\s+(\d+)/
  ];

  for (let i = 0; i < polaPangkat.length; i++) {
    const cocok = teks.match(polaPangkat[i]);

    if (cocok) {
      return parseInt(cocok[1]);
    }
  }

  if (teks.includes("kuadrat")) return 2;
  if (teks.includes("persegi")) return 2;
  if (teks.includes("kubik")) return 3;

  return null;
}


// ===============================
// HITUNG JUMLAH PANGKAT
// ===============================

function hitungJumlahPangkat(n, pangkat) {
  let total = 0;

  for (let i = 1; i <= n; i++) {
    total += Math.pow(i, pangkat);
  }

  return total;
}


// ===============================
// BUAT TAMPILAN DERET
// ===============================

function buatTampilanDeret(n, pangkat) {
  let deret = "";

  for (let i = 1; i <= n; i++) {
    deret += i + "<sup>" + pangkat + "</sup>";

    if (i < n) {
      deret += " + ";
    }
  }

  return deret;
}


// ===============================
// BUAT TAMPILAN PERHITUNGAN
// ===============================

function buatTampilanPerhitungan(n, pangkat) {
  let teks = "";
  let total = 0;

  for (let i = 1; i <= n; i++) {
    const nilai = Math.pow(i, pangkat);
    total += nilai;

    teks += nilai;

    if (i < n) {
      teks += " + ";
    }
  }

  teks += " = <strong>" + total + "</strong>";

  return teks;
}