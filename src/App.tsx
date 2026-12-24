import { useCallback, useEffect, useState } from 'react';
import Kalender from './components/Kalender';
import BulanView from './components/BulanView';
import DetailTanggal from './components/DetailTanggal';
import AddReminderForm from './components/AddReminderForm';
import { loadReminders, saveReminder, withReminder, type NewReminder, type Reminder } from './reminders';
import './App.css';

export default function App() {
  /** `null` until the server has answered. */
  const [reminders, setReminders] = useState<Reminder[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'calendar' | 'month' | 'date'>('calendar');
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  /** The form is open; its date is empty when no date was chosen first. */
  const [form, setForm] = useState<{ date: string } | null>(null);

  const load = useCallback(() => {
    setLoadError(null);
    loadReminders().then(setReminders, (error: Error) => setLoadError(error.message));
  }, []);
  useEffect(load, [load]);

  const handleAddReminder = async (reminder: NewReminder) => {
    const saved = await saveReminder(reminder);
    setReminders((prev) => withReminder(prev ?? [], saved));
    setForm(null);
  };
  const openMonth = (month: number) => {
    setSelectedMonth(month);
    setViewMode('month');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Kalender 2027</h1>
        <nav className="view-switcher">
          <button
            className={viewMode === 'calendar' ? 'active' : ''}
            onClick={() => setViewMode('calendar')}
          >
            Tampilan Kalender
          </button>
          <button
            className={viewMode !== 'calendar' ? 'active' : ''}
            onClick={() => setViewMode('month')}
          >
            Detail Bulan
          </button>
        </nav>
      </header>

      <main className="app-content">
        {!reminders ? (
          loadError ? (
            <div className="app-notice" role="alert">
              <p>{loadError}</p>
              <button className="btn btn-primary" onClick={load}>Coba lagi</button>
            </div>
          ) : (
            <p className="app-notice" role="status">Memuat pengingat…</p>
          )
        ) : viewMode === 'calendar' ? (
          <Kalender reminders={reminders} onMonthSelect={openMonth} onAddReminder={() => setForm({ date: '' })} />
        ) : viewMode === 'month' ? (
          <BulanView
            monthIndex={selectedMonth}
            reminders={reminders}
            onNavigate={(direction) => setSelectedMonth((m) => (m + (direction === 'prev' ? 11 : 1)) % 12)}
            onDateSelect={(date) => {
              setSelectedDate(date);
              setViewMode('date');
            }}
            onBack={() => setViewMode('calendar')}
            onAddReminder={() => setForm({ date: '' })}
          />
        ) : (
          <DetailTanggal
            date={selectedDate}
            reminders={reminders.filter((r) => r.date === selectedDate)}
            onBack={() => setViewMode('month')}
            onAddReminder={() => setForm({ date: selectedDate })}
          />
        )}
      </main>

      {form && (
        <AddReminderForm initialDate={form.date || undefined} onSave={handleAddReminder} onCancel={() => setForm(null)} />
      )}
    </div>
  );
}
