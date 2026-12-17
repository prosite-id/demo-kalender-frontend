import { test, describe } from 'node:test';
import assert from 'node:assert';
import { createBulanView } from './BulanView.js';

describe('BulanView', () => {
  describe('createBulanView', () => {
    test('membuat bulan view untuk Maret 2027 dengan data valid', () => {
      const reminders = [];
      const bulan = createBulanView(2, reminders);
      assert.ok(bulan);
      assert.equal(bulan.monthIndex, 2);
      assert.equal(bulan.bulan, 'Maret');
      assert.equal(bulan.tahun, 2027);
    });

    test('membuat bulan view tanpa pengingat', () => {
      const bulan = createBulanView(0);
      assert.ok(bulan);
      assert.equal(bulan.monthIndex, 0);
    });

    test('validasi monthIndex harus 0-11', () => {
      assert.throws(
        () => createBulanView(-1),
        { message: /monthIndex harus 0-11/ }
      );
    });

    test('validasi monthIndex 12 ditolak', () => {
      assert.throws(
        () => createBulanView(12),
        { message: /monthIndex harus 0-11/ }
      );
    });

    test('validasi reminders harus array', () => {
      assert.throws(
        () => createBulanView(0, 'not-array'),
        { message: /reminders harus berupa array/ }
      );
    });

    test('validasi reminder.tanggal harus Date object', () => {
      const reminders = [{ tanggal: '2027-03-03', judul: 'Rapat' }];
      assert.throws(
        () => createBulanView(2, reminders),
        { message: /tanggal harus Date object/ }
      );
    });

    test('validasi reminder.judul harus string', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 3), judul: 123 }];
      assert.throws(
        () => createBulanView(2, reminders),
        { message: /judul harus string/ }
      );
    });
  });

  describe('Week grouping', () => {
    test('Maret 2027 dikelompokkan ke dalam minggu-minggu', () => {
      const bulan = createBulanView(2);
      assert.ok(Object.keys(bulan.weeks).length > 0);
    });

    test('Maret 2027 memiliki 5 minggu (1-7, 8-14, 15-21, 22-28, 29-31)', () => {
      const bulan = createBulanView(2);
      const weekNumbers = Object.keys(bulan.weeks).sort((a, b) => Number(a) - Number(b));
      assert.ok(weekNumbers.includes('1'));
      assert.ok(weekNumbers.includes('5'));
    });

    test('Minggu 1 Maret berisi 7 tanggal (1-7)', () => {
      const bulan = createBulanView(2);
      assert.equal(bulan.weeks[1].length, 7);
    });

    test('tanggal dalam minggu diurutkan berdasarkan hari', () => {
      const bulan = createBulanView(2);
      const tanggalMinggu1 = bulan.weeks[1];
      for (let i = 0; i < tanggalMinggu1.length - 1; i++) {
        assert.ok(tanggalMinggu1[i].getTime() < tanggalMinggu1[i + 1].getTime());
      }
    });
  });

  describe('Reminder mapping', () => {
    test('reminder pada tanggal yang sesuai ditandai', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat kedua' }
      ];
      const bulan = createBulanView(2, reminders);

      const key3Mar = new Date(2027, 2, 3).getTime();
      const key15Mar = new Date(2027, 2, 15).getTime();

      assert.ok(bulan.remindersByDate[key3Mar]);
      assert.ok(bulan.remindersByDate[key15Mar]);
    });

    test('reminder dari bulan lain tidak ditampilkan', () => {
      const reminders = [
        { tanggal: new Date(2027, 1, 20), judul: 'Rapat Feb' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat Mar' },
        { tanggal: new Date(2027, 3, 10), judul: 'Rapat Apr' }
      ];
      const bulan = createBulanView(2, reminders);

      const keyFeb = new Date(2027, 1, 20).getTime();
      const keyApr = new Date(2027, 3, 10).getTime();

      assert.ok(!bulan.remindersByDate[keyFeb]);
      assert.ok(!bulan.remindersByDate[keyApr]);
    });

    test('reminder dari tahun lain tidak ditampilkan', () => {
      const reminders = [
        { tanggal: new Date(2026, 2, 3), judul: 'Rapat lama' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat' },
        { tanggal: new Date(2028, 2, 3), judul: 'Rapat nanti' }
      ];
      const bulan = createBulanView(2, reminders);

      const keyOld = new Date(2026, 2, 3).getTime();
      const keyNew = new Date(2028, 2, 3).getTime();

      assert.ok(!bulan.remindersByDate[keyOld]);
      assert.ok(!bulan.remindersByDate[keyNew]);
    });

    test('multiple reminders pada tanggal yang sama', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat 1' },
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat 2' },
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat 3' }
      ];
      const bulan = createBulanView(2, reminders);

      const key = new Date(2027, 2, 3).getTime();
      assert.equal(bulan.remindersByDate[key].length, 3);
    });
  });

  describe('Render HTML', () => {
    test('render menghasilkan string HTML', () => {
      const bulan = createBulanView(2);
      const html = bulan.render();
      assert.ok(typeof html === 'string');
      assert.ok(html.includes('bulan-view'));
    });

    test('render HTML berisi judul bulan dan tahun', () => {
      const bulan = createBulanView(2);
      const html = bulan.render();
      assert.ok(html.includes('Maret 2027'));
    });

    test('render HTML berisi navigasi bulan', () => {
      const bulan = createBulanView(2);
      const html = bulan.render();
      assert.ok(html.includes('‹ Februari'));
      assert.ok(html.includes('April ›'));
    });

    test('render HTML navigasi untuk Januari', () => {
      const bulan = createBulanView(0);
      const html = bulan.render();
      assert.ok(html.includes('‹ Desember'));
      assert.ok(html.includes('Februari ›'));
    });

    test('render HTML navigasi untuk Desember', () => {
      const bulan = createBulanView(11);
      const html = bulan.render();
      assert.ok(html.includes('‹ November'));
      assert.ok(html.includes('Januari ›'));
    });

    test('render HTML berisi minggu-minggu', () => {
      const bulan = createBulanView(2);
      const html = bulan.render();
      assert.ok(html.includes('Minggu'));
      assert.ok(html.includes('1–7 Maret'));
    });

    test('render HTML dengan pengingat menampilkan penanda', () => {
      const reminders = [
        { tanggal: new Date(2027, 2, 3), judul: 'Rapat' },
        { tanggal: new Date(2027, 2, 15), judul: 'Rapat kedua' }
      ];
      const bulan = createBulanView(2, reminders);
      const html = bulan.render();
      assert.ok(html.includes('●'));
    });

    test('render HTML berisi keterangan penanda', () => {
      const bulan = createBulanView(2);
      const html = bulan.render();
      assert.ok(html.includes('● = tanggal yang memiliki pengingat'));
    });

    test('toHTML() sama dengan render()', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 3), judul: 'Rapat' }];
      const bulan = createBulanView(2, reminders);
      assert.equal(bulan.toHTML(), bulan.render());
    });

    test('render HTML tanpa pengingat hanya menampilkan hari-tanggal', () => {
      const bulan = createBulanView(2, []);
      const html = bulan.render();
      assert.ok(html.includes('Maret'));
      assert.ok(html.includes('1–7 Maret'));
      assert.ok(html.includes('Sen 1'));
    });

    test('render HTML Februari berisi 28 tanggal (non-leap year)', () => {
      const bulan = createBulanView(1);
      const html = bulan.render();
      assert.ok(html.includes('28'));
    });
  });

  describe('Edge cases', () => {
    test('semua bulan di 2027 bisa di-render', () => {
      for (let m = 0; m < 12; m++) {
        const bulan = createBulanView(m);
        const html = bulan.render();
        assert.ok(html.includes(bulan.bulan));
      }
    });

    test('reminder pada hari pertama bulan', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 1), judul: 'Rapat' }];
      const bulan = createBulanView(2, reminders);
      const key = new Date(2027, 2, 1).getTime();
      assert.ok(bulan.remindersByDate[key]);
    });

    test('reminder pada hari terakhir bulan', () => {
      const reminders = [{ tanggal: new Date(2027, 2, 31), judul: 'Rapat' }];
      const bulan = createBulanView(2, reminders);
      const key = new Date(2027, 2, 31).getTime();
      assert.ok(bulan.remindersByDate[key]);
    });

    test('Januari 2027 memiliki 31 hari', () => {
      const bulan = createBulanView(0);
      let count = 0;
      Object.values(bulan.weeks).forEach(week => {
        count += week.length;
      });
      assert.equal(count, 31);
    });
  });
});
