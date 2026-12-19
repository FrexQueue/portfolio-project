# Portofolio statis

Situs HTML, CSS, dan JavaScript tanpa framework atau font eksternal. Semua teks dalam tanda kurung siku adalah placeholder.

## Membuka situs

Buka `index.html` di browser. Halaman lain dapat diakses melalui navigasi.

## Mengisi konten

- `about.html` berisi data diri, profil, pendidikan, keahlian, pengalaman, prestasi, dan kontak.
- Galeri sertifikat di `about.html` menyediakan tiga placeholder berurutan. Ganti `href` dengan file sertifikat untuk pratinjau; PDF dibuka di dalam dialog, sementara gambar ditampilkan terfokus. Ganti juga `src` thumbnail dengan gambar sertifikat jika tersedia.
- `index.html` berisi nama, perkenalan, ringkasan, serta timeline SMP dan SMK. Salin ringkasan dari bagian About ke Beranda setelah mengisinya.
- `projects.html` berisi tiga kartu. Ganti nama, deskripsi, dan alamat gambar pada setiap kartu.
- `projects/proyek-1.html` sampai `projects/proyek-3.html` berisi detail masing-masing proyek. Perbarui juga gambar detail jika diperlukan.
- Footer di setiap halaman menyediakan tautan sosial dan dua tautan website contoh. Ganti URL `username` dan `example.com` dengan tautan milik Anda.
- Gambar contoh berada di `assets/project-placeholder.svg`. Simpan gambar sendiri di folder `assets` lalu ubah atribut `src` dan `alt` sesuai gambar.
- `assets/favicon.svg` berisi ikon huruf P berlatar putih.
- Logo di sisi kiri navigasi memakai ikon dari `assets/favicon.svg` dan nama Portofolio.
- `assets/style.css` mengatur tata letak sederhana dan seimbang. `assets/main.js` menambahkan navigasi kembali ke atas secara halus jika pengaturan gerakan pengguna mengizinkan.
- Gambar yang berdiri sendiri dapat diklik atau difokuskan dengan keyboard untuk dibuka dalam dialog. Klik area gelap atau tombol Tutup untuk menutupnya.

Untuk menambah proyek, salin satu kartu dan satu halaman detail, lalu sesuaikan nama file serta tautannya.

## Publikasi

Unggah seluruh isi folder ini ke direktori publik layanan hosting statis. `index.html` adalah halaman awal. Pertahankan struktur folder `assets` dan `projects`. Tidak diperlukan proses build atau server aplikasi.
