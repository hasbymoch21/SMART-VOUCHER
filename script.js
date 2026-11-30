// 1. Input Data Transaksi
let inputNama = prompt("Masukkan Nama Pelanggan:", "  Budi Santoso  ");
let kelasPelanggan = prompt("Masukkan Kelas Pelanggan:", "XI TKJ 1");
let nomorUrut = prompt("Masukkan Nomor Urut Transaksi:", "001");
let inputVoucher = prompt("Masukkan Jenis Voucher (1 Jam / 3 Jam / 1 Hari / 7 Hari / 30 Hari):", "1 Hari");
let hargaVoucher = Number(prompt("Masukkan Harga Voucher (angka saja):", "10000"));
let jumlahBeli = Number(prompt("Masukkan Jumlah Pembelian:", "3"));
let uangPembayaran = Number(prompt("Masukkan Uang Pembayaran:", "50000"));

// 2. Manipulasi String
let namaBersih = inputNama.trim();
let namaKapital = namaBersih.toUpperCase();
let jumlahKarakterNama = namaBersih.length;
let voucherKecil = inputVoucher.toLowerCase();
let kelasKapital = kelasPelanggan.trim().toUpperCase();
let kodeTransaksi = "SV-" + nomorUrut.trim();

// 3. Perhitungan Aritmatika
const PERSEN_DISKON = 0.05;
const BIAYA_ADMIN = 1000;

let subtotal = hargaVoucher * jumlahBeli;
let diskon = subtotal * PERSEN_DISKON;
let totalPembayaran = subtotal - diskon + BIAYA_ADMIN;
let uangKembalian = uangPembayaran - totalPembayaran;

// 4. Pengecekan Tipe Data
let tipeHarga = typeof hargaVoucher;
let tipeJumlah = typeof jumlahBeli;
let tipeNama = typeof namaKapital;

// 5. Output Lengkap ke Console
console.log("========================================");
console.log("       STRUK TRANSAKSI SMART VOUCHER    ");
console.log("========================================");
console.log("Kode Transaksi   : " + kodeTransaksi);
console.log("Nama Pelanggan   : " + namaKapital + " (" + jumlahKarakterNama + " karakter)");
console.log("Kelas            : " + kelasKapital);
console.log("Jenis Voucher    : " + voucherKecil);
console.log("Harga Satuan     : Rp" + hargaVoucher);
console.log("Jumlah Beli      : " + jumlahBeli);
console.log("----------------------------------------");
console.log("Subtotal         : Rp" + subtotal);
console.log("Diskon (5%)      : Rp" + diskon);
console.log("Biaya Admin      : Rp" + BIAYA_ADMIN);
console.log("Total Pembayaran : Rp" + totalPembayaran);
console.log("Uang Pembayaran  : Rp" + uangPembayaran);
console.log("Uang Kembalian   : Rp" + uangKembalian);
console.log("----------------------------------------");
console.log("Tipe Data Harga  :", tipeHarga);
console.log("Tipe Data Jumlah :", tipeJumlah);
console.log("Tipe Data Nama   :", tipeNama);
console.log("========================================");

// 6. Output ke Tampilan Struk HTML
let elemenStruk = document.getElementById("output-struk");
elemenStruk.innerHTML = `
  <div class="kode-banner">
    <span class="kode-label">NO. TRANSAKSI</span>
    <span class="kode-value">${kodeTransaksi}</span>
  </div>

  <div class="section-title">Identitas Pelanggan</div>
  <div class="row">
    <span>Nama Pelanggan</span>
    <span>${namaKapital} (${jumlahKarakterNama})</span>
  </div>
  <div class="row">
    <span>Kelas</span>
    <span>${kelasKapital}</span>
  </div>

  <hr class="divider">

  <div class="section-title">Rincian Pembelian</div>
  <div class="row">
    <span>Paket Voucher</span>
    <span class="voucher-pill">${voucherKecil}</span>
  </div>
  <div class="row">
    <span>Harga Satuan</span>
    <span>Rp${hargaVoucher}</span>
  </div>
  <div class="row">
    <span>Jumlah</span>
    <span>${jumlahBeli}x</span>
  </div>

  <hr class="divider">

  <div class="row">
    <span>Subtotal</span>
    <span>Rp${subtotal}</span>
  </div>
  <div class="row row-diskon">
    <span>Diskon (5%)</span>
    <span>-Rp${diskon}</span>
  </div>
  <div class="row">
    <span>Biaya Admin</span>
    <span>Rp${BIAYA_ADMIN}</span>
  </div>

  <div class="total-card">
    <span class="label">TOTAL BAYAR</span>
    <span class="amount">Rp${totalPembayaran}</span>
  </div>

  <div class="row">
    <span>Uang Tunai</span>
    <span>Rp${uangPembayaran}</span>
  </div>

  <div class="kembalian-card">
    <span class="label">UANG KEMBALIAN</span>
    <span class="amount">Rp${uangKembalian}</span>
  </div>
`;

