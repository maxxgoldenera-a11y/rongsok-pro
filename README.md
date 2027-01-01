# RongsokPro

Aplikasi pengelolaan rongsok dan sampah berbasis browser dalam bahasa Indonesia.

## Menjalankan

Buka `index.html` di browser atau publikasikan direktori ini melalui GitHub Pages. Letakkan `catalog.js`, `operations.js`, dan `operations.css` bersama `index.html`. Akun awal perangkat adalah **admin** dengan kata sandi **admin123**. Ganti melalui Pengaturan setelah masuk.

## Modul operasional

- **Katalog & Harga** menyediakan lebih dari 80 jenis material dengan satuan, harga beli, harga jual, dan tanggal pembaruan. Harga bawaan adalah contoh untuk pengisian awal. Perbarui berdasarkan kualitas dan penawaran di wilayah Anda. Harga nol berarti belum ditetapkan.
- **Stok & Persediaan** menampilkan saldo tiap material berdasarkan riwayat transaksi. Gunakan Stok masuk untuk saldo awal dan koreksi yang menambah stok.
- **Transaksi Rongsok** mencatat pembelian, penjualan, stok masuk/keluar, jasa angkut, dan biaya pengolahan. Harga transaksi dapat disesuaikan tanpa mengubah katalog. Sistem memeriksa saldo stok menurut tanggal dan urutan pencatatan.
- **Pemulung & Mitra** menyimpan kontak pemulung, pengepul, pemasok, pembeli, dan mitra jasa. Pilih mitra pada transaksi untuk menghubungkan riwayatnya.
- **Pembayaran** mencatat pembayaran penuh atau sebagian. Pembayaran masuk dan keluar ditampilkan dalam laporan arus kas. Sisa transaksi tampil sebagai piutang atau utang pada dashboard.
- Modul lama untuk administrasi, armada, penggajian, dokumen, dan laporan tetap tersedia.

## Penyimpanan dan cadangan

Data disimpan di localStorage browser pada perangkat dan alamat situs yang digunakan. Ekspor JSON secara berkala melalui Pengaturan untuk memindahkan atau memulihkan data. Ekspor Excel mencakup modul operasional dan administrasi. Fitur Excel memerlukan pustaka XLSX yang dimuat dari internet. Impor mengganti data perangkat setelah konfirmasi.

Login lokal ini ditujukan untuk penggunaan perangkat pribadi. Data dan kredensial lokal dapat diakses melalui penyimpanan browser. Untuk penggunaan bersama, akses dari beberapa perangkat, atau data sensitif, diperlukan layanan server dengan autentikasi, otorisasi, basis data terpusat, dan cadangan terkelola. Penghapusan data browser dapat menghapus data aplikasi.

Material yang memerlukan pengelola berizin dicantumkan untuk identifikasi administratif. Pastikan pengelolaan dan pengangkutan mengikuti ketentuan setempat.
