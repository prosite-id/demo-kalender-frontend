export interface Reminder {
  id: number;
  /** `2027-03-03` */
  date: string;
  /** `08:00`, or empty for a reminder without a time. */
  time: string;
  title: string;
  notes: string;
  color: string;
}
export type NewReminder = Omit<Reminder, 'id'>;

/** The backend of this project answers here, next to the page itself. */
const REMINDERS_URL = '/api/reminders';
const NOT_LOADED = 'Pengingat belum bisa dimuat. Periksa koneksi internet, lalu coba lagi.';
const NOT_SAVED = 'Pengingat belum tersimpan. Periksa koneksi internet, lalu coba lagi.';

const inOrder = (reminders: Reminder[]): Reminder[] =>
  [...reminders].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time) || a.id - b.id);

export const withReminder = (reminders: Reminder[], added: Reminder): Reminder[] => inOrder([...reminders, added]);

/** Every reminder, in order of date and time. An error carries a message for the user. */
export async function loadReminders(): Promise<Reminder[]> {
  try {
    const response = await fetch(REMINDERS_URL);
    const body: unknown = await response.json();
    if (response.ok && Array.isArray(body)) return inOrder(body as Reminder[]);
  } catch { /* told below, like any other answer that is not the list */ }
  throw new Error(NOT_LOADED);
}

/** Saves a reminder and gives it back as stored. Only a refusal (400) carries the server's own message, which is written for the user. */
export async function saveReminder(reminder: NewReminder): Promise<Reminder> {
  let refusal: string | undefined;
  try {
    const response = await fetch(REMINDERS_URL, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reminder),
    });
    const body = (await response.json()) as Partial<Reminder> & { error?: string };
    if (response.ok && typeof body.id === 'number') return body as Reminder;
    if (response.status === 400) refusal = body.error;
  } catch { /* told below */ }
  throw new Error(refusal || NOT_SAVED);
}
