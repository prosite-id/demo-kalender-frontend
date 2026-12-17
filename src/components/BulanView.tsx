import { useMemo } from 'react';
import '../styles/BulanView.css';

interface Reminder {
  tanggal: Date;
  judul: string;
}

interface BulanViewProps {
  monthIndex: number;
  reminders: Reminder[];
  onNavigate?: (direction: 'prev' | 'next') => void;
  onBack?: () => void;
  onAddReminder?: () => void;
}

const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const HARI_PER_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const TAHUN = 2027;

function getWeekNumber(date: Date): number {
  return Math.ceil(date.getDate() / 7);
}

export default function BulanView({
  monthIndex,
  reminders,
  onNavigate,
  onBack,
  onAddReminder,
}: BulanViewProps) {
  const data = useMemo(() => {
    const tanggalList = Array.from({ length: HARI_PER_BULAN[monthIndex] }, (_, i) =>
      new Date(TAHUN, monthIndex, i + 1)
    );

    const weeks: Record<number, Date[]> = {};
    tanggalList.forEach((date) => {
      const weekNum = getWeekNumber(date);
      if (!weeks[weekNum]) weeks[weekNum] = [];
      weeks[weekNum].push(date);
    });

    const remindersByDate: Record<number, Reminder[]> = {};
    reminders.forEach((reminder) => {
      if (
        reminder.tanggal.getMonth() === monthIndex &&
        reminder.tanggal.getFullYear() === TAHUN
      ) {
        const key = reminder.tanggal.getTime();
        if (!remindersByDate[key]) remindersByDate[key] = [];
        remindersByDate[key].push(reminder);
      }
    });

    return { weeks, remindersByDate };
  }, [monthIndex, reminders]);

  const prevMonth = monthIndex === 0 ? 'Desember' : BULAN_INDO[monthIndex - 1];
  const nextMonth = monthIndex === 11 ? 'Januari' : BULAN_INDO[monthIndex + 1];

  return (
    <div className="bulan-view">
      <div className="bulan-view__header">
        <button onClick={onBack} className="btn btn-secondary">
          ← Kembali
        </button>
        <h2 className="bulan-view__judul">{BULAN_INDO[monthIndex]} {TAHUN}</h2>
      </div>

      <div className="bulan-view__navigasi">
        <button onClick={() => onNavigate?.('prev')} className="btn btn-secondary">
          ‹ {prevMonth}
        </button>
        <button onClick={() => onNavigate?.('next')} className="btn btn-secondary">
          {nextMonth} ›
        </button>
      </div>

      <div className="bulan-view__weeks">
        {Object.keys(data.weeks)
          .sort((a, b) => Number(a) - Number(b))
          .map((weekNum) => {
            const tanggalInWeek = data.weeks[Number(weekNum)];
            const firstTgl = tanggalInWeek[0].getDate();
            const lastTgl = tanggalInWeek[tanggalInWeek.length - 1].getDate();

            return (
              <div key={weekNum} className="bulan-view__week">
                <h3 className="bulan-view__week-title">
                  Minggu {weekNum} ({firstTgl}–{lastTgl} {BULAN_INDO[monthIndex]})
                </h3>
                <p className="bulan-view__week-dates">
                  {tanggalInWeek
                    .map((date) => {
                      const hari = HARI_INDO[date.getDay()].substring(0, 3);
                      const tgl = date.getDate();
                      const hasReminder = data.remindersByDate[date.getTime()]
                        ? ' ●'
                        : '';
                      return `${hari} ${tgl}${hasReminder}`;
                    })
                    .join(' · ')}
                </p>
              </div>
            );
          })}
      </div>

      <p className="bulan-view__keterangan">
        ● = tanggal yang memiliki pengingat. Ketuk tanggal untuk melihat detailnya.
      </p>

      <div className="bulan-view__aksi">
        <button className="btn btn-primary" onClick={onAddReminder}>
          + Tambah Pengingat
        </button>
      </div>
    </div>
  );
}
