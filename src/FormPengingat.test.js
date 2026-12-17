import { test, describe } from 'node:test';
import assert from 'node:assert';
import { createFormPengingat } from './FormPengingat.js';

describe('FormPengingat', () => {
  describe('createFormPengingat', () => {
    test('membuat form pengingat dengan tanggal valid', () => {
      const tanggal = new Date(2027, 2, 3);
      const form = createFormPengingat(tanggal);
      assert.ok(form);
      assert.ok(form.tanggal instanceof Date);
      assert.equal(form.jam, '08.00');
      assert.equal(form.judul, '');
      assert.equal(form.catatan, '');
      assert.equal(form.warna, 'Biru');
    });

    test('validasi tanggal harus Date object', () => {
      assert.throws(
        () => createFormPengingat('2027-03-03'),
        { message: /Tanggal harus berupa Date object/ }
      );
    });

    test('validasi tanggal harus tahun 2027', () => {
      assert.throws(
        () => createFormPengingat(new Date(2026, 2, 3)),
        { message: /Tanggal harus dalam tahun 2027/ }
      );
    });

    test('validasi tanggal tidak boleh tahun 2028', () => {
      assert.throws(
        () => createFormPengingat(new Date(2028, 2, 3)),
        { message: /Tanggal harus dalam tahun 2027/ }
      );
    });
  });

  describe('setJam', () => {
    test('set jam valid HH.MM', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30');
      assert.equal(form.jam, '14.30');
    });

    test('set jam 00.00 diterima', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('00.00');
      assert.equal(form.jam, '00.00');
    });

    test('set jam 23.59 diterima', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('23.59');
      assert.equal(form.jam, '23.59');
    });

    test('validasi jam format invalid ditolak', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.throws(
        () => form.setJam('1430'),
        { message: /Jam harus format HH.MM/ }
      );
    });

    test('validasi jam 24.00 ditolak', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.throws(
        () => form.setJam('24.00'),
        { message: /Jam harus 00.00-23.59/ }
      );
    });

    test('setJam mengembalikan this untuk chaining', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const result = form.setJam('14.30');
      assert.equal(result, form);
    });
  });

  describe('setJudul', () => {
    test('set judul valid', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJudul('Rapat tim pemasaran');
      assert.equal(form.judul, 'Rapat tim pemasaran');
    });

    test('validasi judul harus string', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.throws(
        () => form.setJudul(123),
        { message: /Judul harus string/ }
      );
    });

    test('judul dengan 100 karakter diterima', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const judul100 = 'a'.repeat(100);
      form.setJudul(judul100);
      assert.equal(form.judul.length, 100);
    });

    test('judul lebih dari 100 karakter ditolak', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const judul101 = 'a'.repeat(101);
      assert.throws(
        () => form.setJudul(judul101),
        { message: /Judul maksimal 100 karakter/ }
      );
    });

    test('setJudul mengembalikan this untuk chaining', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const result = form.setJudul('Rapat');
      assert.equal(result, form);
    });
  });

  describe('setCatatan', () => {
    test('set catatan valid', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setCatatan('Bahas rencana promo');
      assert.equal(form.catatan, 'Bahas rencana promo');
    });

    test('validasi catatan harus string', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.throws(
        () => form.setCatatan(123),
        { message: /Catatan harus string/ }
      );
    });

    test('catatan dengan 500 karakter diterima', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const catatan500 = 'a'.repeat(500);
      form.setCatatan(catatan500);
      assert.equal(form.catatan.length, 500);
    });

    test('catatan lebih dari 500 karakter ditolak', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const catatan501 = 'a'.repeat(501);
      assert.throws(
        () => form.setCatatan(catatan501),
        { message: /Catatan maksimal 500 karakter/ }
      );
    });

    test('catatan kosong diterima', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setCatatan('');
      assert.equal(form.catatan, '');
    });

    test('setCatatan mengembalikan this untuk chaining', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const result = form.setCatatan('Catatan');
      assert.equal(result, form);
    });
  });

  describe('setWarna', () => {
    test('set warna Biru', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setWarna('Biru');
      assert.equal(form.warna, 'Biru');
    });

    test('set warna Merah', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setWarna('Merah');
      assert.equal(form.warna, 'Merah');
    });

    test('validasi warna harus dari daftar', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.throws(
        () => form.setWarna('Merah Muda'),
        { message: /Warna harus salah satu dari/ }
      );
    });

    test('setWarna mengembalikan this untuk chaining', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const result = form.setWarna('Merah');
      assert.equal(result, form);
    });
  });

  describe('Method chaining', () => {
    test('chain multiple setters', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat').setCatatan('Penting').setWarna('Merah');

      assert.equal(form.jam, '14.30');
      assert.equal(form.judul, 'Rapat');
      assert.equal(form.catatan, 'Penting');
      assert.equal(form.warna, 'Merah');
    });
  });

  describe('getData', () => {
    test('getData mengembalikan object dengan semua field', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat').setCatatan('Penting').setWarna('Merah');

      const data = form.getData();
      assert.ok(data.tanggal instanceof Date);
      assert.equal(data.jam, '14.30');
      assert.equal(data.judul, 'Rapat');
      assert.equal(data.catatan, 'Penting');
      assert.equal(data.warna, 'Merah');
    });

    test('getData tidak mengubah form state', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat');

      const data1 = form.getData();
      form.setJudul('Rapat baru');
      const data2 = form.getData();

      assert.equal(data1.judul, 'Rapat');
      assert.equal(data2.judul, 'Rapat baru');
    });
  });

  describe('isValid', () => {
    test('form invalid tanpa judul', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.equal(form.isValid(), false);
    });

    test('form valid dengan jam dan judul', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat');
      assert.equal(form.isValid(), true);
    });

    test('form valid dengan semua field', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat').setCatatan('Penting').setWarna('Merah');
      assert.equal(form.isValid(), true);
    });

    test('form invalid dengan jam invalid', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.jam = '25.00';
      form.setJudul('Rapat');
      assert.equal(form.isValid(), false);
    });

    test('form invalid dengan judul terlalu panjang', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.judul = 'a'.repeat(101);
      assert.equal(form.isValid(), false);
    });

    test('form invalid dengan catatan terlalu panjang', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30').setJudul('Rapat');
      form.catatan = 'a'.repeat(501);
      assert.equal(form.isValid(), false);
    });
  });

  describe('Render HTML', () => {
    test('render menghasilkan string HTML', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(typeof html === 'string');
      assert.ok(html.includes('form-pengingat'));
    });

    test('render HTML berisi judul form', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Tambah Pengingat'));
    });

    test('render HTML berisi field tanggal', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('03/03/2027'));
    });

    test('render HTML berisi field jam', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('14.30');
      const html = form.render();
      assert.ok(html.includes('14.30'));
    });

    test('render HTML berisi field judul', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJudul('Rapat tim');
      const html = form.render();
      assert.ok(html.includes('Rapat tim'));
    });

    test('render HTML berisi dropdown warna', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Biru'));
      assert.ok(html.includes('Merah'));
      assert.ok(html.includes('Hijau'));
    });

    test('render HTML berisi tombol Simpan dan Batal', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Simpan'));
      assert.ok(html.includes('Batal'));
    });

    test('render HTML berisi pratinjau', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Pratinjau'));
    });

    test('pratinjau awal meminta isi judul', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Isi judul pengingat untuk melihat pratinjau'));
    });

    test('pratinjau dengan judul menampilkan detail', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJam('08.00').setJudul('Rapat tim pemasaran').setWarna('Biru');
      const html = form.render();
      assert.ok(html.includes('Rapat tim pemasaran'));
      assert.ok(html.includes('Rabu, 3 Maret 2027'));
      assert.ok(html.includes('08.00'));
      assert.ok(html.includes('biru'));
    });

    test('judul dengan HTML tags di-escape (XSS prevention)', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJudul('<script>alert("xss")</script>');
      const html = form.render();
      assert.ok(html.includes('&lt;script&gt;'));
      assert.ok(!html.includes('<script>'));
    });

    test('catatan dengan HTML tags di-escape (XSS prevention)', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJudul('Rapat').setCatatan('<img src=x onerror="alert(1)">');
      const html = form.render();
      assert.ok(html.includes('&lt;img'));
      assert.ok(!html.includes('<img'));
    });

    test('toHTML() sama dengan render()', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      form.setJudul('Rapat');
      assert.equal(form.toHTML(), form.render());
    });
  });

  describe('Format tanggal', () => {
    test('tanggal 3 Maret 2027 diformat 03/03/2027', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('03/03/2027'));
    });

    test('tanggal 25 Desember 2027 diformat 25/12/2027', () => {
      const form = createFormPengingat(new Date(2027, 11, 25));
      const html = form.render();
      assert.ok(html.includes('25/12/2027'));
    });

    test('tanggal 1 Januari 2027 diformat 01/01/2027', () => {
      const form = createFormPengingat(new Date(2027, 0, 1));
      const html = form.render();
      assert.ok(html.includes('01/01/2027'));
    });
  });

  describe('Edge cases', () => {
    test('warna default adalah Biru', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      assert.equal(form.warna, 'Biru');
    });

    test('all WARNA_PENANDA tersedia di dropdown', () => {
      const form = createFormPengingat(new Date(2027, 2, 3));
      const html = form.render();
      assert.ok(html.includes('Merah'));
      assert.ok(html.includes('Hijau'));
      assert.ok(html.includes('Kuning'));
      assert.ok(html.includes('Ungu'));
      assert.ok(html.includes('Oranye'));
    });
  });
});
