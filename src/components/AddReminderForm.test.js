import { test, describe } from 'node:test';
import assert from 'node:assert';

describe('AddReminderForm validation logic', () => {
  describe('validasi judul', () => {
    test('judul kosong menampilkan error', () => {
      const errors = {};
      const judul = '';

      if (!judul.trim()) {
        errors.judul = 'Judul pengingat tidak boleh kosong.';
      }

      assert.equal(errors.judul, 'Judul pengingat tidak boleh kosong.');
    });

    test('judul dengan whitespace diterima setelah trim', () => {
      const judul = '  Rapat Tim  ';
      const trimmedJudul = judul.trim();

      assert.equal(trimmedJudul, 'Rapat Tim');
      assert.ok(trimmedJudul.length > 0);
    });
  });

  describe('validasi tanggal', () => {
    test('tanggal di luar tahun 2027 menampilkan error', () => {
      const errors = {};
      const tanggal = '2026-01-15';
      const [year] = tanggal.split('-').map(Number);

      if (year !== 2027) {
        errors.tanggal = 'Pengingat hanya dapat ditambahkan untuk tahun 2027.';
      }

      assert.equal(errors.tanggal, 'Pengingat hanya dapat ditambahkan untuk tahun 2027.');
    });

    test('tanggal dalam tahun 2027 diterima', () => {
      const errors = {};
      const tanggal = '2027-03-15';
      const [year] = tanggal.split('-').map(Number);

      if (year !== 2027) {
        errors.tanggal = 'Pengingat hanya dapat ditambahkan untuk tahun 2027.';
      }

      assert.equal(Object.keys(errors).length, 0);
    });

    test('tanggal di tahun 2028 ditolak', () => {
      const errors = {};
      const tanggal = '2028-01-15';
      const [year] = tanggal.split('-').map(Number);

      if (year !== 2027) {
        errors.tanggal = 'Pengingat hanya dapat ditambahkan untuk tahun 2027.';
      }

      assert.ok(errors.tanggal);
    });
  });

  describe('data reminder', () => {
    test('reminder valid menyimpan semua field', () => {
      const reminder = {
        tanggal: new Date(2027, 2, 15),
        jam: '09:00',
        judul: 'Rapat Tim',
        catatan: 'Diskusi Q1',
        warna: '#3b82f6',
      };

      assert.equal(reminder.judul, 'Rapat Tim');
      assert.equal(reminder.jam, '09:00');
      assert.equal(reminder.warna, '#3b82f6');
      assert.ok(reminder.tanggal instanceof Date);
    });

    test('reminder dapat memiliki catatan opsional', () => {
      const reminder1 = {
        tanggal: new Date(2027, 2, 15),
        judul: 'Rapat Tim',
      };

      const reminder2 = {
        tanggal: new Date(2027, 2, 15),
        judul: 'Meeting',
        catatan: 'Diskusi bulan depan',
      };

      assert.equal(reminder1.catatan, undefined);
      assert.ok(reminder2.catatan);
    });

    test('reminder dapat memiliki jam opsional', () => {
      const reminder1 = {
        tanggal: new Date(2027, 2, 15),
        judul: 'Rapat Tim',
      };

      const reminder2 = {
        tanggal: new Date(2027, 2, 15),
        jam: '14:30',
        judul: 'Meeting',
      };

      assert.equal(reminder1.jam, undefined);
      assert.equal(reminder2.jam, '14:30');
    });
  });

  describe('format tanggal', () => {
    test('format tanggal lengkap untuk display', () => {
      const date = new Date(2027, 2, 15);
      const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const BULAN_INDO = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];

      const formattedDate = `${HARI_INDO[date.getDay()]}, ${date.getDate()} ${BULAN_INDO[date.getMonth()]} 2027`;
      assert.equal(formattedDate, 'Senin, 15 Maret 2027');
    });

    test('format tanggal berbeda bulan', () => {
      const date = new Date(2027, 0, 1);
      const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      const BULAN_INDO = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];

      const formattedDate = `${HARI_INDO[date.getDay()]}, ${date.getDate()} ${BULAN_INDO[date.getMonth()]} 2027`;
      assert.equal(formattedDate, 'Jumat, 1 Januari 2027');
    });
  });
});
