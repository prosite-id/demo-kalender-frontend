import { test, describe } from 'node:test';
import assert from 'node:assert';
import { createKalender, calculateTotalReminders, calculateRemindersPerMonth, getEarliestReminderInMonth } from './Kalender.js';

describe('Kalender', () => {
  describe('createKalender', () => {
    test('membuat kalender 2027 dengan data valid', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat kedua' }
      ];
      const kalender = createKalender(reminders);
      assert.ok(kalender);
      assert.equal(kalender.tahun, 2027);
      assert.equal(kalender.totalReminders, 2);
    });

    test('membuat kalender 2027 tanpa pengingat', () => {
      const kalender = createKalender([]);
      assert.ok(kalender);
      assert.equal(kalender.tahun, 2027);
      assert.equal(kalender.totalReminders, 0);
    });

    test('validasi allReminders harus array', () => {
      assert.throws(
        () => createKalender('invalid'),
        { message: /allReminders harus berupa array/ }
      );
    });

    test('validasi reminder.tanggal harus Date object', () => {
      const reminders = [{ tanggal: '2027-03-03', judul: 'Rapat' }];
      assert.throws(
        () => createKalender(reminders),
        { message: /tanggal harus Date object/ }
      );
    });

    test('validasi reminder.judul harus string', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 3), judul: 123 }];
      assert.throws(
        () => createKalender(reminders),
        { message: /judul harus string/ }
      );
    });
  });

  describe('calculateTotalReminders', () => {
    test('total 0 untuk array kosong', () => {
      assert.equal(calculateTotalReminders([]), 0);
    });

    test('total 1 untuk 1 pengingat', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 3), judul: 'Rapat' }];
      assert.equal(calculateTotalReminders(reminders), 1);
    });

    test('total 5 untuk 5 pengingat', () => {
      const reminders = Array.from({ length: 5 }, (_, i) => ({
        tanggal: new Date(2027, 0, i + 1),
        judul: `Rapat ${i + 1}`
      }));
      assert.equal(calculateTotalReminders(reminders), 5);
    });

    test('validasi allReminders harus array', () => {
      assert.throws(
        () => calculateTotalReminders('not-array'),
        { message: /allReminders harus berupa array/ }
      );
    });
  });

  describe('calculateRemindersPerMonth', () => {
    test('0 pengingat untuk bulan tanpa pengingat', () => {
      const reminders = [{ tanggal: new Date(2027, 0, 1), judul: 'Rapat' }];
      assert.equal(calculateRemindersPerMonth(reminders, 1), 0);
    });

    test('1 pengingat untuk Januari 2027', () => {
      const reminders = [{ tanggal: new Date(2027, 0, 5), judul: 'Rapat' }];
      assert.equal(calculateRemindersPerMonth(reminders, 0), 1);
    });

    test('3 pengingat untuk Maret 2027', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat 1' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat 2' },
        { tanggal: new Date(2027, 2, 20), judul: 'Rapat 3' }
      ];
      assert.equal(calculateRemindersPerMonth(reminders, 2), 3);
    });

    test('validasi allReminders harus array', () => {
      assert.throws(
        () => calculateRemindersPerMonth('not-array', 0),
        { message: /allReminders harus berupa array/ }
      );
    });

    test('validasi monthIndex harus 0-11', () => {
      assert.throws(
        () => calculateRemindersPerMonth([], -1),
        { message: /monthIndex harus 0-11/ }
      );
    });

    test('validasi monthIndex 12 ditolak', () => {
      assert.throws(
        () => calculateRemindersPerMonth([], 12),
        { message: /monthIndex harus 0-11/ }
      );
    });

    test('tidak menghitung pengingat dari tahun lain', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat' },
        { tanggal: new Date(2026, 2, 3), judul: 'Rapat lama' },
        { tanggal: new Date(2028, 2, 3), judul: 'Rapat nanti' }
      ];
      assert.equal(calculateRemindersPerMonth(reminders, 2), 1);
    });
  });

  describe('getEarliestReminderInMonth', () => {
    test('null untuk bulan tanpa pengingat', () => {
      const reminders = [{ tanggal: new Date(2027, 0, 1), judul: 'Rapat' }];
      assert.equal(getEarliestReminderInMonth(reminders, 1), null);
    });

    test('terdekat 5 Januari untuk pengingat 5, 15, 25 Januari', () => {
      const reminders = [
        { tanggal: new Date(2027, 0, 25), judul: 'Rapat 3' },
        { tanggal: new Date(2027, 0, 5), judul: 'Rapat 1' },
        { tanggal: new Date(2027, 0, 15), judul: 'Rapat 2' }
      ];
      const earliest = getEarliestReminderInMonth(reminders, 0);
      assert.ok(earliest instanceof Date);
      assert.equal(earliest.getDate(), 5);
      assert.equal(earliest.getMonth(), 0);
    });

    test('validasi allReminders harus array', () => {
      assert.throws(
        () => getEarliestReminderInMonth('not-array', 0),
        { message: /allReminders harus berupa array/ }
      );
    });

    test('validasi monthIndex harus 0-11', () => {
      assert.throws(
        () => getEarliestReminderInMonth([], 13),
        { message: /monthIndex harus 0-11/ }
      );
    });

    test('tidak menghitung pengingat dari tahun lain', () => {
      const reminders = [
        { tanggal: new Date(2026, 2, 3), judul: 'Rapat lama' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat' },
        { tanggal: new Date(2028, 2, 3), judul: 'Rapat nanti' }
      ];
      const earliest = getEarliestReminderInMonth(reminders, 2);
      assert.equal(earliest.getDate(), 15);
    });
  });

  describe('monthlyStats', () => {
    test('statistik tersedia untuk 12 bulan', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      assert.equal(kalender.monthlyStats.length, 12);
    });

    test('statistik berisi month, count, earliest', () => {
      const reminders = [{ tanggal: new Date(2027, 0, 5), judul: 'Rapat' }];
      const kalender = createKalender(reminders);
      const stat = kalender.monthlyStats[0];
      assert.ok(stat.month !== undefined);
      assert.ok(stat.count !== undefined);
      assert.ok('earliest' in stat);
    });

    test('stat untuk Januari menunjukkan 1 pengingat', () => {
      const reminders = [
        { tanggal: new Date(2027, 0, 5), judul: 'Rapat 1' },
        { tanggal: new Date(2027, 0, 20), judul: 'Rapat 2' }
      ];
      const kalender = createKalender(reminders);
      assert.equal(kalender.monthlyStats[0].count, 2);
    });

    test('stat untuk bulan tanpa pengingat menunjukkan 0 dan earliest null', () => {
      const reminders = [{ tanggal: new Date(2027, 0, 5), judul: 'Rapat' }];
      const kalender = createKalender(reminders);
      assert.equal(kalender.monthlyStats[1].count, 0);
      assert.equal(kalender.monthlyStats[1].earliest, null);
    });
  });

  describe('Render HTML', () => {
    test('render menghasilkan string HTML', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(typeof html === 'string');
      assert.ok(html.includes('kalender'));
    });

    test('render HTML berisi judul tahun', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(html.includes('Kalender 2027'));
    });

    test('render HTML berisi tabel dengan 12 baris', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      const rowCount = (html.match(/<tr>/g) || []).length;
      assert.equal(rowCount, 13);
    });

    test('render HTML berisi tombol aksi', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(html.includes('Buka Bulan Ini'));
      assert.ok(html.includes('Tambah Pengingat'));
    });

    test('render HTML dengan pengingat menampilkan statistik', () => {
      const reminders = [
        { tanggal: new Date(2027, 0, 5), judul: 'Rapat' },
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat 2' }
      ];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(html.includes('Total pengingat 2027'));
      assert.ok(html.includes('2'));
    });

    test('toHTML() sama dengan render()', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      assert.equal(kalender.toHTML(), kalender.render());
    });

    test('render HTML tanpa pengingat menampilkan statistik 0', () => {
      const reminders = [];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(html.includes('<b>0</b>'));
      assert.ok(html.includes('Total pengingat 2027'));
    });

    test('render HTML dengan pengingat menampilkan data di tabel', () => {
      const reminders = [
        { tanggal: new Date(2027, 0, 5), judul: 'Rapat' },
        { tanggal: new Date(2027, 0, 20), judul: 'Rapat 2' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat 3' }
      ];
      const kalender = createKalender(reminders);
      const html = kalender.render();
      assert.ok(html.includes('<b>3</b>'));
      assert.ok(html.includes('Januari'));
      assert.ok(html.includes('5 Jan'));
    });
  });
});
