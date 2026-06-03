window.ERP = window.ERP || {};

window.ERP.Reports = {
  currentTab: 'keuangan',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">Laporan & Analitik</h1>
          <p class="section-subtitle">Ringkasan data lintas modul untuk pengambilan keputusan</p>
        </div>
        <button class="btn btn-primary">⬇️ Export PDF</button>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'keuangan' ? 'active' : ''}" onclick="window.ERP.Reports.switchTab('keuangan')">Laporan Keuangan</button>
        <button class="tab ${this.currentTab === 'inventaris' ? 'active' : ''}" onclick="window.ERP.Reports.switchTab('inventaris')">Laporan Inventaris</button>
        <button class="tab ${this.currentTab === 'penjualan' ? 'active' : ''}" onclick="window.ERP.Reports.switchTab('penjualan')">Laporan Penjualan</button>
        <button class="tab ${this.currentTab === 'sdm' ? 'active' : ''}" onclick="window.ERP.Reports.switchTab('sdm')">Laporan SDM</button>
      </div>
      <div id="repContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('repContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'keuangan') await this.renderKeuangan(content);
      else if (tab === 'inventaris') await this.renderInventaris(content);
      else if (tab === 'penjualan') await this.renderPenjualan(content);
      else if (tab === 'sdm') await this.renderSDM(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data laporan: ${err.message}</div>`;
    }
  },

  async renderKeuangan(content) {
    const data = await window.ERP.api.get('/api/reports/financial-summary');
    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Total Aset</span><span class="stat-value">${window.ERP.formatCurrency(data.totalAssets)}</span></div></div>
        <div class="stat-card accent-rose"><div class="stat-info"><span class="stat-label">Total Kewajiban</span><span class="stat-value">${window.ERP.formatCurrency(data.totalLiabilities)}</span></div></div>
        <div class="stat-card accent-purple"><div class="stat-info"><span class="stat-label">Total Ekuitas</span><span class="stat-value">${window.ERP.formatCurrency(data.totalEquity)}</span></div></div>
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Net Income</span><span class="stat-value">${window.ERP.formatCurrency(data.netIncome)}</span></div></div>
      </div>
      <div class="grid-2 gap-20">
        <div class="card">
          <div class="card-header"><h3>Pendapatan & Pengeluaran</h3></div>
          <div class="card-body">
            <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
              <span>Total Pendapatan</span><strong class="stat-change positive">${window.ERP.formatCurrency(data.totalRevenue)}</strong>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:10px;">
              <span>Total Pengeluaran</span><strong class="stat-change negative">${window.ERP.formatCurrency(data.totalExpenses)}</strong>
            </div>
            <hr style="border:none; border-top:1px solid var(--border-color); margin:10px 0;">
            <div style="display:flex; justify-content:space-between; font-size:1.1rem;">
              <span>Net Income</span><strong style="color:var(--accent-primary-light)">${window.ERP.formatCurrency(data.netIncome)}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  async renderInventaris(content) {
    const data = await window.ERP.api.get('/api/reports/inventory-summary');
    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Nilai Total Stok</span><span class="stat-value">${window.ERP.formatCurrency(data.totalValue)}</span></div></div>
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Potensi Nilai Retail</span><span class="stat-value">${window.ERP.formatCurrency(data.totalRetailValue)}</span></div></div>
        <div class="stat-card accent-warning"><div class="stat-info"><span class="stat-label">Item Stok Menipis</span><span class="stat-value">${data.lowStock.length}</span></div></div>
        <div class="stat-card accent-danger"><div class="stat-info"><span class="stat-label">Item Habis</span><span class="stat-value">${data.outOfStock.length}</span></div></div>
      </div>
    `;
  },

  async renderPenjualan(content) {
    const data = await window.ERP.api.get('/api/reports/sales-summary');
    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-blue"><div class="stat-info"><span class="stat-label">Total Penjualan</span><span class="stat-value">${window.ERP.formatCurrency(data.totalSales)}</span></div></div>
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Order Selesai (Dibayar)</span><span class="stat-value">${data.paidCount}</span></div></div>
        <div class="stat-card accent-amber"><div class="stat-info"><span class="stat-label">Piutang Berjalan</span><span class="stat-value">${window.ERP.formatCurrency(data.outstandingReceivables)}</span></div></div>
        <div class="stat-card accent-purple"><div class="stat-info"><span class="stat-label">Pipeline Value</span><span class="stat-value">${window.ERP.formatCurrency(data.pipelineValue)}</span></div></div>
      </div>
    `;
  },

  async renderSDM(content) {
    const data = await window.ERP.api.get('/api/reports/hr-summary');
    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Total Karyawan</span><span class="stat-value">${data.totalEmployees}</span></div></div>
        <div class="stat-card accent-blue"><div class="stat-info"><span class="stat-label">Total Beban Gaji</span><span class="stat-value">${window.ERP.formatCurrency(data.totalSalary)}</span></div></div>
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Rata-rata Gaji</span><span class="stat-value">${window.ERP.formatCurrency(data.avgSalary)}</span></div></div>
        <div class="stat-card accent-emerald"><div class="stat-info"><span class="stat-label">Kehadiran (Hadir/Total)</span><span class="stat-value">${data.attendanceToday.present} / ${data.totalEmployees}</span></div></div>
      </div>
    `;
  }
};
