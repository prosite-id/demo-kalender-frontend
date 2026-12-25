import { useMemo } from 'react';
import { YEAR, MONTHS, daysInMonth, isoDate, shortDate } from '../dates';
import type { Reminder } from '../reminders';
import '../styles/Kalender.css';

interface KalenderProps {
  /** In order of date. */
  reminders: Reminder[];
  onMonthSelect?: (monthIndex: number) => void;
  onAddReminder?: () => void;
}

export default function Kalender({ reminders, onMonthSelect, onAddReminder }: KalenderProps) {
  const now = new Date();
  const today = isoDate(now);
  const currentMonth = now.getMonth();
  const stats = useMemo(() => {
    const monthlyStats = MONTHS.map((name, month) => {
      const monthReminders = reminders.filter((r) => Number(r.date.split('-')[1]) === month + 1);
      return { month, name, count: monthReminders.length, earliest: monthReminders[0]?.date };
    });
    return { monthlyStats, nearest: reminders.find((r) => r.date >= today)?.date };
  }, [reminders, today]);

  return (
    <div className="kalender">
      <div className="kalender__stats">
        <div className="stat">
          <b>{reminders.length}</b>
          <span>Total pengingat 2027</span>
        </div>
        <div className="stat">
          <b>{stats.monthlyStats[currentMonth].count}</b>
          <span>Pengingat bulan ini</span>
        </div>
        <div className="stat">
          <b>{stats.nearest ? `${shortDate(stats.nearest)} ${YEAR}` : '–'}</b>
          <span>Pengingat terdekat</span>
        </div>
      </div>

      <div className="kalender__tabel">
        <table>
          <thead>
            <tr>
              <th>Bulan</th>
              <th>Jumlah Hari</th>
              <th>Pengingat</th>
              <th>Terdekat</th>
            </tr>
          </thead>
          <tbody>
            {stats.monthlyStats.map((stat) => (
              <tr
                key={stat.month}
                onClick={() => onMonthSelect?.(stat.month)}
                style={{ cursor: onMonthSelect ? 'pointer' : 'default' }}
              >
                <td>{stat.name}</td>
                <td>{daysInMonth(stat.month)}</td>
                <td>{stat.count}</td>
                <td>{stat.earliest ? shortDate(stat.earliest) : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="kalender__aksi">
        <button className="btn btn-primary" onClick={() => onMonthSelect?.(currentMonth)}>Buka Bulan Ini</button>
        <button className="btn btn-secondary" onClick={onAddReminder}>Tambah Pengingat</button>
      </div>
    </div>
  );
}
