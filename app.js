/* ========================================
   SPT AUTO GENERATOR - APP LOGIC
   ======================================== */

// ---- Personnel Database ----
const PERSONNEL_DB = window.PERSONNEL_DB || [];

// ---- State ----
let state = {
  nomorSurat: '000.1.2.3/47780/205.5/2025',
  dapilar: [
    'Peraturan Daerah Provinsi Jawa Timur Nomor 9 Tahun 2024 tentang Anggaran Pendapatan dan Belanja Daerah Provinsi Jawa Timur Tahun Anggaran 2025 tanggal 31 Desember 2024;',
    'Peraturan Gubernur Jawa Timur Nomor 46 Tahun 2024 tentang Penjabaran Anggaran Pendapatan dan Belanja Daerah Provinsi Jawa Timur Tahun Anggaran 2025 tanggal 31 Desember 2024;',
    'Dokumen Perubahan Pelaksanaan Anggaran Satuan Kerja Perangkat Daerah (DPPA-SKPD) Badan Pengembangan Sumber Daya Manusia Provinsi Jawa Timur Nomor DPPA/A.2/ 5.04.0.00.0.00.01.0000/ 001/2025 Tanggal 17 Mei 2025.'
  ],
  personil: [],
  tujuanFields: {
    deskripsi: '',
    alamat: '',
    hariTanggal: ''
  },
  penutup: 'Demikian untuk dilaksanakan dengan penuh tanggung jawab.',
  penandatangan: {
    kota: 'Surabaya',
    tanggal: '',
    jabatanAtasan: 'Kepala Badan Pengembangan Sumber Daya Manusia\nProvinsi Jawa Timur',
    nama: 'Dr. RAMLIYANTO, SP, MP',
    pangkat: 'Pembina Utama Muda (IV/c)',
    nip: '19710227 199903 1 005'
  },
  // Customization State
  fontFamily: "'Times New Roman', Times, serif",
  fontSize: 12,
  kop: {
    logo: null, // Base64 or null
    line1: 'PEMERINTAH PROVINSI JAWA TIMUR',
    line2: 'BADAN PENGEMBANGAN SUMBER DAYA MANUSIA',
    line3: 'Jalan Balongsari Tama, Tandes, Surabaya, Jawa Timur (60186)',
    line4: 'Telepon (031) 7412278 Faksimile (031) 7412279',
    line5: 'Laman bpsdm.jatimprov.go.id, Pos-el humas-bpsdm@jatimprov.go.id',
    // Default Styles
    line1Font: "'Times New Roman', Times, serif", line1Size: 12,
    line2Font: "'Times New Roman', Times, serif", line2Size: 14,
    line3Font: "'Times New Roman', Times, serif", line3Size: 9,
    line4Font: "'Times New Roman', Times, serif", line4Size: 9,
    line5Font: "'Times New Roman', Times, serif", line5Size: 9
  }
};

// ---- Initialize ----
document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  renderForm();
  renderPreview();

  // Setup Database Dropdown
  setupDatabaseDropdown();
});

// ---- Database Dropdown Logic ----
function setupDatabaseDropdown() {
  const listDiv = document.createElement('div');
  listDiv.className = 'form-group';
  listDiv.style.marginBottom = '10px';

  const label = document.createElement('label');
  label.textContent = 'Tambah dari Database Personil:';
  label.style.fontWeight = 'bold';
  label.style.marginBottom = '5px';
  label.style.display = 'block';

  const select = document.createElement('select');
  select.innerHTML = '<option value="">-- Pilih Personil --</option>';
  select.style.width = '100%';
  select.style.padding = '8px';
  select.style.border = '1px solid #ccc';
  select.style.borderRadius = '4px';

  // Group by Bidang
  const groups = {};
  PERSONNEL_DB.forEach((p, dbIndex) => {
    const bidang = p.bidang || 'Lainnya';
    if (!groups[bidang]) groups[bidang] = [];
    // Store original index to retrieve correct object
    groups[bidang].push({ ...p, dbIndex });
  });

  // Sort bidangs alphabetically
  const sortedBidangs = Object.keys(groups).sort();

  sortedBidangs.forEach(bidang => {
    const optgroup = document.createElement('optgroup');
    optgroup.label = bidang;

    // Sort people by name within bidang
    groups[bidang].sort((a, b) => a.nama.localeCompare(b.nama));

    groups[bidang].forEach(p => {
      const option = document.createElement('option');
      option.value = p.dbIndex; // Use original index in PERSONNEL_DB
      option.textContent = p.nama;
      optgroup.appendChild(option);
    });
    select.appendChild(optgroup);
  });

  select.onchange = (e) => {
    const index = e.target.value;
    if (index === '') return;

    const p = PERSONNEL_DB[index];
    if (p) {
      addPersonilFromDB(p);
    }
    select.value = ''; // Reset dropdown
  };

  listDiv.appendChild(label);
  listDiv.appendChild(select);

  // Insert BEFORE the excel actions container
  const container = document.querySelector('.excel-actions');
  if (container) {
    container.parentNode.insertBefore(listDiv, container);
  }
}

function addPersonilFromDB(dbPerson) {
  state.personil.push({
    nama: dbPerson.nama,
    pangkat: dbPerson.pangkat,
    nipType: dbPerson.type || 'NIP',
    nip: dbPerson.nip,
    jabatan: dbPerson.jabatan
  });
  saveToStorage();
  renderPersonilList();
  renderPreview();
}

// ---- Storage ----
function saveToStorage() {
  try {
    localStorage.setItem('spt_auto_data', JSON.stringify(state));
  } catch (e) { /* ignore */ }
}

function loadFromStorage() {
  try {
    const saved = localStorage.getItem('spt_auto_data');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Migrate old tujuan format
      if (parsed.tujuan && !parsed.tujuanFields) {
        parsed.tujuanFields = { deskripsi: parsed.tujuan, alamat: '', hariTanggal: '' };
        delete parsed.tujuan;
      }
      state = { ...state, ...parsed };
    }
  } catch (e) { /* ignore */ }
}

// ---- Form Rendering ----
function renderForm() {
  document.getElementById('nomorSurat').value = state.nomorSurat;
  renderDasarList();
  renderPersonilList();

  // Tujuan fields
  document.getElementById('tujuanDeskripsi').value = state.tujuanFields.deskripsi || '';
  document.getElementById('tujuanAlamat').value = state.tujuanFields.alamat || '';
  document.getElementById('tujuanHariTanggal').value = state.tujuanFields.hariTanggal || '';

  document.getElementById('penutup').value = state.penutup;
  document.getElementById('ttdKota').value = state.penandatangan.kota;
  document.getElementById('ttdTanggal').value = state.penandatangan.tanggal;
  document.getElementById('ttdJabatan').value = state.penandatangan.jabatanAtasan;
  document.getElementById('ttdNama').value = state.penandatangan.nama;
  document.getElementById('ttdPangkat').value = state.penandatangan.pangkat;
  document.getElementById('ttdNip').value = state.penandatangan.nip;

  // Customization Fields (Populate from state)
  if (document.getElementById('fontFamily')) document.getElementById('fontFamily').value = state.fontFamily || "'Times New Roman', Times, serif";
  if (document.getElementById('fontSize')) document.getElementById('fontSize').value = state.fontSize || 12;
  if (state.kop) {
    if (document.getElementById('kopLine1')) document.getElementById('kopLine1').value = state.kop.line1;
    if (document.getElementById('kopLine2')) document.getElementById('kopLine2').value = state.kop.line2;
    if (document.getElementById('kopLine3')) document.getElementById('kopLine3').value = state.kop.line3;
    if (document.getElementById('kopLine4')) document.getElementById('kopLine4').value = state.kop.line4;
    if (document.getElementById('kopLine5')) document.getElementById('kopLine5').value = state.kop.line5;

    // Populate KOP Styles
    for (let i = 1; i <= 5; i++) {
      if (document.getElementById(`kopFont${i}`)) document.getElementById(`kopFont${i}`).value = state.kop[`line${i}Font`] || "'Times New Roman', Times, serif";
      if (document.getElementById(`kopSize${i}`)) document.getElementById(`kopSize${i}`).value = state.kop[`line${i}Size`] || (i === 2 ? 14 : (i >= 3 ? 9 : 12));
    }
  }
}

function renderDasarList() {
  const container = document.getElementById('dasarList');
  container.innerHTML = '';
  state.dapilar.forEach((d, i) => {
    const div = document.createElement('div');
    div.className = 'dasar-item';
    div.innerHTML = `
      <span class="dasar-num">${i + 1}.</span>
      <textarea rows="3" oninput="updateDasar(${i}, this.value)">${d}</textarea>
      <button class="btn btn-icon btn-danger btn-sm" onclick="removeDasar(${i})" title="Hapus">✕</button>
    `;
    container.appendChild(div);
  });
}

function renderPersonilList() {
  const container = document.getElementById('personilList');
  container.innerHTML = '';
  state.personil.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'person-card';
    div.innerHTML = `
      <div class="person-header">
        <span class="person-num">Personil #${i + 1}</span>
        <button class="btn btn-icon btn-danger btn-sm" onclick="removePersonil(${i})" title="Hapus">✕</button>
      </div>
      <div class="form-group">
        <label>Nama</label>
        <input type="text" value="${escHtml(p.nama)}" oninput="updatePersonil(${i}, 'nama', this.value)" placeholder="Nama lengkap beserta gelar">
      </div>
      <div class="form-group">
        <label>Pangkat/Golongan</label>
        <input type="text" value="${escHtml(p.pangkat)}" oninput="updatePersonil(${i}, 'pangkat', this.value)" placeholder="cth: Penata Tingkat I / (III/d)">
      </div>
      <div class="form-group">
        <label>NIP</label>
        <div class="nip-type-row">
          <select onchange="updatePersonil(${i}, 'nipType', this.value)">
            <option value="NIP" ${p.nipType === 'NIP' ? 'selected' : ''}>NIP</option>
            <option value="NIP PPPK" ${p.nipType === 'NIP PPPK' ? 'selected' : ''}>NIP PPPK</option>
            <option value="NIP PTT-PK" ${p.nipType === 'NIP PTT-PK' ? 'selected' : ''}>NIP PTT-PK</option>
          </select>
          <input type="text" value="${escHtml(p.nip)}" oninput="updatePersonil(${i}, 'nip', this.value)" placeholder="Nomor Induk Pegawai">
        </div>
      </div>
      <div class="form-group">
        <label>Jabatan</label>
        <input type="text" value="${escHtml(p.jabatan)}" oninput="updatePersonil(${i}, 'jabatan', this.value)" placeholder="Jabatan/posisi">
      </div>
    `;
    container.appendChild(div);
  });
}

// ---- Form Handlers ----
function updateNomor(val) {
  state.nomorSurat = val;
  saveToStorage();
  renderPreview();
}

function updateDasar(index, val) {
  state.dapilar[index] = val;
  saveToStorage();
  renderPreview();
}

function addDasar() {
  state.dapilar.push('');
  saveToStorage();
  renderDasarList();
  renderPreview();
}

function removeDasar(index) {
  if (state.dapilar.length <= 1) return;
  state.dapilar.splice(index, 1);
  saveToStorage();
  renderDasarList();
  renderPreview();
}

function updatePersonil(index, field, val) {
  state.personil[index][field] = val;
  saveToStorage();
  renderPreview();
}

function addPersonil() {
  state.personil.push({ nama: '', pangkat: '', nipType: 'NIP', nip: '', jabatan: '' });
  saveToStorage();
  renderPersonilList();
  renderPreview();
}

function removePersonil(index) {
  if (state.personil.length <= 1) return;
  state.personil.splice(index, 1);
  saveToStorage();
  renderPersonilList();
  renderPreview();
}

function updateTujuanField(field, val) {
  state.tujuanFields[field] = val;
  saveToStorage();
  renderPreview();
}

function updatePenutup(val) {
  state.penutup = val;
  saveToStorage();
  renderPreview();
}

function updateTTD(field, val) {
  state.penandatangan[field] = val;
  saveToStorage();
  renderPreview();
}

function updateStyle() {
  const ff = document.getElementById('fontFamily').value;
  const fs = document.getElementById('fontSize').value;
  state.fontFamily = ff;
  state.fontSize = fs;
  saveToStorage();
  renderPreview();
}

// Update KOP Styles
function updateKopStyle() {
  for (let i = 1; i <= 5; i++) {
    state.kop[`line${i}Font`] = document.getElementById(`kopFont${i}`).value;
    state.kop[`line${i}Size`] = document.getElementById(`kopSize${i}`).value;
  }
  saveToStorage();
  renderPreview();
}

function updateKopText() {
  state.kop.line1 = document.getElementById('kopLine1').value;
  state.kop.line2 = document.getElementById('kopLine2').value;
  state.kop.line3 = document.getElementById('kopLine3').value;
  state.kop.line4 = document.getElementById('kopLine4').value;
  state.kop.line5 = document.getElementById('kopLine5').value;
  saveToStorage();
  renderPreview();
}

function updateKopLogo(input) {
  const file = input.files[0];
  if (!file) {
    if (confirm("Hapus logo custom dan kembali ke default?")) {
      state.kop.logo = null;
      saveToStorage();
      renderPreview();
    }
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    alert("Ukuran file terlalu besar (Max 2MB)");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = (e) => {
    state.kop.logo = e.target.result; // Base64 string
    saveToStorage();
    renderPreview();
  };
  reader.readAsDataURL(file);
}

// ---- Compose Tujuan Paragraph ----
function composeTujuan() {
  const { deskripsi, alamat, hariTanggal } = state.tujuanFields;
  let parts = [];
  if (deskripsi) parts.push(deskripsi.trim().replace(/[.,;]$/, ''));
  if (alamat) parts.push('bertempat di ' + alamat.trim().replace(/[.,;]$/, ''));
  if (hariTanggal) parts.push('pada hari ' + hariTanggal.trim().replace(/[.]$/, ''));
  return parts.join(', ') + (parts.length > 0 ? '.' : '');
}

// ---- Preview Rendering ----
function renderPreview() {
  try {
    const container = document.getElementById('previewContainer');

    let dasarHtml = '';
    state.dapilar.forEach((d, i) => {
      dasarHtml += `
      <tr>
        <td>${i === 0 ? 'Dasar' : ''}</td>
        <td>${i + 1}.</td>
        <td class="dasar-content">${escHtml(d)}</td>
      </tr>
    `;
    });

    // Build personil HTML — hide number if only 1 person
    const singlePerson = state.personil.length === 1;
    let personilHtml = '';
    state.personil.forEach((p, i) => {
      personilHtml += `
      <div class="person-entry" style="page-break-inside: avoid;">
        <table class="person-detail-table">
          <tr>
            <td class="person-num-cell" rowspan="4">${singlePerson ? '' : (i + 1) + '.'}</td>
            <td class="person-label">Nama</td>
            <td class="person-separator">:</td>
            <td class="person-value">${escHtml(p.nama)}</td>
          </tr>
          <tr>
            <td class="person-label">Pangkat/Golongan</td>
            <td class="person-separator">:</td>
            <td class="person-value">${escHtml(p.pangkat)}</td>
          </tr>
          <tr>
            <td class="person-label">${escHtml(p.nipType || 'NIP')}</td>
            <td class="person-separator">:</td>
            <td class="person-value">${escHtml(p.nip)}</td>
          </tr>
          <tr>
            <td class="person-label">Jabatan</td>
            <td class="person-separator">:</td>
            <td class="person-value">${escHtml(p.jabatan)}</td>
          </tr>
        </table>
      </div>
      `;
    });

    const tujuanText = composeTujuan();

    let tanggalFormatted = state.penandatangan.tanggal;
    if (tanggalFormatted) {
      tanggalFormatted = formatTanggalIndo(tanggalFormatted);
    }

    const jabatanLines = (state.penandatangan.jabatanAtasan || '').split('\n').map(l => escHtml(l)).join('<br>');

    // Logo Handling
    const logoSrc = state.kop.logo || ((typeof LOGO_BASE64 !== 'undefined') ? LOGO_BASE64 : 'assets/logo-jatim.png');

    // Tanda Tangan HTML
    const ttdHtml = `
      <div class="ttd-section">
        <div class="ttd-block">
          <div class="ttd-tempat-tanggal">${escHtml(state.penandatangan.kota)}${tanggalFormatted ? ', ' + tanggalFormatted : ''}</div>
          <div class="ttd-jabatan">${jabatanLines}</div>
          <br><br><br>
          <div class="ttd-nama" style="text-decoration:none; font-weight:bold;">${escHtml(state.penandatangan.nama)}</div>
          <div class="ttd-pangkat">${escHtml(state.penandatangan.pangkat)}</div>
          <div class="ttd-nip">NIP ${escHtml(state.penandatangan.nip)}</div>
        </div>
      </div>`;

    // Single page with all content — CSS handles page breaks for print/PDF
    let html = `
    <div class="a4-page" id="sptDocument" style="font-family: ${state.fontFamily}; font-size: ${state.fontSize}pt;">
      <!-- KOP SURAT -->
      <div class="kop-surat">
        <img src="${logoSrc}" alt="Logo Jatim" class="kop-logo" onerror="this.style.display='none'">
        <div class="kop-text">
          <div class="kop-pemerintah" style="font-family: ${state.kop.line1Font}; font-size: ${state.kop.line1Size}pt;">${escHtml(state.kop.line1 || '')}</div>
          <div class="kop-instansi" style="font-family: ${state.kop.line2Font}; font-size: ${state.kop.line2Size}pt;">${escHtml(state.kop.line2 || '')}</div>
          <div class="kop-alamat">
            <div style="font-family: ${state.kop.line3Font}; font-size: ${state.kop.line3Size}pt;">${escHtml(state.kop.line3 || '')}</div>
            <div style="font-family: ${state.kop.line4Font}; font-size: ${state.kop.line4Size}pt;">${escHtml(state.kop.line4 || '')}</div>
            <div style="font-family: ${state.kop.line5Font}; font-size: ${state.kop.line5Size}pt;">${escHtml(state.kop.line5 || '')}</div>
          </div>
        </div>
      </div>

      <div class="surat-title">
        <h2>SURAT PERINTAH TUGAS</h2>
        <p>Nomor : ${escHtml(state.nomorSurat)}</p>
      </div>

      <!-- Dasar -->
      <div class="surat-dasar">
        <table class="dasar-table">
          ${dasarHtml}
        </table>
      </div>

      <div class="memerintahkan">MEMERINTAHKAN</div>

      <!-- Kepada (inline personnel) -->
      <div class="kepada-section">
        <table class="kepada-table">
          <tbody>
            <tr>
              <td>Kepada</td>
              <td style="width:10px; text-align:center;">:</td>
              <td>
                ${(state.personil.length === 0) ? '-' : ''}
                ${(state.personil.length > 0) ? '<div class="person-list">' + personilHtml + '</div>' : ''}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- UNTUK + PENUTUP + TTD: grouped to stay on same page -->
      <div class="footer-block">
        <div class="untuk-section">
          <table class="untuk-table">
            <tr>
              <td>Untuk</td>
              <td style="width:10px; text-align:center;">:</td>
              <td><div class="untuk-content">${escHtml(tujuanText)}</div></td>
            </tr>
          </table>
        </div>

        <div class="penutup" style="text-align: center; text-indent: 0;">
          ${escHtml(state.penutup)}
        </div>
        ${ttdHtml}
      </div>
    </div>
    `;

    const previewContainer = document.getElementById('previewContainer');
    previewContainer.innerHTML = html;
  } catch (err) {
    alert('Error rendering preview: ' + err.message);
    console.error(err);
  }
}

// ========================================
// EXCEL IMPORT/EXPORT
// ========================================

function downloadExcelTemplate() {
  const headers = ['No', 'Nama', 'Pangkat/Golongan', 'Tipe NIP', 'NIP', 'Jabatan'];
  const sampleData = [
    [1, 'Heru Chaerussalaeh, SE', 'Penata Tingkat I / (III/d)', 'NIP', '197810242010011002', 'Kepala Bidang Pengembangan Pengajaran Kompetensi'],
    [2, 'Frida Ika Wik Hartanti, S.Psi', 'Penata Muda Tingkat I / (III/b)', 'NIP', '198708172011012012', 'Analis Bangkom ASN Ahli Pertama'],
  ];

  const ws = XLSX.utils.aoa_to_sheet([headers, ...sampleData]);
  ws['!cols'] = [{ wch: 5 }, { wch: 35 }, { wch: 30 }, { wch: 12 }, { wch: 25 }, { wch: 45 }];
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Personil');
  XLSX.writeFile(wb, 'Template_Personil_SPT.xlsx');
}

function uploadExcel() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.xlsx,.xls,.csv';
  input.onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = new Uint8Array(ev.target.result);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
        const personilData = [];
        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row || !row[1]) continue;
          personilData.push({
            nama: String(row[1] || '').trim(),
            pangkat: String(row[2] || '').trim(),
            nipType: String(row[3] || 'NIP').trim(),
            nip: String(row[4] || '').trim(),
            jabatan: String(row[5] || '').trim()
          });
        }
        if (personilData.length === 0) {
          alert('Tidak ada data personil yang ditemukan di file Excel.');
          return;
        }
        const shouldReplace = confirm(`Ditemukan ${personilData.length} personil. Ganti daftar saat ini? (Cancel: Tambahkan)`);
        if (shouldReplace) state.personil = personilData;
        else state.personil = state.personil.concat(personilData);
        saveToStorage();
        renderPersonilList();
        renderPreview();
        alert(`Berhasil memuat ${personilData.length} personil!`);
      } catch (err) {
        alert('Gagal membaca file Excel: ' + err.message);
      }
    };
    reader.readAsArrayBuffer(file);
  };
  input.click();
}




// ---- Actions & Utilities (Same as before) ----
function cetakSPT() { window.print(); }
function resetForm() { if (confirm('Reset semua data?')) { localStorage.removeItem('spt_auto_data'); location.reload(); } }
function exportJSON() { const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'data.json'; a.click(); }
function importJSON() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json'; i.onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { state = { ...state, ...JSON.parse(ev.target.result) }; saveToStorage(); renderForm(); renderPreview(); }; r.readAsText(f); }; i.click(); }
function escHtml(s) { if (!s) return ''; const d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
function formatTanggalIndo(d) { if (!d) return ''; const m = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember']; const p = d.split('-'); return `${parseInt(p[2])} ${m[parseInt(p[1]) - 1]} ${p[0]}`; }
