# Desain Layar — Kalender 2027, Detail Tanggal, Form Pengingat

Spesifikasi tiga layar utama. Visual mengacu pada `prototipe/index.html` dan token di `panduan-gaya-visual.md`.

## 1. Kalender 2027

- **Tujuan**: gambaran seluruh 12 bulan 2027 dan penanda pengingat.
- **Isi**: judul, 3 kartu statistik (total pengingat, bulan ini, terdekat), tabel ringkasan 12 bulan (Januari–Desember; jumlah hari, pengingat, terdekat), aksi "Buka Bulan Ini" dan "Tambah Pengingat".
- **Data**: total pengingat = jumlah kolom Pengingat pada tabel (26). Maret = 7 pengingat: 3 pada 3 Maret ditambah 4 pada 9, 12, 18, dan 26 Maret (sesuai titik di Tampilan Bulan).
- **Responsif**: kartu statistik turun kolom otomatis; tabel dapat digulir horizontal pada layar sempit.

## 2. Tampilan Bulan (mis. Maret 2027)

- **Isi**: navigasi bulan sebelumnya/berikutnya, tanggal dikelompokkan per minggu (Senin–Minggu), titik `●` pada tanggal berpengingat.
- **Catatan data**: 1 Maret 2027 jatuh pada hari Senin; Februari 2027 berjumlah 28 hari.
- **Aksesibilitas**: titik disertai label aksesibel (mis. "3 pengingat"); target ketuk minimal 44×44px.
- **Responsif**: desktop memakai grid 7 kolom; di ≤ 720px tetap 7 kolom dengan angka besar, atau daftar per minggu seperti prototipe.

## 3. Detail Tanggal

- **Isi**: judul tanggal lengkap (mis. "Rabu, 3 Maret 2027"), jumlah pengingat, pukul paling awal, daftar pengingat berurutan jam (jam · judul, catatan), aksi "Tambah Pengingat" dan "Kembali ke Bulan".
- **Keadaan kosong**: "Belum ada pengingat pada tanggal ini." dengan tombol Tambah Pengingat.

## 4. Form Tambah Pengingat

- **Isian**: Tanggal (terisi dari tanggal terpilih, hanya 2027), Jam, Judul (wajib), Catatan (opsional), Warna Penanda.
- **Pratinjau**: kotak kuning lembut yang merangkum hasil ("… akan tampil pada Rabu, 3 Maret 2027 pukul 08.00 dengan penanda biru.").
- **Validasi**: judul kosong dan tanggal di luar 2027 menampilkan pesan galat di bawah isian, dengan `aria-describedby`.
- **Aksi**: Simpan (utama), Batal.
- **Responsif**: isian memakai `repeat(auto-fit, minmax(220px, 1fr))`; Catatan selalu selebar penuh.

## Belum diprototipekan

Hal berikut hanya ada di spesifikasi ini dan belum digambarkan di `prototipe/index.html`; diimplementasikan pada task kode berikutnya:

- label aksesibel pada titik `●` (mis. "3 pengingat");
- keadaan kosong Detail Tanggal;
- pesan galat validasi dengan `aria-describedby`;
- grid 7 kolom Tampilan Bulan (prototipe memakai daftar per minggu).

## Titik henti responsif

| Lebar | Perilaku |
|---|---|
| > 720px | Menu samping 220px, konten maks. 880px |
| ≤ 720px | Menu menjadi bilah horizontal, padding 16px/14px |
