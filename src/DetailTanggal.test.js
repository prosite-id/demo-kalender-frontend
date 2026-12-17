import { test, describe } from 'node:test';
import assert from 'node:assert';
import { createDetailTanggal } from './DetailTanggal.js';

describe('DetailTanggal', () => {
  describe('createDetailTanggal', () => {
    test('membuat detail tanggal dengan data valid', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '08.00', judul: 'Rapat' },
        { jam: '13.30', judul: 'Kirim penawaran', catatan: 'Untuk klien' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
      assert.equal(detail.tanggalLengkap, 'Rabu, 3 Maret 2027');
      assert.equal(detail.jumlahPengingat, 2);
    });

    test('validasi tanggal harus Date object', () => {
      assert.throws(
        () => createDetailTanggal('2027-03-03'),
        { message: /Tanggal harus berupa Date object/ }
      );
    });

    test('validasi pengingats harus array', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, { jam: '08.00' }),
        { message: /Pengingats harus berupa array/ }
      );
    });

    test('validasi properti pengingat jam harus string', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: 800, judul: 'Rapat' }]),
        { message: /jam harus string/ }
      );
    });

    test('validasi properti pengingat judul harus string', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '08.00', judul: 123 }]),
        { message: /judul harus string/ }
      );
    });

    test('validasi properti pengingat catatan harus string atau undefined', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '08.00', judul: 'Rapat', catatan: 123 }]),
        { message: /catatan harus string atau undefined/ }
      );
    });
  });

  describe('Format tanggal', () => {
    test('format tanggal Senin', () => {
      const tanggal = new Date(2027, 2, 1);
      const detail = createDetailTanggal(tanggal, []);
      assert.equal(detail.tanggalLengkap, 'Senin, 1 Maret 2027');
    });

    test('format tanggal Rabu', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      assert.equal(detail.tanggalLengkap, 'Rabu, 3 Maret 2027');
    });

    test('format tanggal berbeda bulan', () => {
      const tanggal = new Date(2027, 0, 5);
      const detail = createDetailTanggal(tanggal, []);
      assert.equal(detail.tanggalLengkap, 'Selasa, 5 Januari 2027');
    });

    test('format tanggal Desember', () => {
      const tanggal = new Date(2027, 11, 24);
      const detail = createDetailTanggal(tanggal, []);
      assert.equal(detail.tanggalLengkap, 'Jumat, 24 Desember 2027');
    });
  });

  describe('Statistik pengingat', () => {
    test('tanpa pengingat: jumlahPengingat = 0 dan pukulTerawal = null', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      assert.equal(detail.jumlahPengingat, 0);
      assert.equal(detail.pukulTerawal, null);
    });

    test('dengan 1 pengingat: jumlahPengingat = 1', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.jumlahPengingat, 1);
      assert.equal(detail.pukulTerawal, '08.00');
    });

    test('dengan 3 pengingat: jumlahPengingat = 3', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '08.00', judul: 'Rapat' },
        { jam: '13.30', judul: 'Kirim penawaran' },
        { jam: '19.00', judul: 'Ulang tahun' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.jumlahPengingat, 3);
    });

    test('pukulTerawal mengembalikan jam terkecil', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '19.00', judul: 'Ulang tahun' },
        { jam: '08.00', judul: 'Rapat' },
        { jam: '13.30', judul: 'Kirim penawaran' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.pukulTerawal, '08.00');
    });
  });

  describe('Pengurutan pengingat', () => {
    test('pengingat diurutkan berdasarkan jam', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '19.00', judul: 'Ulang tahun' },
        { jam: '08.00', judul: 'Rapat' },
        { jam: '13.30', judul: 'Kirim penawaran' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.pengingats[0].jam, '08.00');
      assert.equal(detail.pengingats[1].jam, '13.30');
      assert.equal(detail.pengingats[2].jam, '19.00');
    });

    test('pengurutan tidak mengubah array input', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '19.00', judul: 'Ulang tahun' },
        { jam: '08.00', judul: 'Rapat' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(pengingats[0].jam, '19.00');
      assert.equal(pengingats[1].jam, '08.00');
    });
  });

  describe('Render HTML', () => {
    test('render menghasilkan string HTML', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(typeof html === 'string');
      assert.ok(html.includes('detail-tanggal'));
    });

    test('render HTML berisi judul tanggal', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      const html = detail.render();
      assert.ok(html.includes('Rabu, 3 Maret 2027'));
    });

    test('render HTML dengan pengingat berisi daftar', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [
        { jam: '08.00', judul: 'Rapat tim pemasaran' },
        { jam: '13.30', judul: 'Kirim penawaran ke klien', catatan: 'Untuk rombongan 25 orang' }
      ];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('08.00 · Rapat tim pemasaran'));
      assert.ok(html.includes('13.30 · Kirim penawaran ke klien'));
      assert.ok(html.includes('Untuk rombongan 25 orang'));
    });

    test('render HTML tanpa pengingat menampilkan pesan kosong', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      const html = detail.render();
      assert.ok(html.includes('Belum ada pengingat pada tanggal ini'));
    });

    test('render HTML tanpa pengingat tidak menampilkan statistik', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      const html = detail.render();
      assert.ok(!html.includes('Pengingat hari ini'));
      assert.ok(!html.includes('Pukul paling awal'));
    });

    test('render HTML dengan pengingat menampilkan statistik', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('1'));
      assert.ok(html.includes('Pengingat hari ini'));
      assert.ok(html.includes('08.00'));
      assert.ok(html.includes('Pukul paling awal'));
    });

    test('render HTML berisi tombol aksi', () => {
      const tanggal = new Date(2027, 2, 3);
      const detail = createDetailTanggal(tanggal, []);
      const html = detail.render();
      assert.ok(html.includes('Tambah Pengingat'));
      assert.ok(html.includes('Kembali ke Bulan'));
    });

    test('toHTML() sama dengan render()', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.toHTML(), detail.render());
    });
  });

  describe('Edge cases', () => {
    test('pengingat dengan catatan kosong menampilkan sebagai normal', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat', catatan: '' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('08.00 · Rapat'));
    });

    test('pengingat tanpa catatan tidak menampilkan elemen catatan', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('detail-tanggal__item-judul'));
      assert.ok(!html.includes('detail-tanggal__catatan'));
    });

    test('judul dengan HTML tags di-escape (XSS prevention)', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: '<script>alert("xss")</script>' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('&lt;script&gt;'));
      assert.ok(!html.includes('<script>'));
      assert.ok(!html.includes('alert'));
    });

    test('catatan dengan HTML tags di-escape (XSS prevention)', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Normal', catatan: '<img src=x onerror="alert(1)">' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('&lt;img'));
      assert.ok(!html.includes('<img'));
      assert.ok(!html.includes('onerror'));
    });

    test('judul dengan ampersand di-escape', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'A & B' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('&amp;'));
      assert.ok(!html.includes(' & '));
    });

    test('judul dengan kutip tunggal di-escape', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: "Rapat 'penting'" }];
      const detail = createDetailTanggal(tanggal, pengingats);
      const html = detail.render();
      assert.ok(html.includes('&#39;'));
    });

    test('tanggal 29 Februari tidak ada di 2027 (non-leap year)', () => {
      const feb2027 = new Date(2027, 1, 28);
      const detail = createDetailTanggal(feb2027, []);
      assert.equal(detail.tanggalLengkap, 'Minggu, 28 Februari 2027');
    });

    test('pengingat dengan jam format 00.00', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '00.00', judul: 'Tengah malam' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.pukulTerawal, '00.00');
    });

    test('pengingat dengan jam format 23.59', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '23.59', judul: 'Menit terakhir hari' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.equal(detail.pukulTerawal, '23.59');
    });
  });

  describe('Jam format validation', () => {
    test('jam format HH.MM valid diterima', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '14.30', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
    });

    test('jam format invalid ditolak - tanpa titik', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '1430', judul: 'Rapat' }]),
        { message: /Jam harus format HH.MM/ }
      );
    });

    test('jam format invalid ditolak - hanya satu digit', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '8.00', judul: 'Rapat' }]),
        { message: /Jam harus format HH.MM/ }
      );
    });

    test('jam format invalid ditolak - lebih dari 2 digit per bagian', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '144.30', judul: 'Rapat' }]),
        { message: /Jam harus format HH.MM/ }
      );
    });

    test('jam range invalid - jam 24 ditolak', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '24.00', judul: 'Rapat' }]),
        { message: /Jam harus 00.00-23.59/ }
      );
    });

    test('jam range invalid - menit 60 ditolak', () => {
      const tanggal = new Date(2027, 2, 3);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '14.60', judul: 'Rapat' }]),
        { message: /Jam harus 00.00-23.59/ }
      );
    });

    test('jam range valid - jam 23 menit 59 diterima', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '23.59', judul: 'Rapat' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
    });
  });

  describe('String length limits', () => {
    test('judul dengan 100 karakter diterima', () => {
      const tanggal = new Date(2027, 2, 3);
      const judul100 = 'a'.repeat(100);
      const pengingats = [{ jam: '08.00', judul: judul100 }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
    });

    test('judul lebih dari 100 karakter ditolak', () => {
      const tanggal = new Date(2027, 2, 3);
      const judul101 = 'a'.repeat(101);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '08.00', judul: judul101 }]),
        { message: /judul maksimal 100 karakter/ }
      );
    });

    test('catatan dengan 500 karakter diterima', () => {
      const tanggal = new Date(2027, 2, 3);
      const catatan500 = 'a'.repeat(500);
      const pengingats = [{ jam: '08.00', judul: 'Rapat', catatan: catatan500 }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
    });

    test('catatan lebih dari 500 karakter ditolak', () => {
      const tanggal = new Date(2027, 2, 3);
      const catatan501 = 'a'.repeat(501);
      assert.throws(
        () => createDetailTanggal(tanggal, [{ jam: '08.00', judul: 'Rapat', catatan: catatan501 }]),
        { message: /catatan maksimal 500 karakter/ }
      );
    });

    test('catatan kosong diterima', () => {
      const tanggal = new Date(2027, 2, 3);
      const pengingats = [{ jam: '08.00', judul: 'Rapat', catatan: '' }];
      const detail = createDetailTanggal(tanggal, pengingats);
      assert.ok(detail);
    });
  });
});
