import { useMemo } from 'react';
import { YEAR, MONTHS, DAYS, daysInMonth, isoDate, longDate } from '../dates';
import type { Reminder } from '../reminders';
import '../styles/BulanView.css';

interface BulanViewProps {
  monthIndex: number;
  reminders: Reminder[];
  onNavigate?: (direction: 'prev' | 'next') => void;
  onDateSelect?: (date: string) => void;
  onBack?: () => void;
  onAddReminder?: () => void;
}

function getWeekNumber(date: Date): number {
  return Math.ceil(date.getDate() / 7);
}

export default function BulanView({
  monthIndex,
  reminders,
  onNavigate,
  onDateSelect,
  onBack,
  onAddReminder,
}: BulanViewProps) {
  const data = useMemo(() => {
    const tanggalList = Array.from({ length: daysInMonth(monthIndex) }, (_, i) =>
      new Date(YEAR, monthIndex, i + 1)
    );

    const weeks: Record<number, Date[]> = {};
    tanggalList.forEach((date) => {
      const weekNum = getWeekNumber(date);
      if (!weeks[weekNum]) weeks[weekNum] = [];
      weeks[weekNum].push(date);
    });

    const remindersByDate: Record<string, Reminder[]> = {};
    reminders.forEach((r) => (remindersByDate[r.date] ??= []).push(r));

    return { weeks, remindersByDate };
  }, [monthIndex, reminders]);

  const prevMonth = MONTHS[(monthIndex + 11) % 12];
  const nextMonth = MONTHS[(monthIndex + 1) % 12];

  return (
    <div className="bulan-view">
      <div className="bulan-view__header">
        <button onClick={onBack} className="btn btn-secondary">
          ← Kembali
        </button>
        <h2 className="bulan-view__judul">{MONTHS[monthIndex]} {YEAR}</h2>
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
                  Minggu {weekNum} ({firstTgl}–{lastTgl} {MONTHS[monthIndex]})
                </h3>
                <div className="bulan-view__week-dates">
                  {tanggalInWeek.map((date) => {
                    const iso = isoDate(date);
                    const found = data.remindersByDate[iso];
                    return (
                      <button
                        key={iso}
                        type="button"
                        className="bulan-view__date"
                        aria-label={longDate(iso) + (found ? `, ${found.length} pengingat` : '')}
                        onClick={() => onDateSelect?.(iso)}
                      >
                        <span>{DAYS[date.getDay()].substring(0, 3)}</span>
                        <b>{date.getDate()}</b>
                        {found && <span className="bulan-view__dot" style={{ color: found[0].color }}>●</span>}
                      </button>
                    );
                  })}
                </div>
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
