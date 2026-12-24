export const YEAR = 2027;
export const MONTHS = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
export const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/** Dates travel as text (`2027-03-03`), so a time zone never moves them to another day. */
export const isoDate = (date: Date): string =>
  [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');

export const daysInMonth = (month: number): number => new Date(YEAR, month + 1, 0).getDate();

/** `2027-03-03` → `3 Mar` */
export function shortDate(iso: string): string {
  const [, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1].substring(0, 3)}`;
}

/** `2027-03-03` → `Rabu, 3 Maret 2027` */
export function longDate(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number);
  return `${DAYS[new Date(year, month - 1, day).getDay()]}, ${day} ${MONTHS[month - 1]} ${year}`;
}

/** `08:00` → `08.00` */
export const clock = (time: string): string => time.replace(':', '.');
