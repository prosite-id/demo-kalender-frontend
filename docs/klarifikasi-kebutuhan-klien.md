# Klarifikasi Kebutuhan Terbuka dengan Klien — Kalender 2027

Daftar pertanyaan untuk klien agar lingkup frontend jelas sebelum implementasi. Keputusan yang sudah disepakati dicatat sebagai pegangan dan tidak dibuka ulang.

## Sudah disepakati (pegangan)

- Website kalender dengan tampilan modern dan responsif di semua perangkat.
- Setiap tanggal punya fitur pengingat yang tampilannya diperhatikan.
- Kalender untuk tahun 2027.
- Durasi pengerjaan 2 bulan.
- Budget 2 juta rupiah dengan fitur lengkap.

## Pertanyaan terbuka

| # | Topik | Pertanyaan | Usulan bawaan bila klien tidak menjawab | Dampak |
|---|---|---|---|---|
| 1 | Definisi "fitur lengkap" | Fitur apa saja yang masuk? (tampilan bulan/tahun, tambah/ubah/hapus pengingat, warna penanda, pencarian, hari libur nasional) | Tampilan bulan dan tahun, CRUD pengingat per tanggal, warna penanda | Lingkup dan budget |
| 2 | Penyimpanan pengingat | Pengingat disimpan di perangkat saja, atau perlu akun dan sinkron antarperangkat? | Disimpan di perangkat (localStorage), tanpa akun | Perlu backend atau tidak |
| 3 | Notifikasi | Apakah pengingat harus memunculkan notifikasi pada waktunya, atau cukup ditandai di kalender? | Hanya penanda di kalender | Kompleksitas dan izin browser |
| 4 | Hari libur | Perlu menampilkan hari libur nasional dan cuti bersama 2027? Siapa penyedia datanya? | Ditampilkan, data statis dari klien | Konten |
| 5 | Pengingat berulang | Perlu pengulangan (harian, mingguan, tahunan) dan jam tertentu? | Tidak ada pengulangan; hanya tanggal dan catatan | Lingkup |
| 6 | Identitas visual | Ada logo, warna merek, atau font tertentu? Panduan gaya saat ini memakai indigo `#3b5bdb`. | Pakai `docs/panduan-gaya-visual.md` | Tampilan |
| 7 | Perangkat dan browser | Browser dan lebar layar minimum yang wajib didukung? | Dua versi terbaru browser utama; mulai lebar 320px | Pengujian |
| 8 | Bahasa | Hanya Bahasa Indonesia, atau perlu bahasa lain? | Hanya Bahasa Indonesia | Lingkup |
| 9 | Hosting dan domain | Siapa yang menyediakan hosting dan domain, dan apakah biayanya di luar budget? | Disediakan klien | Budget |
| 10 | Tahun lain | Apakah pengguna boleh berpindah ke tahun selain 2027? | Terkunci di 2027 | Lingkup |
| 11 | Jadwal dan persetujuan | Siapa penyetuju desain, dan kapan tahap tinjauan (mis. akhir bulan pertama)? | Satu penyetuju; tinjauan di tengah durasi | Jadwal |

## Risiko yang perlu dikonfirmasi

- **Budget dan "fitur lengkap"**: tanpa daftar fitur tertulis (pertanyaan 1), kata "lengkap" bisa ditafsirkan melebihi budget. Usulan: klien menandatangani daftar fitur sebelum pengerjaan.
- **Jadwal**: 2 bulan dihitung dari tanggal mulai yang belum tertulis. Konfirmasi tanggal mulai dan tanggal serah.
- **Backend**: bila jawaban pertanyaan 2 membutuhkan akun atau sinkronisasi, sisi server dikerjakan di task platform backend, bukan di repositori ini.

## Catatan pencatatan jawaban

Isi kolom jawaban klien pada versi berikutnya dokumen ini, lengkap dengan tanggal dan nama pemberi jawaban.
