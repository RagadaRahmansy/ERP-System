window.ERP = window.ERP || {};

window.ERP.Procurement = {
  currentTab: 'po',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">Pengadaan & Pembelian</h1>
          <p class="section-subtitle">Manajemen Purchase Orders (PO) dan data Supplier</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'po' ? 'active' : ''}" onclick="window.ERP.Procurement.switchTab('po')">Purchase Orders</button>
        <button class="tab ${this.currentTab === 'supplier' ? 'active' : ''}" onclick="window.ERP.Procurement.switchTab('supplier')">Database Supplier</button>
      </div>
      <div id="procContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('procContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'po') await this.renderPO(content);
      else if (tab === 'supplier') await this.renderSupplier(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data: ${err.message}</div>`;
    }
  },

  async renderPO(content) {
    const data = await window.ERP.api.get('/api/purchase-orders');
    const totalNilai = data.reduce((s,po)=>s+po.total,0);
    const received = data.filter(po=>po.status==='Received').length;
    const pending = data.filter(po=>po.status!=='Received' && po.status!=='Draft').length;

    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Total PO</span><span class="stat-value">${data.length}</span></div></div>
        <div class="stat-card accent-blue"><div class="stat-info"><span class="stat-label">Total Nilai Pembelian</span><span class="stat-value">${window.ERP.formatCurrency(totalNilai)}</span></div></div>
        <div class="stat-card accent-emerald"><div class="stat-info"><span class="stat-label">PO Diterima</span><span class="stat-value">${received}</span></div></div>
        <div class="stat-card accent-amber"><div class="stat-info"><span class="stat-label">PO Pending/Proses</span><span class="stat-value">${pending}</span></div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3>Daftar Purchase Order</h3>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>No. PO</th><th>Tanggal</th><th>Supplier</th><th class="text-right">Total Nilai</th><th>Status PO</th><th>Pembayaran</th></tr></thead>
              <tbody>
                ${data.map(po => `
                  <tr>
                    <td><strong>${po.poNumber}</strong></td>
                    <td>${window.ERP.formatDate(po.date)}</td>
                    <td>${po.supplier}</td>
                    <td class="text-right">${window.ERP.formatCurrency(po.total)}</td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(po.status)}">${po.status}</span></td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(po.paymentStatus)}">${po.paymentStatus}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  },

  async renderSupplier(content) {
    const data = await window.ERP.api.get('/api/suppliers');
    
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Direktori Supplier</h3>
        </div>
        <div class="card-body">
          <table class="data-table">
            <thead><tr><th>Nama Supplier</th><th>Kontak</th><th>Kategori</th><th>Rating</th><th>Termin Bayar</th><th>Status</th></tr></thead>
            <tbody>
              ${data.map(s => `
                <tr>
                  <td><strong>${s.name}</strong><br><span style="font-size:0.75rem;color:var(--text-muted)">${s.email}</span></td>
                  <td>${s.contact}<br><span style="font-size:0.75rem;color:var(--text-muted)">${s.phone}</span></td>
                  <td>${s.category}</td>
                  <td><span style="color:#f59e0b">★</span> ${s.rating}</td>
                  <td>${s.paymentTerms}</td>
                  <td><span class="badge badge-${window.ERP.getBadgeClass(s.status)}">${s.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }
};
