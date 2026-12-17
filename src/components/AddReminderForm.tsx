import { useState } from 'react';
import '../styles/AddReminderForm.css';

interface AddReminderFormProps {
  initialDate?: Date;
  onSave: (reminder: {
    tanggal: Date;
    jam?: string;
    judul: string;
    catatan?: string;
    warna?: string;
  }) => void;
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

const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

export default function AddReminderForm({ initialDate, onSave, onCancel }: AddReminderFormProps) {
  const defaultDate = initialDate || new Date(2027, 0, 1);

  const [tanggal, setTanggal] = useState<string>(
    `${defaultDate.getFullYear()}-${String(defaultDate.getMonth() + 1).padStart(2, '0')}-${String(defaultDate.getDate()).padStart(2, '0')}`
  );
  const [jam, setJam] = useState<string>('09:00');
  const [judul, setJudul] = useState<string>('');
  const [catatan, setCatatan] = useState<string>('');
  const [warna, setWarna] = useState<string>('#3b82f6');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!judul.trim()) {
      newErrors.judul = 'Judul pengingat tidak boleh kosong.';
    }

    const [year] = tanggal.split('-').map(Number);
    if (year !== 2027) {
      newErrors.tanggal = 'Pengingat hanya dapat ditambahkan untuk tahun 2027.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    const [year, monthStr, dayStr] = tanggal.split('-').map(Number);
    const reminderDate = new Date(year, monthStr - 1, dayStr);

    onSave({
      tanggal: reminderDate,
      jam: jam || undefined,
      judul: judul.trim(),
      catatan: catatan.trim() || undefined,
      warna: warna || undefined,
    });
  };

  const parsedDate = tanggal ? new Date(tanggal + 'T00:00:00') : new Date();
  const formattedDate = `${HARI_INDO[parsedDate.getDay()]}, ${parsedDate.getDate()} ${BULAN_INDO[parsedDate.getMonth()]} 2027`;

  return (
    <div className="add-reminder-form__overlay" onClick={onCancel}>
      <div className="add-reminder-form__modal" onClick={(e) => e.stopPropagation()}>
        <div className="add-reminder-form__header">
          <h2>Tambah Pengingat</h2>
          <button
            type="button"
            className="add-reminder-form__close"
            onClick={onCancel}
            aria-label="Tutup form"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="add-reminder-form__form">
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
              Pengingat "<strong>{judul || 'Judul pengingat'}</strong>" akan tampil pada <strong>{formattedDate}</strong>
              {jam && ` pukul ${jam.replace(':', '.')}`}
              dengan penanda berwarna.
            </p>
          </div>

          <div className="add-reminder-form__actions">
            <button type="submit" className="btn btn-primary">
              Simpan Pengingat
            </button>
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
