# RME Selayar

RME Selayar adalah aplikasi demo **Rekam Medis Elektronik (RME)** yang berjalan di browser pada komputer Windows. Aplikasi ini memperagakan alur pelayanan dari pendaftaran pasien di Puskesmas Pulau Jampea hingga penerimaan rujukan di RSUD Selayar.

**Gunakan data fiktif saja.** Pemilihan peran, status koneksi, dan pengiriman rujukan merupakan simulasi. Aplikasi belum memiliki autentikasi pengguna, basis data terpusat, atau koneksi ke sistem RSUD.

## Teknologi dan fungsi masing-masing

JavaScript berjalan di dua tempat. Di komputer, Node.js menjalankan server yang menyediakan berkas aplikasi. Di browser, JavaScript mengelola tampilan, memproses formulir, dan menyimpan data demo.

### Tampilan dan interaksi di browser

| Teknologi | Fungsi di RME Selayar |
| --- | --- |
| HTML5 | Menyusun kerangka halaman, termasuk navigasi, area konten, kotak dialog, dan tempat munculnya notifikasi. |
| CSS, Grid, dan Flexbox | Mengatur warna, ukuran teks, jarak, serta susunan panel dan tombol. Aturan `@media` menyesuaikan tata letak dengan lebar layar. |
| SVG | Menggambar ikon seperti logo hati, ikon pasien, dan tombol unduh langsung di halaman tanpa mengambil gambar dari internet. |
| JavaScript | Menjalankan logika pelayanan. Browser memuat `demo.js` terlebih dahulu agar fungsi pembuat data contoh dan kunci penyimpanan tersedia saat `main.js` dijalankan. |
| DOM dan event listener | Menangani klik, pencarian, dan perubahan pilihan. Saat pengguna berpindah menu, JavaScript memperbarui isi halaman tanpa memuat ulang seluruh aplikasi. |
| FormData | Membaca isian formulir agar JavaScript dapat memeriksa dan mengolahnya. Contohnya, saat registrasi, aplikasi memeriksa format dan keunikan NIK fiktif. |

### Penyimpanan, waktu, dan ekspor

| Teknologi | Fungsi di RME Selayar |
| --- | --- |
| Web Storage (`localStorage`) | Menyimpan pasien, kunjungan, rujukan, riwayat aktivitas, dan peran yang dipilih di profil browser. |
| JSON | Mengubah objek JavaScript menjadi teks saat disimpan dengan `JSON.stringify()` dan membacanya kembali dengan `JSON.parse()`. |
| `Intl.DateTimeFormat` | Menampilkan tanggal dan jam pelayanan sesuai zona waktu `Asia/Makassar` (WITA). |
| CSV, `Blob`, dan `URL.createObjectURL()` | Menyusun data menjadi tabel CSV, membuat berkas di memori browser, lalu menyediakan tautan unduh untuk laporan kunjungan dan riwayat aktivitas. |

### Server lokal dan alat pengembangan

| Teknologi | Fungsi di RME Selayar |
| --- | --- |
| Node.js 24.2 atau lebih baru | Menjalankan [server.js](server.js). Modul bawaan `node:http` menerima permintaan browser dan `node:fs/promises` membaca berkas dari folder `app`. |
| Windows Command Script (`.cmd`) | Memulai server dan meminta Windows membuka aplikasi di browser bawaan saat berkas peluncur diklik dua kali. |
| npm | Menjalankan perintah proyek dalam [package.json](package.json) dan memasang paket pengujian sesuai versi di [package-lock.json](package-lock.json). |
| `node:test` dan `node:assert/strict` | Menjalankan rangkaian pengujian dan memeriksa apakah hasilnya sesuai dengan yang diharapkan. |
| Playwright Core | Mengendalikan Chrome untuk membuka menu, membandingkan tangkapan layar, mengisi formulir, serta memeriksa penyimpanan dan unduhan CSV. |

## Contoh alur data saat registrasi

1. Saat halaman dibuka, [main.js](app/main.js) membaca data dari `localStorage`. Jika belum ada data, fungsi `seed()` di [demo.js](app/demo.js) membuat data contoh awal.
2. Saat petugas menyimpan formulir pasien, `formValues()` membaca isian. Aplikasi memeriksa nama, tanggal lahir, dan NIK fiktif sebelum membuat nomor rekam medis.
3. Fungsi `saveChange()` memanggil `log()` untuk mencatat aktivitas, `persist()` untuk menyimpan perubahan, dan `render()` untuk memperbarui tampilan.
4. Saat petugas mendaftarkan kunjungan, aplikasi menghubungkan kunjungan dengan nomor rekam medis pasien. Kunjungan muncul di antrean dengan status **Menunggu**.

## Fungsi sembilan menu

| Menu | Kegunaan |
| --- | --- |
| Dashboard | Melihat ringkasan pelayanan, jumlah kunjungan per poli, dan aktivitas terbaru. |
| Registrasi pasien | Mencari, menambah, mengubah, atau mengarsipkan identitas pasien serta mendaftarkan kunjungan. |
| Antrean layanan | Memantau status kunjungan dan membuka pemeriksaan pasien yang dipilih. |
| Pemeriksaan | Mencatat keluhan, tanda vital, hasil pemeriksaan, tindakan, alergi, dan nama pemeriksa. |
| Rekam medis | Membaca riwayat pemeriksaan di puskesmas atau salinan rujukan yang diterima dalam simulasi RSUD. |
| Rujukan | Membuat rujukan dari kunjungan yang pemeriksaannya sudah selesai dan memantau statusnya. |
| Sinkronisasi | Mencoba pengiriman rujukan, kegagalan pengiriman, dan penyelesaian konflik data secara lokal. |
| Pelaporan | Melihat rekap kunjungan per poli untuk periode yang dipilih dan mengunduhnya sebagai CSV. |
| Riwayat aktivitas | Menelusuri hingga 500 aktivitas terbaru, menyaring berdasarkan peran, dan mengunduh hasilnya sebagai CSV. |

Peran **Admin** dapat membuka seluruh menu. Pilihan **Petugas loket**, **Dokter puskesmas**, **Petugas sinkronisasi**, dan **Dokter RSUD** memperagakan pembagian tugas dengan menampilkan menu yang sesuai.

## Menjalankan aplikasi

1. Klik dua kali **Jalankan RME Selayar.cmd** di folder proyek.
2. Browser akan membuka [RME Selayar](http://127.0.0.1:4173/). Biarkan jendela server terbuka selama aplikasi digunakan.
3. Untuk menghentikan server, tekan **Ctrl+C** di jendela tersebut.

Aplikasi dapat berjalan tanpa internet. Jika browser tidak terbuka otomatis, buka alamat di atas di Chrome atau Edge. Server hanya menerima koneksi dari komputer ini.

### Jika aplikasi tidak terbuka

- Jika browser menampilkan pesan gagal terhubung, jalankan kembali **Jalankan RME Selayar.cmd**. Alamat `http://localhost:4173/` juga mengarah ke `http://127.0.0.1:4173/` agar data tetap berada di satu alamat.
- Jika ingin menjalankan demo tanpa server, buka [app/index.html](app/index.html) langsung dari File Explorer. Data yang disimpan dengan cara ini terpisah dari data di alamat server lokal. Gunakan cara buka yang sama untuk melanjutkan pekerjaan.
- Jika halaman lama masih kosong setelah pembaruan, tekan **Ctrl+F5** untuk memuat ulang halaman.

## Versi web di Vercel

Buka [RME Selayar di Vercel](https://selayar.vercel.app/) untuk mencoba demo tanpa menjalankan server Windows. Gunakan hanya data fiktif.

Konfigurasi [vercel.json](vercel.json) menetapkan folder `app` sebagai direktori publik. Vercel menyajikan HTML, CSS, dan JavaScript langsung tanpa menjalankan `server.js`. Server Node.js tetap digunakan untuk menjalankan aplikasi secara lokal.

Perubahan di cabang `main` memicu deployment melalui integrasi GitHub. Setelah deployment selesai, periksa apakah dashboard dan menu registrasi dapat dibuka. Data pada domain Vercel tersimpan terpisah dari data pada alamat lokal.

## Penyimpanan data

Data demo menggunakan kunci `rme-selayar-v2-demo-1` di `localStorage`. Gunakan browser, profil, dan alamat yang sama untuk melihat data kembali. Data dari file HTML yang dibuka langsung atau dari browser lain tidak disalin otomatis. Menghapus data situs juga menghapus perubahan lokal.

Saat status rujukan berubah menjadi **Terkirim**, fungsi `sendRef()` menyimpan salinan data pasien dan kunjungan di browser yang sama. Komputer lain tidak menerima salinan tersebut.

Untuk mencoba registrasi, gunakan NIK fiktif 16 digit berawalan `0000`, misalnya `0000000000000999`.

## Struktur proyek dan pengembangan

File [index.html](index.html) di folder utama adalah referensi tampilan asli untuk pengujian. Kembangkan aplikasi di folder `app`.

- [app/index.html](app/index.html) memuat struktur halaman.
- [app/styles.css](app/styles.css) mengatur tampilan dan tata letak responsif.
- [app/main.js](app/main.js) menangani menu, formulir, penyimpanan lokal, dan ekspor CSV.
- [app/demo.js](app/demo.js) menyediakan data contoh awal dan kunci penyimpanan.
- [server.js](server.js) menyajikan berkas aplikasi di `127.0.0.1` pada port `4173`.
- [test/app.test.js](test/app.test.js) berisi pengujian tampilan dan alur pelayanan.

Gunakan Node.js 24.2 atau lebih baru. Jalankan `npm.cmd start` dari PowerShell di folder proyek untuk memulai server secara manual. Muat ulang halaman setelah mengubah isi folder `app`.

## Pengujian

Jalankan `npm.cmd test` dengan Chrome terpasang. Pada salinan proyek yang belum memiliki folder `node_modules`, jalankan `npm.cmd ci` sekali untuk memasang Playwright Core. Paket ini hanya diperlukan untuk pengujian.

Pengujian memakai profil browser sementara. Playwright membandingkan tampilan sembilan menu dengan referensi pada ukuran 1440 × 900 dan 390 × 844 piksel, sehingga ada 18 perbandingan tampilan. Pengujian alur pelayanan mencakup registrasi, kunjungan, pemeriksaan, simulasi rujukan, pembacaan data setelah halaman dimuat ulang, dan ekspor laporan CSV.
