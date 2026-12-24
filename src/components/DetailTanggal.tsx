import { clock, longDate } from '../dates';
import type { Reminder } from '../reminders';
import '../styles/DetailTanggal.css';

interface DetailTanggalProps {
  date: string;
  /** The reminders of this date, in order of time. */
  reminders: Reminder[];
  onAddReminder: () => void;
  onBack: () => void;
}

export default function DetailTanggal({ date, reminders, onAddReminder, onBack }: DetailTanggalProps) {
  const earliest = reminders.find((r) => r.time)?.time;

  return (
    <div className="detail-tanggal">
      <h2 className="detail-tanggal__judul">{longDate(date)}</h2>

      {reminders.length === 0 ? (
        <p className="detail-tanggal__kosong">Belum ada pengingat pada tanggal ini.</p>
      ) : (
        <>
          <div className="detail-tanggal__stats">
            <div className="stat">
              <b>{reminders.length}</b>
              <span>Pengingat hari ini</span>
            </div>
            <div className="stat">
              <b>{earliest ? clock(earliest) : '–'}</b>
              <span>Pukul paling awal</span>
            </div>
          </div>
          <ul className="detail-tanggal__daftar">
            {reminders.map((r) => (
              <li key={r.id} className="detail-tanggal__item" style={{ borderLeftColor: r.color }}>
                <h3>{r.time ? `${clock(r.time)} · ${r.title}` : r.title}</h3>
                {r.notes && <p>{r.notes}</p>}
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="detail-tanggal__aksi">
        <button className="btn btn-primary" onClick={onAddReminder}>Tambah Pengingat</button>
        <button className="btn btn-secondary" onClick={onBack}>Kembali ke Bulan</button>
      </div>
    </div>
  );
}
