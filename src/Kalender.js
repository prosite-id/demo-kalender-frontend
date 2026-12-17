const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_PER_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const TAHUN = 2027;

export function calculateTotalReminders(allReminders) {
  if (!Array.isArray(allReminders)) {
    throw new TypeError('allReminders harus berupa array');
  }
  return allReminders.length;
}

export function calculateRemindersPerMonth(allReminders, monthIndex) {
  if (!Array.isArray(allReminders)) {
    throw new TypeError('allReminders harus berupa array');
  }
  if (typeof monthIndex !== 'number' || monthIndex < 0 || monthIndex > 11) {
    throw new RangeError('monthIndex harus 0-11');
  }

  return allReminders.filter(reminder => {
    if (!(reminder.tanggal instanceof Date)) {
      throw new TypeError('reminder.tanggal harus Date object');
    }
    return reminder.tanggal.getMonth() === monthIndex &&
           reminder.tanggal.getFullYear() === TAHUN;
  }).length;
}

export function getEarliestReminderInMonth(allReminders, monthIndex) {
  if (!Array.isArray(allReminders)) {
    throw new TypeError('allReminders harus berupa array');
  }
  if (typeof monthIndex !== 'number' || monthIndex < 0 || monthIndex > 11) {
    throw new RangeError('monthIndex harus 0-11');
  }

  const monthReminders = allReminders.filter(reminder => {
    if (!(reminder.tanggal instanceof Date)) {
      throw new TypeError('reminder.tanggal harus Date object');
    }
    return reminder.tanggal.getMonth() === monthIndex &&
           reminder.tanggal.getFullYear() === TAHUN;
  });

  if (monthReminders.length === 0) return null;

  const sorted = [...monthReminders].sort((a, b) => a.tanggal.getTime() - b.tanggal.getTime());
  return sorted[0].tanggal;
}

export function createKalender(allReminders = []) {
  if (!Array.isArray(allReminders)) {
    throw new TypeError('allReminders harus berupa array');
  }

  allReminders.forEach((reminder, i) => {
    if (!(reminder.tanggal instanceof Date)) {
      throw new TypeError(`Reminder ${i}: tanggal harus Date object`);
    }
    if (typeof reminder.judul !== 'string') {
      throw new TypeError(`Reminder ${i}: judul harus string`);
    }
  });

  const totalReminders = calculateTotalReminders(allReminders);
  const monthlyStats = [];

  for (let month = 0; month < 12; month++) {
    const count = calculateRemindersPerMonth(allReminders, month);
    const earliest = getEarliestReminderInMonth(allReminders, month);
    monthlyStats.push({ month, count, earliest });
  }

  return {
    tahun: TAHUN,
    allReminders,
    totalReminders,
    monthlyStats,
    render() {
      return this.toHTML();
    },
    toHTML() {
      const judul = this.createJudul();
      const statistik = this.createStatistik();
      const tabel = this.createTabel();
      const aksi = this.createAksi();

      return `<div class="kalender">${judul}${statistik}${tabel}${aksi}</div>`;
    },
    createJudul() {
      return `<h2 class="kalender__judul">Kalender ${this.tahun}</h2>`;
    },
    createStatistik() {
      const monthIndex = new Date().getMonth();
      const remindersThisMonth = calculateRemindersPerMonth(allReminders, monthIndex);
      const earliestReminder = getEarliestReminderInMonth(allReminders, monthIndex);

      let earliestText = '–';
      if (earliestReminder) {
        const tgl = earliestReminder.getDate();
        const bln = BULAN_INDO[earliestReminder.getMonth()].substring(0, 3);
        earliestText = `${tgl} ${bln} ${this.tahun}`;
      }

      return `<div class="kalender__stats">
        <div class="stat">
          <b>${this.totalReminders}</b>
          <span>Total pengingat 2027</span>
        </div>
        <div class="stat">
          <b>${remindersThisMonth}</b>
          <span>Pengingat bulan ini</span>
        </div>
        <div class="stat">
          <b>${earliestText}</b>
          <span>Pengingat terdekat</span>
        </div>
      </div>`;
    },
    createTabel() {
      const rows = this.monthlyStats.map((stat) => {
        const bulan = BULAN_INDO[stat.month];
        const hari = HARI_PER_BULAN[stat.month];
        const pengingat = stat.count;
        let terdekat = '–';

        if (stat.earliest) {
          const tgl = stat.earliest.getDate();
          const bln = BULAN_INDO[stat.earliest.getMonth()].substring(0, 3);
          terdekat = `${tgl} ${bln}`;
        }

        return `<tr>
          <td>${bulan}</td>
          <td>${hari}</td>
          <td>${pengingat}</td>
          <td>${terdekat}</td>
        </tr>`;
      }).join('');

      return `<div class="kalender__tabel">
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
            ${rows}
          </tbody>
        </table>
      </div>`;
    },
    createAksi() {
      return `<div class="kalender__aksi">
        <button class="btn btn-primary">Buka Bulan Ini</button>
        <button class="btn btn-secondary">Tambah Pengingat</button>
      </div>`;
    }
  };
}
