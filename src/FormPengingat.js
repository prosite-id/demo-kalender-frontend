const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

const WARNA_PENANDA = ['Biru', 'Merah', 'Hijau', 'Kuning', 'Ungu', 'Oranye'];
const MAX_JUDUL_LENGTH = 100;
const MAX_CATATAN_LENGTH = 500;

const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;'
};

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (char) => HTML_ESCAPE_MAP[char]);
}

function validateJamFormat(jam) {
  if (!/^\d{2}\.\d{2}$/.test(jam)) {
    throw new TypeError('Jam harus format HH.MM (contoh: 08.00)');
  }
  const [hour, minute] = jam.split('.').map(Number);
  if (hour > 23 || minute > 59) {
    throw new RangeError('Jam harus 00.00-23.59');
  }
}

function validateStringLength(str, maxLength, fieldName) {
  if (str.length > maxLength) {
    throw new RangeError(`${fieldName} maksimal ${maxLength} karakter`);
  }
}

function formatTanggalDisplay(date) {
  const tgl = String(date.getDate()).padStart(2, '0');
  const bln = String(date.getMonth() + 1).padStart(2, '0');
  const thn = date.getFullYear();
  return `${tgl}/${bln}/${thn}`;
}

function formatTanggalLengkap(date) {
  const hari = HARI_INDO[date.getDay()];
  const tanggal = date.getDate();
  const bulan = BULAN_INDO[date.getMonth()];
  const tahun = date.getFullYear();
  return `${hari}, ${tanggal} ${bulan} ${tahun}`;
}

export function createFormPengingat(tanggal) {
  if (!(tanggal instanceof Date)) {
    throw new TypeError('Tanggal harus berupa Date object');
  }

  if (tanggal.getFullYear() !== 2027) {
    throw new RangeError('Tanggal harus dalam tahun 2027');
  }

  return {
    tanggal,
    jam: '08.00',
    judul: '',
    catatan: '',
    warna: WARNA_PENANDA[0],
    render() {
      return this.toHTML();
    },
    toHTML() {
      const judul = this.createJudul();
      const form = this.createForm();
      const pratinjau = this.createPratinjau();

      return `<div class="form-pengingat">${judul}${form}${pratinjau}</div>`;
    },
    createJudul() {
      return `<h2 class="form-pengingat__judul">Tambah Pengingat</h2>`;
    },
    createForm() {
      const tanggalDisplay = formatTanggalDisplay(this.tanggal);

      return `<div class="form-pengingat__form">
        <div class="form-pengingat__fields">
          <div class="form-pengingat__field">
            <label class="form-pengingat__label">Tanggal</label>
            <div class="form-pengingat__input">${tanggalDisplay}</div>
          </div>
          <div class="form-pengingat__field">
            <label class="form-pengingat__label">Jam</label>
            <input class="form-pengingat__input" type="text" value="${this.jam}" placeholder="HH.MM">
          </div>
          <div class="form-pengingat__field">
            <label class="form-pengingat__label">Judul</label>
            <input class="form-pengingat__input" type="text" value="${escapeHtml(this.judul)}" placeholder="Judul pengingat">
          </div>
          <div class="form-pengingat__field form-pengingat__field--wide">
            <label class="form-pengingat__label">Catatan</label>
            <textarea class="form-pengingat__input form-pengingat__textarea">${escapeHtml(this.catatan)}</textarea>
          </div>
          <div class="form-pengingat__field">
            <label class="form-pengingat__label">Warna Penanda</label>
            <select class="form-pengingat__input form-pengingat__select">
              ${WARNA_PENANDA.map(w => `<option ${w === this.warna ? 'selected' : ''}>${w}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="form-pengingat__actions">
          <button class="btn btn-primary">Simpan</button>
          <button class="btn btn-secondary">Batal</button>
        </div>
      </div>`;
    },
    createPratinjau() {
      if (!this.judul) {
        return `<div class="form-pengingat__pratinjau">
          <strong>Pratinjau</strong>
          <p>Isi judul pengingat untuk melihat pratinjau</p>
        </div>`;
      }

      const tanggalLengkap = formatTanggalLengkap(this.tanggal);
      const judulEscaped = escapeHtml(this.judul);
      const warnaText = this.warna.toLowerCase();

      return `<div class="form-pengingat__pratinjau">
        <strong>Pratinjau</strong>
        <p>Pengingat &quot;${judulEscaped}&quot; akan tampil pada ${tanggalLengkap} pukul ${this.jam} dengan penanda ${warnaText}.</p>
      </div>`;
    },
    setJam(jam) {
      validateJamFormat(jam);
      this.jam = jam;
      return this;
    },
    setJudul(judul) {
      if (typeof judul !== 'string') {
        throw new TypeError('Judul harus string');
      }
      validateStringLength(judul, MAX_JUDUL_LENGTH, 'Judul');
      this.judul = judul;
      return this;
    },
    setCatatan(catatan) {
      if (typeof catatan !== 'string') {
        throw new TypeError('Catatan harus string');
      }
      validateStringLength(catatan, MAX_CATATAN_LENGTH, 'Catatan');
      this.catatan = catatan;
      return this;
    },
    setWarna(warna) {
      if (!WARNA_PENANDA.includes(warna)) {
        throw new RangeError(`Warna harus salah satu dari: ${WARNA_PENANDA.join(', ')}`);
      }
      this.warna = warna;
      return this;
    },
    getData() {
      return {
        tanggal: this.tanggal,
        jam: this.jam,
        judul: this.judul,
        catatan: this.catatan,
        warna: this.warna
      };
    },
    isValid() {
      try {
        validateJamFormat(this.jam);
        if (!this.judul) return false;
        validateStringLength(this.judul, MAX_JUDUL_LENGTH, 'Judul');
        if (this.catatan) {
          validateStringLength(this.catatan, MAX_CATATAN_LENGTH, 'Catatan');
        }
        return true;
      } catch {
        return false;
      }
    }
  };
}
