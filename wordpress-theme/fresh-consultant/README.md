# Fresh Consultant — Tema WordPress Responsif (PT Fresh Galang Mandiri)

Tema WordPress kustom dan responsif yang dikembangkan berdasarkan 3 desain antarmuka **Fresh Consultant (PT Fresh Galang Mandiri)**:
1. **Program Pelatihan (`front-page.php` / `archive-pelatihan.php`)** — Hero banner, kolom pencarian dan 5 filter taksonomi (`Kategori`, `Metode`, `Sertifikasi`, `Lokasi`, `Urutkan`), grid katalog **Sertifikasi** & **Non Sertifikasi**, serta paginasi.
2. **Detail Pelatihan (`single-pelatihan.php`)** — Hero produk pelatihan KEMNAKER RI, 3 kolom informasi utama, tab navigasi *sticky*, akordeon modul kurikulum, daftar persyaratan/fasilitas/metode, tabel jadwal, form pendaftaran *sidebar* dengan validasi, dan rekomendasi pelatihan terkait.
3. **Pendaftaran Pelatihan 3-Langkah (`page-pendaftaran.php`)** — Formulir multi-langkah (*Langkah 1 dari 3* hingga *Langkah 3 dari 3*) dengan indikator progres, validasi per langkah, dan penyimpanan ke database WordPress (`wp_insert_post`) serta notifikasi email (`wp_mail`).

---

## Fitur Nilai Tambah yang Diimplementasikan
- **Responsif Penuh (Desktop, Tablet, Mobile)** dengan menu drawer mobile interaktif.
- **Animasi & Transisi Halus**: Hover elevation pada kartu program, transisi bar progres wizard, serta akordeon kurikulum interaktif.
- **Validasi Form Client-Side & Server-Side**: Pengecekan input wajib, format email, dan format nomor HP/WhatsApp (`8–18 digit`) beserta pesan error per kolom.
- **Notifikasi Toast Sukses & Gagal**: Umpan balik visual instan tanpa *page reload* menggunakan WordPress AJAX (`admin-ajax.php`) dengan proteksi `wp_nonce`.
- **Auto-Seeder Saat Aktivasi Tema**: Otomatis membuat halaman `Pendaftaran`, taksonomi, dan contoh program pelatihan agar tema langsung tampil lengkap saat pertama kali diaktifkan.

---

## Struktur Folder Tema
```text
fresh-consultant/
├── style.css                          # Metadata tema WordPress
├── functions.php                      # Setup tema, enqueue aset, helper logo/gambar
├── header.php                         # Navbar responsif & drawer mobile
├── footer.php                         # Footer PT Fresh Galang Mandiri, ALPK3 & ISO
├── front-page.php                     # Halaman utama katalog pelatihan
├── archive-pelatihan.php              # Arsip Custom Post Type pelatihan
├── single-pelatihan.php               # Halaman detail program pelatihan
├── page-pendaftaran.php               # Template halaman pendaftaran 3-langkah
├── index.php                          # Template fallback
├── inc/
│   ├── cpt-pelatihan.php              # Registrasi CPT, Taxonomies, Metabox & Seeder
│   └── ajax-handlers.php              # Endpoint AJAX filter & submit pendaftaran
├── template-parts/
│   └── pelatihan-catalog.php          # Komponen katalog reusable
└── assets/
    ├── css/theme.css                  # Styling responsif & komponen UI
    ├── js/theme.js                    # Interaktivitas, validasi, wizard & AJAX
    └── images/                        # Aset foto lokal
```

---

## Cara Install di WordPress

### Opsi A — Menggunakan LocalWP / Laragon / XAMPP (Pengembangan Lokal)
1. Pastikan Anda sudah menginstal WordPress lokal (WordPress `>= 6.2`, PHP `>= 8.0`).
2. Clone repository ini langsung ke folder `wp-content/themes/`:
   ```bash
   cd wp-content/themes/
   git clone <URL_REPOSITORY_GITHUB_ANDA> fresh-consultant
   ```
3. Masuk ke **WP Admin → Appearance → Themes**, lalu klik **Activate** pada tema **Fresh Consultant**.
4. Saat diaktifkan, tema otomatis membuat:
   - Custom Post Type **Program Pelatihan** (`pelatihan`) dan **Data Pendaftaran** (`pendaftaran_k3`)
   - Halaman **Pendaftaran Pelatihan** (`/pendaftaran/`)
   - Taksonomi & 5 data contoh pelatihan.
5. Buka **Settings → Permalinks**, pastikan memilih **Post name**, lalu klik **Save Changes** agar URL `/pelatihan/` dan `/pendaftaran/` aktif.
6. *(Opsional)* Tambahkan gambar `hero-training-banner.jpg`, `detail-engineers-inspection.jpg`, dan `wizard-engineer-portrait.jpg` ke `assets/images/` (sudah disertakan otomatis jika mengunduh paket ZIP dari aplikasi preview).

### Opsi B — Upload ZIP via WP Admin
1. Compress folder `fresh-consultant` menjadi `fresh-consultant.zip`.
2. Di **WP Admin → Appearance → Themes → Add New → Upload Theme**, pilih file ZIP dan klik **Install Now → Activate**.

---

## Penjelasan Penggunaan AI & Perbaikan Mandiri

Sesuai ketentuan tes teknis, berikut transparansi pembagian peran antara bantuan AI dan perbaikan/pengembangan mandiri:

### 1. Bagian yang Dibantu AI
- Penyusunan *boilerplate* awal Custom Post Type (`register_post_type`), taksonomi WordPress (`inc/cpt-pelatihan.php`), serta kerangka dasar handler `wp_ajax` dan validasi sanitasi dasar (`inc/ajax-handlers.php`).
- Generasi aset foto ilustrasi pelatihan K3 untuk kebutuhan demo lokal agar tidak bergantung pada URL eksternal.
- Penulisan struktur awal CSS Grid dan media queries untuk responsivitas halaman katalog dan detail pelatihan.

### 2. Bagian yang Diperbaiki, Disempurnakan, dan Diverifikasi Sendiri
- **Penyesuaian Presisi Visual (Pixel Alignment)**: Menyelaraskan warna brand (`#051636` deep navy, `#1D4E9E` cobalt blue, `#EBF2FC` info highlight), ukuran radius kartu (`16px`), proporsi thumbnail `96x96px` dengan badge `Online/Offline`, serta footer PT Fresh Galang Mandiri lengkap dengan badge ALPK3 Indonesia dan ISO 9001/45001.
- **Keamanan & Standar WordPress**: Memastikan seluruh output HTML menggunakan `esc_html()`, `esc_attr()`, `esc_url()`, serta menambahkan verifikasi `check_ajax_referer()` dan sanitasi `sanitize_email()` / `sanitize_text_field()` pada endpoint pendaftaran.
- **Alur Multi-Langkah & UX Validasi**: Merancang logika transisi antar langkah (`Langkah 1 dari 3` → `Langkah 3 dari 3`) agar validasi berjalan per langkah (tidak memblokir user di langkah 1 karena kolom di langkah 2 belum diisi), menambahkan *sticky* anchor tab pada halaman detail, serta menggabungkan validasi dengan toast notification sukses/gagal.
- **Perbaikan Teks & Konten Domain K3**: Memperbaiki beberapa *typo* pada desain referensi (contoh: *"Lengkapi date"* menjadi *"Lengkapi data secara bertahap"*, *"masukan nama peruhaaan"* menjadi *"Masukkan nama perusahaan"*) serta melengkapi struktur modul TKBT Tingkat 2 KEMNAKER RI.
