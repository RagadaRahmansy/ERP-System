window.ERP = window.ERP || {};

window.ERP.Sales = {
  currentTab: 'pipeline',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">Penjualan & CRM</h1>
          <p class="section-subtitle">Manajemen prospek (Leads), Pelanggan, dan Sales Order</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'pipeline' ? 'active' : ''}" onclick="window.ERP.Sales.switchTab('pipeline')">Pipeline (Leads)</button>
        <button class="tab ${this.currentTab === 'pelanggan' ? 'active' : ''}" onclick="window.ERP.Sales.switchTab('pelanggan')">Pelanggan</button>
        <button class="tab ${this.currentTab === 'order' ? 'active' : ''}" onclick="window.ERP.Sales.switchTab('order')">Sales Order</button>
      </div>
      <div id="salesContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('salesContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'pipeline') await this.renderPipeline(content);
      else if (tab === 'pelanggan') await this.renderPelanggan(content);
      else if (tab === 'order') await this.renderSalesOrder(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data: ${err.message}</div>`;
    }
  },

  async renderPipeline(content) {
    const data = await window.ERP.api.get('/api/leads');
    const totalValue = data.reduce((s,l)=>s+l.value,0);
    const avgProb = data.length ? Math.round(data.reduce((s,l)=>s+l.probability,0)/data.length) : 0;

    const stages = ['Discovery', 'Qualification', 'Proposal', 'Negotiation'];
    
    content.innerHTML = `
      <div class="grid-3 mb-24">
        <div class="stat-card accent-blue"><div class="stat-info"><span class="stat-label">Total Leads Aktif</span><span class="stat-value">${data.length}</span></div></div>
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Total Pipeline Value</span><span class="stat-value">${window.ERP.formatCurrency(totalValue)}</span></div></div>
        <div class="stat-card accent-amber"><div class="stat-info"><span class="stat-label">Rata-rata Peluang</span><span class="stat-value">${avgProb}%</span></div></div>
      </div>
      <div class="flex-between mb-20">
        <h3 class="section-title">Sales Pipeline Board</h3>
        <button class="btn btn-primary" onclick="window.ERP.Sales.addLead()">+ Tambah Lead</button>
      </div>
      <div class="pipeline">
        ${stages.map(stage => {
          const items = data.filter(l => l.stage === stage);
          return `
            <div class="pipeline-column">
              <div class="pipeline-header">
                <span>${stage}</span>
                <span class="pipeline-count">${items.length}</span>
              </div>
              <div class="pipeline-cards">
                ${items.map(l => `
                  <div class="pipeline-card" onclick="window.ERP.Sales.deleteLead('${l.id}')">
                    <div class="pipeline-card-title">${l.name}</div>
                    <div class="pipeline-card-meta mb-20">
                      <span>${l.contact}</span>
                      <strong style="color:var(--accent-teal)">${l.probability}%</strong>
                    </div>
                    <div class="pipeline-card-meta">
                      <strong>${window.ERP.formatCurrency(l.value)}</strong>
                      <span style="color:var(--text-accent)">👤 ${l.assignedTo.split(' ')[0]}</span>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  addLead() {
    const html = `
      <div class="form-row">
        <div class="form-group"><label>Perusahaan</label><input id="l_name" class="form-input"></div>
        <div class="form-group"><label>Kontak Utama</label><input id="l_contact" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Nilai Potensi (Rp)</label><input type="number" id="l_val" class="form-input"></div>
        <div class="form-group"><label>Tahap (Stage)</label>
          <select id="l_stage" class="form-select">
            <option>Discovery</option><option>Qualification</option><option>Proposal</option><option>Negotiation</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Probabilitas (%)</label><input type="number" id="l_prob" class="form-input" min="0" max="100"></div>
        <div class="form-group"><label>Assigned To</label><input id="l_assign" class="form-input"></div>
      </div>
    `;
    window.ERP.showModal('Tambah Lead', html, async () => {
      await window.ERP.api.post('/api/leads', {
        name: document.getElementById('l_name').value,
        contact: document.getElementById('l_contact').value,
        value: Number(document.getElementById('l_val').value),
        stage: document.getElementById('l_stage').value,
        probability: Number(document.getElementById('l_prob').value),
        assignedTo: document.getElementById('l_assign').value
      });
      window.ERP.toast('Lead berhasil ditambahkan', 'success');
      this.loadTab('pipeline');
    });
  },

  async deleteLead(id) {
    if(await window.ERP.confirm('Hapus lead ini?')) {
      await window.ERP.api.delete(`/api/leads/${id}`);
      this.loadTab('pipeline');
    }
  },

  async renderPelanggan(content) {
    const data = await window.ERP.api.get('/api/customers');
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Direktori Pelanggan</h3>
          <button class="btn btn-primary" onclick="window.ERP.Sales.addCustomer()">+ Tambah Pelanggan</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>Perusahaan / Nama</th><th>Kontak</th><th>Tipe</th><th class="text-right">Credit Limit</th><th class="text-right">Piutang Berjalan</th><th>Status</th></tr></thead>
              <tbody>
                ${data.map(c => `
                  <tr>
                    <td><strong>${c.name}</strong><br><span style="font-size:0.75rem;color:var(--text-muted)">${c.email}</span></td>
                    <td>${c.contact}<br><span style="font-size:0.75rem;color:var(--text-muted)">${c.phone}</span></td>
                    <td>${c.type}</td>
                    <td class="text-right">${window.ERP.formatCurrency(c.creditLimit)}</td>
                    <td class="text-right" style="color:var(--accent-rose)">${window.ERP.formatCurrency(c.outstandingBalance)}</td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(c.status)}">${c.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  addCustomer() {
    const html = `
      <div class="form-group"><label>Nama / Perusahaan</label><input id="c_name" class="form-input"></div>
      <div class="form-row">
        <div class="form-group"><label>Kontak Utama</label><input id="c_contact" class="form-input"></div>
        <div class="form-group"><label>Tipe</label><select id="c_type" class="form-select"><option>Corporate</option><option>Retail</option></select></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Credit Limit (Rp)</label><input type="number" id="c_limit" class="form-input"></div>
        <div class="form-group"><label>Status</label><select id="c_status" class="form-select"><option>Active</option><option>Inactive</option></select></div>
      </div>
    `;
    window.ERP.showModal('Tambah Pelanggan', html, async () => {
      await window.ERP.api.post('/api/customers', {
        name: document.getElementById('c_name').value,
        contact: document.getElementById('c_contact').value,
        type: document.getElementById('c_type').value,
        creditLimit: Number(document.getElementById('c_limit').value),
        outstandingBalance: 0,
        status: document.getElementById('c_status').value
      });
      window.ERP.toast('Pelanggan disimpan', 'success');
      this.loadTab('pelanggan');
    });
  },

  async renderSalesOrder(content) {
    const data = await window.ERP.api.get('/api/sales-orders');
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Data Sales Order (SO)</h3>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>No. SO</th><th>Tanggal</th><th>Pelanggan</th><th class="text-right">Total</th><th>Status Order</th><th>Pembayaran</th></tr></thead>
              <tbody>
                ${data.map(o => `
                  <tr>
                    <td><strong>${o.orderNumber}</strong></td>
                    <td>${window.ERP.formatDate(o.date)}</td>
                    <td>${o.customer}</td>
                    <td class="text-right">${window.ERP.formatCurrency(o.total)}</td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(o.status)}">${o.status}</span></td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(o.paymentStatus)}">${o.paymentStatus}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }
};
