window.ERP = window.ERP || {};

window.ERP.HR = {
  currentTab: 'karyawan',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">SDM & HRIS</h1>
          <p class="section-subtitle">Manajemen data karyawan, departemen, dan absensi</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'karyawan' ? 'active' : ''}" onclick="window.ERP.HR.switchTab('karyawan')">Karyawan</button>
        <button class="tab ${this.currentTab === 'departemen' ? 'active' : ''}" onclick="window.ERP.HR.switchTab('departemen')">Departemen</button>
        <button class="tab ${this.currentTab === 'absensi' ? 'active' : ''}" onclick="window.ERP.HR.switchTab('absensi')">Absensi</button>
      </div>
      <div id="hrContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('hrContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'karyawan') await this.renderKaryawan(content);
      else if (tab === 'departemen') await this.renderDepartemen(content);
      else if (tab === 'absensi') await this.renderAbsensi(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data: ${err.message}</div>`;
    }
  },

  async renderKaryawan(content) {
    const data = await window.ERP.api.get('/api/employees');
    const totalGaji = data.reduce((s, e) => s + e.salary, 0);
    const aktif = data.filter(e => e.status === 'Active').length;
    const cuti = data.filter(e => e.status === 'On Leave').length;

    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Total Karyawan</span><span class="stat-value">${data.length}</span></div><div class="stat-icon bg-indigo">👥</div></div>
        <div class="stat-card accent-emerald"><div class="stat-info"><span class="stat-label">Aktif Bekerja</span><span class="stat-value">${aktif}</span></div><div class="stat-icon bg-emerald">✅</div></div>
        <div class="stat-card accent-amber"><div class="stat-info"><span class="stat-label">Sedang Cuti</span><span class="stat-value">${cuti}</span></div><div class="stat-icon bg-amber">🏖️</div></div>
        <div class="stat-card accent-blue"><div class="stat-info"><span class="stat-label">Total Gaji Bulanan</span><span class="stat-value">${window.ERP.formatCurrency(totalGaji)}</span></div><div class="stat-icon bg-blue">💰</div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3>Daftar Karyawan</h3>
          <button class="btn btn-primary" onclick="window.ERP.HR.addKaryawan()">+ Tambah Karyawan</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>Nama</th><th>Email</th><th>Departemen</th><th>Jabatan</th><th>Gaji</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${data.map(e => `
                  <tr>
                    <td><strong>${e.name}</strong></td>
                    <td>${e.email}</td>
                    <td>${e.department}</td>
                    <td>${e.position}</td>
                    <td>${window.ERP.formatCurrency(e.salary)}</td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(e.status)}">${e.status}</span></td>
                    <td>
                      <button class="btn btn-sm" onclick="window.ERP.HR.editKaryawan('${e.id}')">Edit</button>
                      <button class="btn btn-sm btn-danger" onclick="window.ERP.HR.deleteKaryawan('${e.id}')">Hapus</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  addKaryawan() {
    window.ERP.showModal('Tambah Karyawan Baru', this.getKaryawanFormHtml(), async () => {
      const data = {
        name: document.getElementById('emp_name').value,
        email: document.getElementById('emp_email').value,
        department: document.getElementById('emp_dept').value,
        position: document.getElementById('emp_pos').value,
        salary: Number(document.getElementById('emp_sal').value),
        status: document.getElementById('emp_status').value
      };
      await window.ERP.api.post('/api/employees', data);
      window.ERP.toast('Karyawan berhasil ditambahkan', 'success');
      this.loadTab('karyawan');
    });
  },

  async editKaryawan(id) {
    const emp = await window.ERP.api.get(`/api/employees/${id}`);
    window.ERP.showModal('Edit Karyawan', this.getKaryawanFormHtml(emp), async () => {
      const data = {
        name: document.getElementById('emp_name').value,
        email: document.getElementById('emp_email').value,
        department: document.getElementById('emp_dept').value,
        position: document.getElementById('emp_pos').value,
        salary: Number(document.getElementById('emp_sal').value),
        status: document.getElementById('emp_status').value
      };
      await window.ERP.api.put(`/api/employees/${id}`, data);
      window.ERP.toast('Data karyawan diperbarui', 'success');
      this.loadTab('karyawan');
    });
  },

  async deleteKaryawan(id) {
    const confirm = await window.ERP.confirm('Apakah Anda yakin ingin menghapus karyawan ini?');
    if (confirm) {
      await window.ERP.api.delete(`/api/employees/${id}`);
      window.ERP.toast('Karyawan dihapus', 'success');
      this.loadTab('karyawan');
    }
  },

  getKaryawanFormHtml(data = {}) {
    return `
      <div class="form-row">
        <div class="form-group"><label class="form-label">Nama</label><input id="emp_name" class="form-input" value="${data.name||''}"></div>
        <div class="form-group"><label class="form-label">Email</label><input id="emp_email" class="form-input" value="${data.email||''}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Departemen</label><input id="emp_dept" class="form-input" value="${data.department||''}"></div>
        <div class="form-group"><label class="form-label">Jabatan</label><input id="emp_pos" class="form-input" value="${data.position||''}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label class="form-label">Gaji (Rp)</label><input id="emp_sal" type="number" class="form-input" value="${data.salary||''}"></div>
        <div class="form-group"><label class="form-label">Status</label>
          <select id="emp_status" class="form-select">
            <option value="Active" ${data.status==='Active'?'selected':''}>Active</option>
            <option value="Inactive" ${data.status==='Inactive'?'selected':''}>Inactive</option>
            <option value="On Leave" ${data.status==='On Leave'?'selected':''}>On Leave</option>
          </select>
        </div>
      </div>
    `;
  },

  async renderDepartemen(content) {
    const data = await window.ERP.api.get('/api/departments');
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Daftar Departemen</h3>
          <button class="btn btn-primary" onclick="window.ERP.HR.addDept()">+ Tambah Departemen</button>
        </div>
        <div class="card-body">
          <table class="data-table">
            <thead><tr><th>Kode</th><th>Nama</th><th>Kepala Departemen</th><th>Budget</th><th>Aksi</th></tr></thead>
            <tbody>
              ${data.map(d => `
                <tr>
                  <td><strong>${d.code}</strong></td>
                  <td>${d.name}</td>
                  <td>${d.head}</td>
                  <td>${window.ERP.formatCurrency(d.budget)}</td>
                  <td>
                    <button class="btn btn-sm btn-danger" onclick="window.ERP.HR.deleteDept('${d.id}')">Hapus</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  addDept() {
    const html = `
      <div class="form-group"><label class="form-label">Kode</label><input id="d_code" class="form-input"></div>
      <div class="form-group"><label class="form-label">Nama</label><input id="d_name" class="form-input"></div>
      <div class="form-group"><label class="form-label">Kepala</label><input id="d_head" class="form-input"></div>
      <div class="form-group"><label class="form-label">Budget</label><input id="d_budget" type="number" class="form-input"></div>
    `;
    window.ERP.showModal('Tambah Departemen', html, async () => {
      await window.ERP.api.post('/api/departments', {
        code: document.getElementById('d_code').value,
        name: document.getElementById('d_name').value,
        head: document.getElementById('d_head').value,
        budget: Number(document.getElementById('d_budget').value)
      });
      window.ERP.toast('Departemen ditambahkan', 'success');
      this.loadTab('departemen');
    });
  },

  async deleteDept(id) {
    if (await window.ERP.confirm('Hapus departemen?')) {
      await window.ERP.api.delete(`/api/departments/${id}`);
      this.loadTab('departemen');
    }
  },

  async renderAbsensi(content) {
    const data = await window.ERP.api.get('/api/attendance');
    content.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Data Absensi Hari Ini</h3></div>
        <div class="card-body">
          <table class="data-table">
            <thead><tr><th>Nama</th><th>Check In</th><th>Check Out</th><th>Status</th><th>Lembur (Jam)</th></tr></thead>
            <tbody>
              ${data.map(a => `
                <tr>
                  <td><strong>${a.employeeName}</strong></td>
                  <td>${a.checkIn||'-'}</td>
                  <td>${a.checkOut||'-'}</td>
                  <td><span class="badge badge-${window.ERP.getBadgeClass(a.status)}">${a.status}</span></td>
                  <td>${a.overtime}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};
