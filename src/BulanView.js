const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

const HARI_PER_BULAN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const TAHUN = 2027;

function getWeekNumber(date) {
  const dayOfMonth = date.getDate();
  return Math.ceil(dayOfMonth / 7);
}

function getTanggalInBulan(monthIndex) {
  if (typeof monthIndex !== 'number' || monthIndex < 0 || monthIndex > 11) {
    throw new RangeError('monthIndex harus 0-11');
  }

  const tanggalList = [];
  const hari = HARI_PER_BULAN[monthIndex];

  for (let i = 1; i <= hari; i++) {
    tanggalList.push(new Date(TAHUN, monthIndex, i));
  }

  return tanggalList;
}

function groupByWeek(tanggalList) {
  const weeks = {};

  tanggalList.forEach(date => {
    const weekNum = getWeekNumber(date);
    if (!weeks[weekNum]) {
      weeks[weekNum] = [];
    }
    weeks[weekNum].push(date);
  });

  return weeks;
}

export function createBulanView(monthIndex, reminders = []) {
  if (typeof monthIndex !== 'number' || monthIndex < 0 || monthIndex > 11) {
    throw new RangeError('monthIndex harus 0-11');
  }

  if (!Array.isArray(reminders)) {
    throw new TypeError('reminders harus berupa array');
  }

  reminders.forEach((reminder, i) => {
    if (!(reminder.tanggal instanceof Date)) {
      throw new TypeError(`Reminder ${i}: tanggal harus Date object`);
    }
    if (typeof reminder.judul !== 'string') {
      throw new TypeError(`Reminder ${i}: judul harus string`);
    }
  });

  const tanggalList = getTanggalInBulan(monthIndex);
  const weeks = groupByWeek(tanggalList);

  const remindersByDate = {};
  reminders.forEach(reminder => {
    if (reminder.tanggal.getMonth() === monthIndex && reminder.tanggal.getFullYear() === TAHUN) {
      const key = reminder.tanggal.getTime();
      if (!remindersByDate[key]) {
        remindersByDate[key] = [];
      }
      remindersByDate[key].push(reminder);
    }
  });

  return {
    monthIndex,
    bulan: BULAN_INDO[monthIndex],
    tahun: TAHUN,
    weeks,
    remindersByDate,
    render() {
      return this.toHTML();
    },
    toHTML() {
      const judul = this.createJudul();
      const navigasi = this.createNavigasi();
      const weekList = this.createWeekList();
      const keterangan = this.createKeterangan();

      return `<div class="bulan-view">${judul}${navigasi}${weekList}${keterangan}</div>`;
    },
    createJudul() {
      return `<h2 class="bulan-view__judul">${this.bulan} ${this.tahun}</h2>`;
    },
    createNavigasi() {
      const prevMonth = this.monthIndex === 0 ? 'Desember' : BULAN_INDO[this.monthIndex - 1];
      const nextMonth = this.monthIndex === 11 ? 'Januari' : BULAN_INDO[this.monthIndex + 1];

      return `<div class="bulan-view__navigasi">
        <button class="btn btn-secondary">‹ ${prevMonth}</button>
        <button class="btn btn-secondary">${nextMonth} ›</button>
      </div>`;
    },
    createWeekList() {
      const sortedWeeks = Object.keys(this.weeks).sort((a, b) => Number(a) - Number(b));

      const weekItems = sortedWeeks.map((weekNum) => {
        const tanggalInWeek = this.weeks[weekNum];
        const range = this.createWeekRange(tanggalInWeek[0], tanggalInWeek[tanggalInWeek.length - 1]);

        const tanggalStr = tanggalInWeek.map(date => {
          const hari = HARI_INDO[date.getDay()].substring(0, 3);
          const tgl = date.getDate();
          const hasReminder = this.remindersByDate[date.getTime()] ? '●' : '';
          return `${hari} ${tgl}${hasReminder ? ' ' + hasReminder : ''}`;
        }).join(' · ');

        return `<div class="bulan-view__week">
          <h3 class="bulan-view__week-title">Minggu ${weekNum} (${range})</h3>
          <p class="bulan-view__week-dates">${tanggalStr}</p>
        </div>`;
      }).join('');

      return `<div class="bulan-view__weeks">${weekItems}</div>`;
    },
    createWeekRange(firstDate, lastDate) {
      const firstTgl = firstDate.getDate();
      const lastTgl = lastDate.getDate();
      return `${firstTgl}–${lastTgl} ${this.bulan}`;
    },
    createKeterangan() {
      return `<p class="bulan-view__keterangan">● = tanggal yang memiliki pengingat. Ketuk tanggal untuk melihat detailnya.</p>`;
    }
  };
}
