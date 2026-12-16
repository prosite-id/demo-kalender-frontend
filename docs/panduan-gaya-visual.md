# Moodboard dan Panduan Gaya Visual — Modern Kalender 2027

Acuan visual untuk website kalender 2027 yang modern, responsif di semua perangkat, dan dengan tampilan pengingat per tanggal yang diperhatikan. Nilai token diambil dari `prototipe/index.html` agar implementasi konsisten dengan prototipe.

## Moodboard (arah visual)

- **Bersih dan lapang**: latar abu-biru muda, kartu putih, ruang napas besar.
- **Satu warna aksen**: biru indigo untuk aksi utama, tanggal terpilih, dan penanda.
- **Lembut tapi tegas**: sudut membulat (8–12px), garis tipis, tanpa bayangan berat.
- **Fokus pada tanggal**: angka tanggal besar dan mudah diketuk; pengingat ditandai titik berwarna.
- **Bahasa Indonesia** yang ringkas pada semua label.

## Warna

| Token | Nilai | Pemakaian |
|---|---|---|
| `--ink` | `#1d2433` | Teks utama, header |
| `--muted` | `#5d6678` | Teks sekunder |
| `--line` | `#dfe4ee` | Garis dan batas kartu |
| `--bg` | `#f4f6fa` | Latar halaman |
| `--card` | `#ffffff` | Kartu, panel |
| `--brand` | `#3b5bdb` | Tombol utama, tanggal terpilih, penanda |
| `--brand-soft` | `#e8edff` | Latar item aktif |
| Peringatan | `#fff4d6` / `#f0d48a` | Pratinjau dan catatan |

Warna penanda pengingat (pilihan pengguna): biru (`--brand`) sebagai bawaan; warna tambahan harus tetap terbaca di atas `--card` (kontras minimal 3:1 untuk penanda, 4.5:1 untuk teks).

## Tipografi

- Keluarga: `system-ui, -apple-system, 'Segoe UI', sans-serif`.
- Dasar 15px, tinggi baris 1.5.
- Judul layar 22px, judul seksi 18px, judul kartu 16px, label/keterangan 12.5–13px.
- Angka statistik 24px tebal.

## Tata letak dan responsif

- Desktop: menu samping 220px + konten maksimal 880px.
- Lebar ≤ 720px: menu menjadi bilah horizontal yang dapat digeser, padding konten 16px/14px.
- Grid isian dan statistik memakai `repeat(auto-fit, minmax(...))` sehingga turun kolom otomatis.
- Tabel dibungkus kontainer yang dapat digulir horizontal.
- Target ketuk minimal 44×44px pada tanggal dan tombol di perangkat sentuh.

## Komponen

- **Panel/kartu**: latar `--card`, border `--line`, radius 12px, padding 16–18px.
- **Tombol**: radius 9px; utama berlatar `--brand` teks putih, sekunder berlatar putih berborder.
- **Isian**: tinggi minimal 38px, radius 8px, label tebal 13px di atas isian.
- **Tanggal berpengingat**: titik `●` berwarna penanda di bawah angka; tanggal terpilih berlatar `--brand-soft` dengan teks `--brand`.
- **Pratinjau/peringatan**: latar kuning lembut, radius 10px.

## Aksesibilitas

- Fokus keyboard selalu terlihat (`outline: 2px solid var(--brand)`).
- Penanda pengingat tidak hanya mengandalkan warna: sertakan teks/ikon atau label aksesibel (mis. "3 pengingat").
- Hormati `prefers-reduced-motion`; animasi singkat (≤ 200ms).
