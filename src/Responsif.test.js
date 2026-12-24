// @vitest-environment node
import { test, describe } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../prototipe/index.html', import.meta.url), 'utf8');

const aturan = (selektor) => {
  const awal = html.indexOf(`${selektor}{`);
  assert.notEqual(awal, -1, `aturan CSS ${selektor} tidak ditemukan`);
  return html.slice(awal, html.indexOf('}', awal));
};

describe('Responsif prototipe', () => {
  test('viewport meta terpasang', () => {
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  });

  test('ada breakpoint mobile 720px', () => {
    assert.match(html, /@media \(max-width:720px\)/);
  });

  test('menu navigasi memiliki target ketuk minimal 44px', () => {
    assert.match(aturan('nav.menu label'), /min-height:44px/);
  });

  test('tombol memiliki target ketuk minimal 44px', () => {
    const css = aturan('.btn');
    assert.match(css, /min-height:44px/);
    assert.match(css, /min-width:44px/);
  });

  test('kolom isian memiliki tinggi minimal 44px', () => {
    assert.match(aturan('.input'), /min-height:44px/);
  });
});
