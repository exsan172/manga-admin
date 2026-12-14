# SUMI / 墨 — Admin Manga

Template admin statis berbahasa Indonesia dengan Bootstrap 5: garis tinta tebal, panel monokrom, halftone, font lokal, dan ilustrasi manga SVG orisinal. Seluruh aset runtime tersedia lokal. Tidak perlu npm, build, CDN, atau koneksi internet.

## Membuka template

Buka `index.html` langsung dengan browser modern, atau gunakan preview statis lokal. Semua tautan memakai jalur relatif sehingga folder dapat dipindah utuh. Di Orchestrator: `ao preview index.html`. Tidak perlu menyalakan server aplikasi. Jika browser membatasi clipboard atau localStorage pada `file://`, gunakan preview HTTP lokal. Jangan membuka dokumentasi dengan memindahkan file HTML keluar dari struktur folder.

## Inventaris halaman

| Berkas | Isi |
| --- | --- |
| `index.html` | Dashboard, statistik demo, grafik SVG dengan kontrol Minggu/Bulan, aktivitas, modal |
| `login.html` | Validasi masuk dan lihat/sembunyikan kata sandi |
| `forgot-password.html` | Simulasi permintaan pemulihan; tautan ke demo reset |
| `reset-password.html` | Validasi panjang dan kecocokan kata sandi baru |
| `register.html` | Pendaftaran demo dengan konfirmasi kata sandi dan persetujuan |
| `tables.html` | 15 manga contoh, DataTables asli: cari, sort, pagination, panjang halaman |
| `forms.html` | Formulir editorial, genre, bab, sinopsis, status, pemilih sampul, validasi |
| `docs/buttons.html` | Tombol utama, sekunder, nonaktif |
| `docs/alerts-toasts.html` | Alert yang dapat ditutup/dipulihkan dan toast |
| `docs/cards.html` | Kartu dengan ilustrasi dan aksi |
| `docs/forms.html` | Demo validasi formulir |
| `docs/tables.html` | Demo DataTables lengkap |
| `docs/modals.html` | Modal konfirmasi, Escape dan focus trap |
| `docs/navigation.html` | Breadcrumb, tab Bootstrap, panduan sidebar mobile |

Masing-masing halaman dokumentasi memiliki penjelasan, demo langsung, dan snippet HTML yang dapat disalin. Snippet menggunakan gaya dan handler bersama; muat dependensi di bawah. Untuk toast, sediakan markup `#appToast` seperti di halaman contoh. Gunakan ID unik ketika menggandakan demo. Pada snippet kartu dari folder docs, sesuaikan `../assets/` dengan lokasi halaman tujuan.

## Struktur

```text
index.html, login.html, forgot-password.html,
reset-password.html, register.html, tables.html, forms.html
docs/                        # tujuh referensi komponen
assets/
  css/
    tokens.css               # warna/variabel kedua tema, @font-face
    layout.css               # shell, sidebar, auth, breakpoint
    components/              # buttons, cards, forms, feedback, modals, tables, docs, navigation
    dashboard.css            # hero, statistik, grafik, aktivitas
    vendor/                  # Bootstrap CSS, DataTables CSS, lisensi
  js/
    theme.js                 # tema awal dan penyimpanan preferensi
    components.js            # toast, copy, sidebar, pemulihan alert
    forms.js                 # validasi, konfirmasi sandi, tombol lihat
    tables.js                # konfigurasi DataTables dan bahasa Indonesia
    dashboard.js             # kontrol periode grafik demo
    vendor/                  # Bootstrap bundle, jQuery, DataTables, lisensi
  image/                     # manga-artist.svg, favicon.svg; ilustrasi asli
  font/                      # Barlow Condensed 700 WOFF2 + OFL
LICENSE                      # MIT untuk kode dan ilustrasi template
```

## Memakai komponen

Muat `assets/js/theme.js` di `<head>` sebelum stylesheet. Urutan CSS: Bootstrap, DataTables (jika dipakai), tokens, layout, seluruh stylesheet components/, dashboard. Di akhir body muat jQuery, Bootstrap bundle, DataTables, components, forms, tables, dashboard. Halaman lengkap menyertakan seluruh berkas ini untuk konsistensi; boleh hilangkan DataTables/jQuery/tables.js pada halaman tanpa tabel interaktif.

- Tema: tombol `data-theme-toggle` mengubah `data-bs-theme` pada `<html>`. Kunci localStorage adalah `sumi-theme`, nilainya `light` atau `dark`. Berlaku pada dashboard, auth, dan semua docs. Default terang. Jika storage diblokir browser, perubahan tetap bekerja untuk halaman aktif, tetapi tidak persisten. Untuk reset preferensi, hapus kunci tersebut lewat pengaturan situs browser.
- Tombol toast: `data-toast="Pesan"`, membutuhkan `#appToast` dan `components.js`.
- Salin: `data-copy="id-code"` pada tombol dengan target `<code id="id-code">`. Clipboard API dipakai pada secure context, dengan fallback salin seleksi pada browser yang mendukung. Jika keduanya diblokir, UI meminta salin manual secara jelas.
- Form: `data-demo-form="editor"` atau `"auth"`, `novalidate`, `.feedback-region`, serta constraint HTML (`required`, `minlength`, `min`, dll.). JavaScript mencegah submit, memeriksa constraint, memfokuskan kolom salah, dan mengumumkan hasil lewat live region. Kata sandi konfirmasi memakai `name="confirm"` dan password memakai `name="password"`.
- Tabel: `data-datatable` pada tabel HTML berisi `thead` dan `tbody`. Tidak memakai AJAX. Label dan aksesibilitas pagination dilokalkan di `tables.js`.
- Sidebar: Bootstrap `offcanvas-lg`, berubah menjadi drawer di bawah 992 px. Tombol menu/penutup berlabel, status expanded disinkronkan, fokus dikurung saat terbuka dan kembali ke tombol setelah ditutup. Escape dan backdrop tersedia.
- Modal/tab/alert/toast: API Bootstrap 5 asli. Tab mendukung navigasi keyboard. Gerakan dikurangi bila sistem memilih `prefers-reduced-motion`.

Sesuaikan warna melalui token `--paper`, `--surface`, `--ink`, `--muted`, `--soft`, `--line` di `tokens.css`. Pertahankan kontras kedua tema. Barlow dipakai untuk heading; teks isi memakai font sistem tanpa permintaan jaringan. Glyph Jepang menggunakan fallback font perangkat.

## Dependensi dan lisensi

| Dependensi | Versi | Lisensi | Sumber unduhan |
| --- | --- | --- | --- |
| Bootstrap CSS + bundle (termasuk Popper) | 5.3.3 | MIT | cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/ |
| DataTables core + CSS | 2.1.8 | MIT | cdn.datatables.net/2.1.8/ |
| jQuery | 3.7.1 | MIT | code.jquery.com/jquery-3.7.1.min.js |
| Barlow Condensed bold latin | 700 normal | SIL OFL 1.1 | cdn.jsdelivr.net/fontsource/fonts/barlow-condensed@latest/latin-700-normal.woff2 |

Dependensi diunduh dan disertakan pada 14 Desember 2026. Berkas lisensi vendor ada bersama dependensinya; lisensi font di `assets/font/OFL-barlow.txt`. Kode SUMI dan dua SVG orisinal tersedia dengan MIT pada `LICENSE`. Tidak ada karakter atau karya manga pihak ketiga yang digunakan. Tautan source map pada komentar vendor hanya membantu developer tools dan tidak diperlukan runtime offline.

## Batas demo

Semua judul, nama, statistik, aktivitas, dan grafik adalah data ilustrasi tetap. Tidak ada API, database, sesi login, pembuatan akun, email pemulihan, token reset, unggahan, atau penyimpanan perubahan formulir. Submit valid hanya menampilkan hasil simulasi lalu mereset formulir. Jangan memakai kata sandi asli. Pilihan “ingat” di halaman login hanya kontrol formulir demo, tidak menciptakan sesi. Hanya preferensi tema yang disimpan. Pencarian dan sort tabel berjalan di memori dan kembali ke kondisi awal setelah reload. Untuk produksi, integrasikan backend dan otorisasi yang sesuai secara terpisah.

## Verifikasi manual

1. Buka seluruh halaman dari tabel inventaris, lalu ubah tema dan pindah halaman/reload; cek auth dan docs.
2. Di tabel cari `Ronin` (1 hasil), kosongkan pencarian, urutkan Judul (Bunga Salju pertama), pindah halaman (baris 6–10), dan ubah panjang halaman.
3. Submit form kosong, coba nilai bab di bawah 1 dan sinopsis pendek, kemudian isi data valid. Pada register/reset, coba konfirmasi sandi yang berbeda.
4. Di docs tutup/pulihkan alert, buka/tutup toast, salin snippet, buka modal lalu Escape/Batal/Konfirmasi, dan pindah tab.
5. Uji 390 px dan desktop. Drawer harus terbuka dari tombol menu, menjebak fokus, dapat ditutup, dan mengembalikan fokus. Tabel lebar bergulir di dalam panel tanpa melebarkan halaman.
6. Putus jaringan dan reload. Seluruh CSS, JS, font, dan ilustrasi tetap lokal. Browser tertentu membatasi storage/clipboard pada file lokal; preview HTTP lokal memberi perilaku lebih konsisten.
