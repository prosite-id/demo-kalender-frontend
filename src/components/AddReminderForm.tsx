import { useState } from 'react';
import { YEAR, clock, longDate } from '../dates';
import type { NewReminder } from '../reminders';
import '../styles/AddReminderForm.css';

interface AddReminderFormProps {
  /** `2027-03-03`: the date that was chosen before the form was opened. */
  initialDate?: string;
  /** Saves the reminder. When it fails, the form stays open and shows the message of the error. */
  onSave: (reminder: NewReminder) => Promise<void>;
  onCancel: () => void;
}

const WARNA_PENANDA = [
  { name: 'Biru', value: '#3b82f6' },
  { name: 'Merah', value: '#ef4444' },
  { name: 'Hijau', value: '#10b981' },
  { name: 'Ungu', value: '#8b5cf6' },
  { name: 'Oranye', value: '#f97316' },
  { name: 'Pink', value: '#ec4899' },
];

export default function AddReminderForm({ initialDate, onSave, onCancel }: AddReminderFormProps) {
  const [tanggal, setTanggal] = useState<string>(initialDate ?? `${YEAR}-01-01`);
  const [jam, setJam] = useState<string>('09:00');
  const [judul, setJudul] = useState<string>('');
  const [catatan, setCatatan] = useState<string>('');
  const [warna, setWarna] = useState<string>('#3b82f6');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!judul.trim()) {
      newErrors.judul = 'Judul pengingat tidak boleh kosong.';
    }

    const [year] = tanggal.split('-').map(Number);
    if (year !== YEAR) {
      newErrors.tanggal = 'Pengingat hanya dapat ditambahkan untuk tahun 2027.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (saving || !validateForm()) return;

    setSaving(true);
    setSaveError('');
    try {
      await onSave({ date: tanggal, time: jam, title: judul.trim(), notes: catatan.trim(), color: warna });
    } catch (error) {
      setSaveError((error as Error).message);
      setSaving(false);
    }
  };
  /** Not while it is being saved: nobody would see whether that worked. */
  const close = () => {
    if (!saving) onCancel();
  };

  return (
    <div className="add-reminder-form__overlay" onClick={close}>
      <div className="add-reminder-form__modal" role="dialog" aria-modal="true" aria-label="Tambah Pengingat" onClick={(e) => e.stopPropagation()}>
        <div className="add-reminder-form__header">
          <h2>Tambah Pengingat</h2>
          <button
            type="button"
            className="add-reminder-form__close"
            onClick={close}
            disabled={saving}
            aria-label="Tutup form"
          >
            ✕
          </button>
        </div>

        {/* noValidate: our own messages below the fields, instead of the browser's bubble. */}
        <form onSubmit={handleSubmit} className="add-reminder-form__form" noValidate>
          <div className="add-reminder-form__fields">
            <div className="add-reminder-form__field">
              <label htmlFor="tanggal">Tanggal</label>
              <input
                id="tanggal"
                type="date"
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                min="2027-01-01"
                max="2027-12-31"
                aria-describedby={errors.tanggal ? 'tanggal-error' : undefined}
              />
              {errors.tanggal && (
                <span id="tanggal-error" className="add-reminder-form__error">
                  {errors.tanggal}
                </span>
              )}
            </div>

            <div className="add-reminder-form__field">
              <label htmlFor="jam">Jam</label>
              <input
                id="jam"
                type="time"
                value={jam}
                onChange={(e) => setJam(e.target.value)}
              />
            </div>

            <div className="add-reminder-form__field add-reminder-form__field--full">
              <label htmlFor="judul">Judul <span className="add-reminder-form__required">*</span></label>
              <input
                id="judul"
                type="text"
                placeholder="Contoh: Rapat Tim"
                value={judul}
                maxLength={100}
                onChange={(e) => setJudul(e.target.value)}
                aria-describedby={errors.judul ? 'judul-error' : undefined}
              />
              {errors.judul && (
                <span id="judul-error" className="add-reminder-form__error">
                  {errors.judul}
                </span>
              )}
            </div>

            <div className="add-reminder-form__field add-reminder-form__field--full">
              <label htmlFor="catatan">Catatan</label>
              <textarea
                id="catatan"
                placeholder="Catatan opsional..."
                value={catatan}
                maxLength={500}
                onChange={(e) => setCatatan(e.target.value)}
                rows={3}
              />
            </div>

            <div className="add-reminder-form__field add-reminder-form__field--full">
              <label>Warna Penanda</label>
              <div className="add-reminder-form__warna-options">
                {WARNA_PENANDA.map((w) => (
                  <button
                    key={w.value}
                    type="button"
                    className={`add-reminder-form__warna-btn ${warna === w.value ? 'active' : ''}`}
                    style={{ '--warna': w.value } as React.CSSProperties}
                    onClick={() => setWarna(w.value)}
                    title={w.name}
                    aria-label={`Warna ${w.name}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="add-reminder-form__preview">
            <p>
              Pengingat "<strong>{judul || 'Judul pengingat'}</strong>" akan tampil pada <strong>{tanggal ? longDate(tanggal) : 'tanggal yang dipilih'}</strong>
              {jam && ` pukul ${clock(jam)}`} dengan penanda {WARNA_PENANDA.find((w) => w.value === warna)?.name.toLowerCase()}.
            </p>
          </div>

          {saveError && <p className="add-reminder-form__error" role="alert">{saveError}</p>}

          <div className="add-reminder-form__actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Menyimpan…' : 'Simpan Pengingat'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={close} disabled={saving}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
