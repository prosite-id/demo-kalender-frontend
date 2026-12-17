import { useMemo } from 'react';
import '../styles/Kalender.css';

interface Reminder {
  tanggal: Date;
  judul: string;
}

interface KalenderProps {
  reminders: Reminder[];
  onMonthSelect?: (monthIndex: number) => void;
  onAddReminder?: () => void;
}

const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_PER_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const TAHUN = 2027;

export default function Kalender({ reminders, onMonthSelect, onAddReminder }: KalenderProps) {
  const stats = useMemo(() => {
    const totalReminders = reminders.length;
    const monthlyStats = Array.from({ length: 12 }, (_, month) => {
      const monthReminders = reminders.filter(
        (r) => r.tanggal.getMonth() === month && r.tanggal.getFullYear() === TAHUN
      );
      const count = monthReminders.length;
      const earliest = monthReminders.length > 0
        ? new Date(Math.min(...monthReminders.map((r) => r.tanggal.getTime())))
        : null;
      return { month, count, earliest };
    });

    const currentMonth = new Date().getMonth();
    const remindersThisMonth = monthlyStats[currentMonth].count;
    const earliestReminder = monthlyStats[currentMonth].earliest;

    return { totalReminders, monthlyStats, remindersThisMonth, earliestReminder };
  }, [reminders]);

  const formatDate = (date: Date) => {
    const tgl = date.getDate();
    const bln = BULAN_INDO[date.getMonth()].substring(0, 3);
    return `${tgl} ${bln} ${TAHUN}`;
  };

  return (
    <div className="kalender">
      <div className="kalender__stats">
        <div className="stat">
          <b>{stats.totalReminders}</b>
          <span>Total pengingat 2027</span>
        </div>
        <div className="stat">
          <b>{stats.remindersThisMonth}</b>
          <span>Pengingat bulan ini</span>
        </div>
        <div className="stat">
          <b>{stats.earliestReminder ? formatDate(stats.earliestReminder) : '–'}</b>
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
                <td>{BULAN_INDO[stat.month]}</td>
                <td>{HARI_PER_BULAN[stat.month]}</td>
                <td>{stat.count}</td>
                <td>{stat.earliest ? `${stat.earliest.getDate()} ${BULAN_INDO[stat.earliest.getMonth()].substring(0, 3)}` : '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="kalender__aksi">
        <button className="btn btn-primary">Buka Bulan Ini</button>
        <button className="btn btn-secondary" onClick={onAddReminder}>Tambah Pengingat</button>
      </div>
    </div>
  );
}
