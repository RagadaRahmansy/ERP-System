window.ERP = window.ERP || {};

window.ERP.Finance = {
  currentTab: 'coa',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">Keuangan & Akuntansi</h1>
          <p class="section-subtitle">Manajemen buku besar dan jurnal transaksi</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'coa' ? 'active' : ''}" onclick="window.ERP.Finance.switchTab('coa')">Chart of Accounts</button>
        <button class="tab ${this.currentTab === 'jurnal' ? 'active' : ''}" onclick="window.ERP.Finance.switchTab('jurnal')">Jurnal Umum</button>
        <button class="tab ${this.currentTab === 'apar' ? 'active' : ''}" onclick="window.ERP.Finance.switchTab('apar')">Utang & Piutang</button>
      </div>
      <div id="finContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('finContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'coa') await this.renderCOA(content);
      else if (tab === 'jurnal') await this.renderJurnal(content);
      else if (tab === 'apar') await this.renderAPAR(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data: ${err.message}</div>`;
    }
  },

  async renderCOA(content) {
    const data = await window.ERP.api.get('/api/accounts');
    
    const assets = data.filter(a => a.type === 'Asset').reduce((s,a)=>s+a.balance,0);
    const liabilities = data.filter(a => a.type === 'Liability').reduce((s,a)=>s+a.balance,0);
    const equity = data.filter(a => a.type === 'Equity').reduce((s,a)=>s+a.balance,0);
    const rev = data.filter(a => a.type === 'Revenue').reduce((s,a)=>s+a.balance,0);
    const exp = data.filter(a => a.type === 'Expense').reduce((s,a)=>s+a.balance,0);
    const netIncome = rev - exp;

    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Total Aset</span><span class="stat-value">${window.ERP.formatCurrency(assets)}</span></div></div>
        <div class="stat-card accent-rose"><div class="stat-info"><span class="stat-label">Total Kewajiban</span><span class="stat-value">${window.ERP.formatCurrency(liabilities)}</span></div></div>
        <div class="stat-card accent-purple"><div class="stat-info"><span class="stat-label">Total Ekuitas</span><span class="stat-value">${window.ERP.formatCurrency(equity)}</span></div></div>
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Net Income</span><span class="stat-value">${window.ERP.formatCurrency(netIncome)}</span></div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3>Buku Besar (COA)</h3>
          <button class="btn btn-primary" onclick="window.ERP.Finance.addCOA()">+ Tambah Akun</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>Kode</th><th>Nama Akun</th><th>Tipe</th><th>Kategori</th><th class="text-right">Saldo</th><th>Aksi</th></tr></thead>
            <tbody>
              ${data.sort((a,b)=>a.code.localeCompare(b.code)).map(a => `
                <tr>
                  <td><strong>${a.code}</strong></td>
                  <td>${a.name}</td>
                  <td>${a.type}</td>
                  <td>${a.category}</td>
                  <td class="text-right">${window.ERP.formatCurrency(a.balance)}</td>
                  <td><button class="btn btn-sm btn-danger" onclick="window.ERP.Finance.deleteCOA('${a.id}')">Hapus</button></td>
                </tr>
              `).join('')}
            </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  addCOA() {
    const html = `
      <div class="form-group"><label>Kode</label><input id="a_code" class="form-input"></div>
      <div class="form-group"><label>Nama</label><input id="a_name" class="form-input"></div>
      <div class="form-group"><label>Tipe</label>
        <select id="a_type" class="form-select">
          <option>Asset</option><option>Liability</option><option>Equity</option><option>Revenue</option><option>Expense</option>
        </select>
      </div>
      <div class="form-group"><label>Kategori</label><input id="a_cat" class="form-input"></div>
      <div class="form-group"><label>Saldo Awal</label><input id="a_bal" type="number" class="form-input"></div>
    `;
    window.ERP.showModal('Tambah Akun', html, async () => {
      await window.ERP.api.post('/api/accounts', {
        code: document.getElementById('a_code').value,
        name: document.getElementById('a_name').value,
        type: document.getElementById('a_type').value,
        category: document.getElementById('a_cat').value,
        balance: Number(document.getElementById('a_bal').value)
      });
      window.ERP.toast('Akun berhasil ditambahkan', 'success');
      this.loadTab('coa');
    });
  },

  async deleteCOA(id) {
    if(await window.ERP.confirm('Hapus akun?')){
      await window.ERP.api.delete(`/api/accounts/${id}`);
      this.loadTab('coa');
    }
  },

  async renderJurnal(content) {
    const data = await window.ERP.api.get('/api/journals');
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Jurnal Umum</h3>
          <button class="btn btn-primary" onclick="window.ERP.Finance.addJurnal()">+ Buat Jurnal</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>Tanggal</th><th>Referensi</th><th>Deskripsi</th><th>Akun Debit</th><th>Akun Kredit</th><th class="text-right">Jumlah</th><th>Status</th></tr></thead>
            <tbody>
              ${data.map(j => `
                <tr>
                  <td>${window.ERP.formatDate(j.date)}</td>
                  <td><strong>${j.reference}</strong></td>
                  <td>${j.description}</td>
                  <td>${j.debitAccount}</td>
                  <td>${j.creditAccount}</td>
                  <td class="text-right">${window.ERP.formatCurrency(j.amount)}</td>
                  <td><span class="badge badge-${window.ERP.getBadgeClass(j.status)}">${j.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  addJurnal() {
    const html = `
      <div class="form-group"><label>Tanggal</label><input type="date" id="j_date" class="form-input"></div>
      <div class="form-group"><label>Referensi</label><input id="j_ref" class="form-input"></div>
      <div class="form-group"><label>Deskripsi</label><input id="j_desc" class="form-input"></div>
      <div class="form-row">
        <div class="form-group"><label>Akun Debit</label><input id="j_deb" class="form-input"></div>
        <div class="form-group"><label>Akun Kredit</label><input id="j_cred" class="form-input"></div>
      </div>
      <div class="form-group"><label>Jumlah (Rp)</label><input type="number" id="j_amt" class="form-input"></div>
      <div class="form-group"><label>Status</label>
        <select id="j_status" class="form-select"><option>Draft</option><option>Posted</option></select>
      </div>
    `;
    window.ERP.showModal('Buat Jurnal', html, async () => {
      await window.ERP.api.post('/api/journals', {
        date: document.getElementById('j_date').value,
        reference: document.getElementById('j_ref').value,
        description: document.getElementById('j_desc').value,
        debitAccount: document.getElementById('j_deb').value,
        creditAccount: document.getElementById('j_cred').value,
        amount: Number(document.getElementById('j_amt').value),
        status: document.getElementById('j_status').value
      });
      window.ERP.toast('Jurnal disimpan', 'success');
      this.loadTab('jurnal');
    });
  },

  async renderAPAR(content) {
    const data = await window.ERP.api.get('/api/ap-ar');
    const piutang = data.filter(d => d.type === 'Piutang' && d.status === 'Belum Lunas').reduce((s,d)=>s+d.amount,0);
    const hutang = data.filter(d => d.type === 'Hutang' && d.status === 'Belum Lunas').reduce((s,d)=>s+d.amount,0);

    content.innerHTML = `
      <div class="grid-2 mb-24">
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Total Piutang (Belum Lunas)</span><span class="stat-value">${window.ERP.formatCurrency(piutang)}</span></div></div>
        <div class="stat-card accent-rose"><div class="stat-info"><span class="stat-label">Total Hutang (Belum Lunas)</span><span class="stat-value">${window.ERP.formatCurrency(hutang)}</span></div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3>Daftar Utang & Piutang</h3>
          <button class="btn btn-primary" onclick="window.ERP.Finance.addAPAR()">+ Catat Baru</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>No. Referensi</th><th>Tipe</th><th>Mitra (Customer/Supplier)</th><th>Tanggal</th><th>Jatuh Tempo</th><th class="text-right">Jumlah</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              ${data.sort((a,b)=>new Date(a.dueDate)-new Date(b.dueDate)).map(d => `
                <tr>
                  <td><strong>${d.refNumber}</strong></td>
                  <td><span class="badge badge-${d.type === 'Piutang' ? 'info' : 'warning'}">${d.type}</span></td>
                  <td>${d.partner}</td>
                  <td>${window.ERP.formatDate(d.date)}</td>
                  <td style="color:${new Date(d.dueDate) < new Date() && d.status === 'Belum Lunas' ? 'var(--accent-rose)' : 'inherit'}">${window.ERP.formatDate(d.dueDate)}</td>
                  <td class="text-right">${window.ERP.formatCurrency(d.amount)}</td>
                  <td><span class="badge badge-${d.status === 'Lunas' ? 'success' : 'danger'}">${d.status}</span></td>
                  <td>
                    ${d.status === 'Belum Lunas' ? `<button class="btn btn-sm btn-success" onclick="window.ERP.Finance.markAPARPaid('${d.id}')">Tandai Lunas</button>` : ''}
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

  addAPAR() {
    const html = `
      <div class="form-row">
        <div class="form-group"><label>No. Referensi (Invoice/Bill)</label><input id="ap_ref" class="form-input"></div>
        <div class="form-group"><label>Tipe</label>
          <select id="ap_type" class="form-select"><option>Piutang</option><option>Hutang</option></select>
        </div>
      </div>
      <div class="form-group"><label>Mitra (Customer/Supplier)</label><input id="ap_partner" class="form-input"></div>
      <div class="form-row">
        <div class="form-group"><label>Tanggal Terbit</label><input type="date" id="ap_date" class="form-input"></div>
        <div class="form-group"><label>Jatuh Tempo</label><input type="date" id="ap_due" class="form-input"></div>
      </div>
      <div class="form-group"><label>Jumlah (Rp)</label><input type="number" id="ap_amt" class="form-input"></div>
    `;
    window.ERP.showModal('Catat Utang/Piutang', html, async () => {
      await window.ERP.api.post('/api/ap-ar', {
        refNumber: document.getElementById('ap_ref').value,
        type: document.getElementById('ap_type').value,
        partner: document.getElementById('ap_partner').value,
        date: document.getElementById('ap_date').value,
        dueDate: document.getElementById('ap_due').value,
        amount: Number(document.getElementById('ap_amt').value),
        status: 'Belum Lunas'
      });
      window.ERP.toast('Data disimpan', 'success');
      this.loadTab('apar');
    });
  },

  async markAPARPaid(id) {
    if(await window.ERP.confirm('Tandai sebagai Lunas?')) {
      const item = await window.ERP.api.get('/api/ap-ar');
      const record = item.find(i => i.id === id);
      if (record) {
        record.status = 'Lunas';
        await window.ERP.api.put(`/api/ap-ar/${id}`, record);
        window.ERP.toast('Status berhasil diperbarui', 'success');
        this.loadTab('apar');
      }
    }
  }
};
