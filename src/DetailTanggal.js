const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BULAN_INDO = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

function formatTanggalLengkap(date) {
  const hari = HARI_INDO[date.getDay()];
  const tanggal = date.getDate();
  const bulan = BULAN_INDO[date.getMonth()];
  const tahun = date.getFullYear();
  return `${hari}, ${tanggal} ${bulan} ${tahun}`;
}

function getPukulTerawal(pengingats) {
  if (pengingats.length === 0) return null;
  const sorted = [...pengingats].sort((a, b) => a.jam.localeCompare(b.jam));
  return sorted[0].jam;
}

export function createDetailTanggal(tanggal, pengingats = []) {
  if (!(tanggal instanceof Date)) {
    throw new TypeError('Tanggal harus berupa Date object');
  }

  if (!Array.isArray(pengingats)) {
    throw new TypeError('Pengingats harus berupa array');
  }

  pengingats.forEach((p, i) => {
    if (typeof p.jam !== 'string') {
      throw new TypeError(`Pengingat ${i}: jam harus string`);
    }
    if (typeof p.judul !== 'string') {
      throw new TypeError(`Pengingat ${i}: judul harus string`);
    }
    if (p.catatan !== undefined && typeof p.catatan !== 'string') {
      throw new TypeError(`Pengingat ${i}: catatan harus string atau undefined`);
    }
  });

  const jumlahPengingat = pengingats.length;
  const pukulTerawal = getPukulTerawal(pengingats);
  const tanggalLengkap = formatTanggalLengkap(tanggal);
  const sortedPengingats = [...pengingats].sort((a, b) => a.jam.localeCompare(b.jam));

  return {
    tanggal,
    tanggalLengkap,
    jumlahPengingat,
    pukulTerawal,
    pengingats: sortedPengingats,
    render() {
      return this.toHTML();
    },
    toHTML() {
      const judul = this.createJudul();
      const statistik = this.createStatistik();
      const daftar = this.createDaftar();
      const aksi = this.createAksi();

      return `<div class="detail-tanggal">${judul}${statistik}${daftar}${aksi}</div>`;
    },
    createJudul() {
      return `<h2 class="detail-tanggal__judul">${this.tanggalLengkap}</h2>`;
    },
    createStatistik() {
      if (this.jumlahPengingat === 0) {
        return '';
      }
      return `<div class="detail-tanggal__stats">
        <div class="stat">
          <b>${this.jumlahPengingat}</b>
          <span>Pengingat hari ini</span>
        </div>
        <div class="stat">
          <b>${this.pukulTerawal}</b>
          <span>Pukul paling awal</span>
        </div>
      </div>`;
    },
    createDaftar() {
      if (this.jumlahPengingat === 0) {
        return `<div class="detail-tanggal__kosong">
          <p>Belum ada pengingat pada tanggal ini.</p>
        </div>`;
      }

      const items = this.pengingats.map((p) => {
        const catatan = p.catatan ? `<p class="detail-tanggal__catatan">${p.catatan}</p>` : '';
        return `<div class="detail-tanggal__item">
          <h3 class="detail-tanggal__item-judul">${p.jam} · ${p.judul}</h3>
          ${catatan}
        </div>`;
      }).join('');

      return `<div class="detail-tanggal__daftar">${items}</div>`;
    },
    createAksi() {
      return `<div class="detail-tanggal__aksi">
        <button class="btn btn-primary">Tambah Pengingat</button>
        <button class="btn btn-secondary">Kembali ke Bulan</button>
      </div>`;
    }
  };
}
