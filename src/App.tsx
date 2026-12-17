import { useState } from 'react';
import Kalender from './components/Kalender';
import BulanView from './components/BulanView';
import AddReminderForm from './components/AddReminderForm';
import './App.css';

interface Reminder {
  tanggal: Date;
  judul: string;
  jam?: string;
  catatan?: string;
  warna?: string;
}

export default function App() {
  const [reminders, setReminders] = useState<Reminder[]>([
    { tanggal: new Date(2027, 0, 5), judul: 'Rapat Tim' },
    { tanggal: new Date(2027, 2, 15), judul: 'Presentasi' },
    { tanggal: new Date(2027, 5, 20), judul: 'Deadline Proyek' },
  ]);
  const [viewMode, setViewMode] = useState<'calendar' | 'month'>('calendar');
  const [selectedMonth, setSelectedMonth] = useState(0);
  const [showAddReminderForm, setShowAddReminderForm] = useState(false);

  const handleAddReminder = (reminder: Reminder) => {
    setReminders((prev) => [...prev, reminder]);
    setShowAddReminderForm(false);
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
            className={viewMode === 'month' ? 'active' : ''}
            onClick={() => setViewMode('month')}
          >
            Detail Bulan
          </button>
        </nav>
      </header>

      <main className="app-content">
        {viewMode === 'calendar' ? (
          <Kalender
            reminders={reminders}
            onMonthSelect={(month) => {
              setSelectedMonth(month);
              setViewMode('month');
            }}
            onAddReminder={() => setShowAddReminderForm(true)}
          />
        ) : (
          <BulanView
            monthIndex={selectedMonth}
            reminders={reminders}
            onNavigate={(direction) => {
              if (direction === 'prev') {
                setSelectedMonth((m) => (m === 0 ? 11 : m - 1));
              } else {
                setSelectedMonth((m) => (m === 11 ? 0 : m + 1));
              }
            }}
            onBack={() => setViewMode('calendar')}
            onAddReminder={() => setShowAddReminderForm(true)}
          />
        )}
      </main>

      {showAddReminderForm && (
        <AddReminderForm
          onSave={handleAddReminder}
          onCancel={() => setShowAddReminderForm(false)}
        />
      )}
    </div>
  );
}
