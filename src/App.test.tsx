import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import App from './App';
import type { Reminder } from './reminders';

/** The whole application against a stand-in for `/api/reminders`. */
const reminder = (r: Partial<Reminder>): Reminder => ({ id: 1, date: '2027-03-03', time: '08:00', title: 'Rapat tim', notes: '', color: '#3b82f6', ...r });
const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

let stored: Reminder[];
let onGet: () => Promise<Response>;
let onPost: (body: Omit<Reminder, 'id'>) => Promise<Response>;
const request = vi.fn(async (url: string, init?: RequestInit) => {
  expect(url).toBe('/api/reminders');
  return init?.method === 'POST' ? onPost(JSON.parse(String(init.body))) : onGet();
});

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2026, 11, 25, 10), toFake: ['Date'] });
  stored = [];
  onGet = async () => json(200, stored);
  onPost = async (body) => {
    const saved = { id: stored.length + 1, ...body };
    stored.push(saved);
    return json(201, saved);
  };
  request.mockClear();
  vi.stubGlobal('fetch', request);
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); });

const open = async (...reminders: Partial<Reminder>[]) => {
  stored = reminders.map((r, i) => reminder({ id: i + 1, ...r }));
  render(<App />);
  await screen.findByText('Total pengingat 2027');
};
const button = (name: string | RegExp) => screen.getByRole('button', { name });
const stat = (label: string) => screen.getByText(label).parentElement!.querySelector('b')!.textContent;
const openMonth = (name: string) => fireEvent.click(screen.getByRole('cell', { name }));
const openDate = (month: string, date: RegExp) => { openMonth(month); fireEvent.click(button(date)); };
const form = () => within(screen.getByRole('dialog'));
const fill = (label: RegExp, value: string) => fireEvent.change(form().getByLabelText(label), { target: { value } });
const save = () => fireEvent.click(form().getByRole('button', { name: 'Simpan Pengingat' }));
const posts = () => request.mock.calls.filter(([, init]) => init?.method === 'POST');

describe('loading', () => {
  test('shows what the server has, and no samples of its own', async () => {
    await open();
    expect(stat('Total pengingat 2027')).toBe('0');
    cleanup();
    await open({ date: '2027-03-03' }, { date: '2027-12-31' });
    expect(stat('Total pengingat 2027')).toBe('2');
    expect(stat('Pengingat bulan ini')).toBe('1');
  });

  test('says so while it waits', async () => {
    onGet = () => new Promise(() => {});
    render(<App />);
    expect(screen.getByRole('status').textContent).toMatch(/Memuat pengingat/);
    expect(screen.queryByText('Total pengingat 2027')).toBeNull();
  });

  test.each<[string, () => Promise<Response>]>([
    ['no connection', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['a server that is not there', async () => json(503, { error: 'preview backend unavailable' })],
    ['a page instead of data', async () => new Response('<!doctype html>', { status: 200 })],
    ['something else than a list', async () => json(200, { message: 'reminders endpoint' })],
  ])('%s: a message with "Coba lagi" that loads again', async (_name, failure) => {
    onGet = failure;
    render(<App />);
    expect((await screen.findByRole('alert')).textContent).toMatch(/Pengingat belum bisa dimuat/);
    expect(document.body.textContent).not.toMatch(/unavailable|fetch|JSON/);
    expect(screen.queryByText('Total pengingat 2027')).toBeNull();
    stored = [reminder({})];
    onGet = async () => json(200, stored);
    fireEvent.click(button('Coba lagi'));
    await screen.findByText('Total pengingat 2027');
    expect(stat('Total pengingat 2027')).toBe('1');
    expect(screen.queryByRole('alert')).toBeNull();
  });
});

describe('year', () => {
  test('the nearest reminder is the first one from today on, in any month', async () => {
    await open({ date: '2027-03-03' }, { date: '2027-06-20' });
    expect(stat('Pengingat terdekat')).toBe('3 Mar 2027');
    cleanup();
    vi.setSystemTime(new Date(2027, 2, 3, 23, 59));
    await open({ date: '2027-03-02' }, { date: '2027-03-03' }, { date: '2027-06-20' });
    expect(stat('Pengingat terdekat')).toBe('3 Mar 2027');
    cleanup();
    vi.setSystemTime(new Date(2027, 2, 4));
    await open({ date: '2027-03-03' }, { date: '2027-06-20' });
    expect(stat('Pengingat terdekat')).toBe('20 Jun 2027');
    cleanup();
    vi.setSystemTime(new Date(2028, 0, 1));
    await open({ date: '2027-03-03' });
    expect(stat('Pengingat terdekat')).toBe('–');
  });

  test('"Buka Bulan Ini" opens the current month of 2027', async () => {
    await open();
    fireEvent.click(button('Buka Bulan Ini'));
    expect(screen.getByRole('heading', { name: 'Desember 2027' })).toBeTruthy();
  });
});

describe('month', () => {
  test('every date can be opened, and says how many reminders it has', async () => {
    await open({ date: '2027-03-03' }, { date: '2027-03-03' }, { date: '2027-03-31' });
    openMonth('Maret');
    expect(screen.getAllByRole('button', { name: / Maret 2027/ })).toHaveLength(31);
    expect(button('Rabu, 3 Maret 2027, 2 pengingat')).toBeTruthy();
    expect(button('Rabu, 31 Maret 2027, 1 pengingat')).toBeTruthy();
    expect(button('Senin, 1 Maret 2027').textContent).not.toMatch(/●/);
    openMonthByNavigation();
  });
  const openMonthByNavigation = () => {
    fireEvent.click(button(/‹ Februari/));
    expect(screen.getAllByRole('button', { name: / Februari 2027/ })).toHaveLength(28);
  };
});

describe('date', () => {
  test('lists its reminders in order, times written with a dot', async () => {
    await open(
      { date: '2027-03-03', time: '', title: 'Beli kado' },
      { date: '2027-03-03', time: '08:00', title: 'Rapat tim', notes: 'Ruang rapat lantai 2' },
      { date: '2027-03-03', time: '13:30', title: 'Kirim penawaran' },
      { date: '2027-03-04', time: '07:00', title: 'Lain hari' },
    );
    openDate('Maret', /^Rabu, 3 Maret 2027/);
    expect(screen.getByRole('heading', { name: 'Rabu, 3 Maret 2027' })).toBeTruthy();
    expect(stat('Pengingat hari ini')).toBe('3');
    expect(stat('Pukul paling awal')).toBe('08.00');
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['Beli kado', '08.00 · Rapat tim', '13.30 · Kirim penawaran']);
    expect(screen.getByText('Ruang rapat lantai 2')).toBeTruthy();
    fireEvent.click(button('Kembali ke Bulan'));
    expect(screen.getByRole('heading', { name: 'Maret 2027' })).toBeTruthy();
  });

  test('an empty date says so and can be filled at once', async () => {
    await open();
    openDate('Februari', /^Minggu, 28 Februari 2027/);
    expect(screen.getByText('Belum ada pengingat pada tanggal ini.')).toBeTruthy();
    fireEvent.click(button('Tambah Pengingat'));
    expect((form().getByLabelText(/^Tanggal/) as HTMLInputElement).value).toBe('2027-02-28');
    fill(/^Judul/, 'Bayar sewa');
    save();
    expect(await screen.findByRole('heading', { name: '09.00 · Bayar sewa' })).toBeTruthy();
    expect(screen.queryByText('Belum ada pengingat pada tanggal ini.')).toBeNull();
  });
});

describe('adding', () => {
  const openForm = async () => {
    await open({ date: '2027-03-03', time: '10:00', title: 'Kedua' });
    fireEvent.click(button('Tambah Pengingat'));
  };

  test('closes after the server has it, and shows it once, in its place', async () => {
    await openForm();
    fill(/^Tanggal/, '2027-03-03');
    fill(/^Jam/, '08:00');
    fill(/^Judul/, '  Pertama  ');
    fill(/^Catatan/, 'Bawa laptop');
    fireEvent.click(form().getByRole('button', { name: 'Warna Hijau' }));
    expect(form().getByText(/akan tampil pada/).textContent).toBe('Pengingat "  Pertama  " akan tampil pada Rabu, 3 Maret 2027 pukul 08.00 dengan penanda hijau.');
    save();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(JSON.parse(String(posts()[0]![1]!.body))).toEqual({ date: '2027-03-03', time: '08:00', title: 'Pertama', notes: 'Bawa laptop', color: '#10b981' });
    expect(stat('Total pengingat 2027')).toBe('2');
    openDate('Maret', /^Rabu, 3 Maret 2027/);
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['08.00 · Pertama', '10.00 · Kedua']);
  });

  test('cannot be sent twice or closed while it is being saved', async () => {
    await openForm();
    let answer: (r: Response) => void = () => {};
    onPost = () => new Promise((resolve) => { answer = resolve; });
    fill(/^Judul/, 'Rapat');
    save();
    const saving = await form().findByRole<HTMLButtonElement>('button', { name: 'Menyimpan…' });
    expect(saving.disabled).toBe(true);
    fireEvent.submit(saving.closest('form')!);
    fireEvent.click(form().getByRole('button', { name: 'Batal' }));
    fireEvent.click(screen.getByRole('dialog').parentElement!);
    expect(posts()).toHaveLength(1);
    expect(screen.getByRole('dialog')).toBeTruthy();
    answer(json(201, reminder({ id: 9, title: 'Rapat' })));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });

  test.each<[string, () => Promise<Response>, RegExp]>([
    ['refused', async () => json(400, { error: 'Judul paling banyak 100 karakter.' }), /^Judul paling banyak 100 karakter\.$/],
    ['no connection', () => Promise.reject(new TypeError('Failed to fetch')), /belum tersimpan/],
    ['server down', async () => json(503, { error: 'preview backend unavailable' }), /belum tersimpan/],
    ['an answer that is not a reminder', async () => new Response('<!doctype html>', { status: 200 }), /belum tersimpan/],
  ])('%s: keeps what was typed, says why, and can be sent again', async (_name, failure, message) => {
    await openForm();
    const works = onPost;
    onPost = failure;
    fill(/^Judul/, 'Rapat');
    fill(/^Catatan/, 'Jangan hilang');
    save();
    expect((await form().findByRole('alert')).textContent).toMatch(message);
    expect((form().getByLabelText(/^Judul/) as HTMLInputElement).value).toBe('Rapat');
    expect((form().getByLabelText(/^Catatan/) as HTMLTextAreaElement).value).toBe('Jangan hilang');
    onPost = works;
    save();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(stat('Total pengingat 2027')).toBe('2');
  });

  test('an empty title or another year is stopped before it is sent', async () => {
    await openForm();
    save();
    expect(form().getByText('Judul pengingat tidak boleh kosong.')).toBeTruthy();
    fill(/^Judul/, 'Rapat');
    for (const date of ['2026-12-31', '']) {
      fill(/^Tanggal/, date);
      save();
      expect(form().getByText('Pengingat hanya dapat ditambahkan untuk tahun 2027.')).toBeTruthy();
    }
    expect(posts()).toHaveLength(0);
  });

  test('takes a reminder without a time', async () => {
    await openForm();
    fill(/^Jam/, '');
    fill(/^Judul/, 'Rapat');
    expect(form().getByText(/akan tampil pada/).textContent).not.toMatch(/pukul/);
    save();
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    expect(JSON.parse(String(posts()[0]![1]!.body)).time).toBe('');
  });
});
