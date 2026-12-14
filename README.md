# DIENGSCAPE

Website statis tentang kawasan Lembah Dieng, Malang. Ekstrak ZIP dan buka index.html di browser. Seluruh aset tampilan dan font tersimpan lokal. Tautan Instagram dan Google My Maps membutuhkan internet.

## Deploy ke Vercel

1. Masukkan seluruh isi folder hasil ekstrak ke repositori GitHub. Pastikan file index.html berada di direktori utama bersama folder assets.
2. Impor repositori tersebut sebagai proyek baru di Vercel.
3. Pilih preset Other dan gunakan direktori utama proyek. Tanpa perintah build atau instalasi.
4. Pilih Deploy setelah isi dan izin publikasi diperiksa.

## Mengedit

- index.html, history.html, spots.html, map.html, vision.html dan about.html memuat enam halaman utama.
- pin-1.html sampai pin-5.html adalah kartu lokasi dari peta. spot-1.html hingga spot-5.html adalah halaman detail.
- Urutan lokasi mengikuti halaman Spots. Danau Lembah Dieng, Toko Kopi Cahaya Baru, Open Space, Kolam Renang Lembah Dieng dan Jalanan Rindang.
- Setiap halaman memiliki bagian #canvas untuk desain desktop dan .mobile untuk layar sampai 760 piksel. Perbarui kedua bagian ketika mengubah teks atau gambar.
- layout.css berisi ukuran dan gaya dasar dari Figma. style.css mengatur penyempurnaan desktop dan tata letak HP. app.js mengatur skala dan sorotan titik peta. fonts.css memuat font dari assets. Lisensi font ada di licenses.

## Sebelum publikasi

Desain Figma memuat teks danau yang berulang pada beberapa halaman. Kartu lokasi menggunakan isi Spots. Fasilitas, aktivitas, dan catatan untuk lokasi 2–5 diadaptasi dari keterangan pada kartu dan perlu dikonfirmasi oleh tim. Foto lokasi digunakan kembali untuk bagian observasi ketika foto khusus belum tersedia. Sembilan kotak fasilitas berulang diringkas menjadi tiga. Pengulangan Green landscape pada Vision mengikuti desain asli.

Penanda pada peta mengikuti posisi ilustrasi dalam desain. Peta ini tidak menampilkan GPS langsung. Periksa hak akses Google My Maps dan alamat Instagram. Halaman About menampilkan foto, nama, NIM, dan akun Instagram anggota sesuai desain. Pastikan anggota menyetujui publikasi atau hapus detail tersebut di kedua bagian HTML.

Animasi hover dan beberapa tujuan tautan dibuat berdasarkan label karena data prototipe tidak terbaca lengkap. Font Inconsolata menggantikan Ligconsolata. Desain Figma asli tetap utuh.
