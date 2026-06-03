window.ERP = window.ERP || {};

window.ERP.Dashboard = {
  async render(container) {
    try {
      const data = await window.ERP.api.get('/api/dashboard/stats');
      
      const formatCurr = window.ERP.formatCurrency;
      const formatNum = window.ERP.formatNumber;
      
      container.innerHTML = `
        <div class="page-header">
          <div class="page-header-info">
            <h1 class="section-title">Dashboard Overview</h1>
            <p class="section-subtitle">Ringkasan performa bisnis dan aktivitas terbaru</p>
          </div>
          <button class="btn btn-primary" onclick="window.ERP.toast('Memperbarui data...', 'info'); window.ERP.Dashboard.render(document.getElementById('contentArea'))">
            🔄 Refresh Data
          </button>
        </div>

        <div class="grid-4 mb-24">
          <div class="stat-card accent-indigo">
            <div class="stat-info">
              <span class="stat-label">Total Karyawan</span>
              <span class="stat-value">${formatNum(data.totalEmployees)}</span>
              <span class="stat-change positive">↑ 2% bulan ini</span>
            </div>
            <div class="stat-icon bg-indigo">👥</div>
          </div>
          <div class="stat-card accent-teal">
            <div class="stat-info">
              <span class="stat-label">Total Pendapatan</span>
              <span class="stat-value">${formatCurr(data.totalRevenue)}</span>
              <span class="stat-change positive">↑ 12% bulan ini</span>
            </div>
            <div class="stat-icon bg-teal">💰</div>
          </div>
          <div class="stat-card accent-amber">
            <div class="stat-info">
              <span class="stat-label">Total Produk</span>
              <span class="stat-value">${formatNum(data.totalProducts)}</span>
              <span class="stat-change ${data.lowStockCount > 0 ? 'negative' : 'positive'}">
                ${data.lowStockCount} stok menipis
              </span>
            </div>
            <div class="stat-icon bg-amber">📦</div>
          </div>
          <div class="stat-card accent-blue">
            <div class="stat-info">
              <span class="stat-label">Pipeline Penjualan</span>
              <span class="stat-value">${formatCurr(data.pipelineValue)}</span>
              <span class="stat-change positive">${data.totalLeads} prospek aktif</span>
            </div>
            <div class="stat-icon bg-blue">🎯</div>
          </div>
        </div>

        <div class="grid-2-1 mb-24">
          <div class="card">
            <div class="card-header">
              <h3>Pendapatan Bulanan</h3>
            </div>
            <div class="card-body">
              <div class="chart-container">
                <div class="chart-bar-group">
                  ${data.monthlyRevenue.map((m, i) => {
                    const heightPercent = (m.value / 1000000000) * 100;
                    const gradientClass = `bg-gradient-${(i % 6) + 1}`;
                    return `
                      <div class="chart-bar">
                        <span class="chart-bar-value">${formatCurr(m.value).replace(',00', '')}</span>
                        <div class="chart-bar-fill ${gradientClass}" style="height: ${heightPercent}%"></div>
                        <span class="chart-bar-label">${m.month}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3>Status Sales Order</h3>
            </div>
            <div class="card-body flex-center" style="height: 240px">
              <div class="donut-chart">
                <svg width="120" height="120" class="donut-svg" viewBox="0 0 42 42">
                  <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="rgba(255,255,255,0.1)" stroke-width="6"></circle>
                  <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#3b82f6" stroke-width="6" stroke-dasharray="${(data.salesByStatus.Draft/data.totalSalesOrders)*100} 100" stroke-dashoffset="0"></circle>
                  <circle cx="21" cy="21" r="15.91549430918954" fill="transparent" stroke="#10b981" stroke-width="6" stroke-dasharray="${(data.salesByStatus.Confirmed/data.totalSalesOrders)*100} 100" stroke-dashoffset="-${(data.salesByStatus.Draft/data.totalSalesOrders)*100}"></circle>
                </svg>
                <div class="donut-legend">
                  <div class="donut-legend-item">
                    <div class="donut-legend-dot" style="background: #3b82f6"></div>
                    <span>Draft</span>
                    <span class="donut-legend-value">${data.salesByStatus.Draft}</span>
                  </div>
                  <div class="donut-legend-item">
                    <div class="donut-legend-dot" style="background: #06b6d4"></div>
                    <span>Processing</span>
                    <span class="donut-legend-value">${data.salesByStatus.Processing}</span>
                  </div>
                  <div class="donut-legend-item">
                    <div class="donut-legend-dot" style="background: #10b981"></div>
                    <span>Confirmed</span>
                    <span class="donut-legend-value">${data.salesByStatus.Confirmed}</span>
                  </div>
                  <div class="donut-legend-item">
                    <div class="donut-legend-dot" style="background: #f59e0b"></div>
                    <span>Shipped</span>
                    <span class="donut-legend-value">${data.salesByStatus.Shipped}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="grid-2 gap-20">
          <div class="card">
            <div class="card-header">
              <h3>Aktivitas Terbaru</h3>
              <button class="btn btn-sm">Lihat Semua</button>
            </div>
            <div class="card-body">
              <div class="activity-feed">
                ${data.recentActivities.map(act => `
                  <div class="activity-item">
                    <div class="activity-dot ${act.type}"></div>
                    <div class="activity-content">
                      <div class="activity-text"><strong>${act.user}</strong> ${act.action} (${act.module})</div>
                      <div class="activity-time">${window.ERP.formatDateTime(act.date)}</div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
          
          <div class="card">
            <div class="card-header">
              <h3>Ringkasan Operasional</h3>
            </div>
            <div class="card-body">
              <div class="table-container">
                <table class="data-table">
                  <tbody>
                    <tr>
                      <td>Laba Bersih</td>
                      <td class="text-right"><strong class="stat-change positive">${formatCurr(data.netProfit)}</strong></td>
                    </tr>
                    <tr>
                      <td>Total Pengeluaran</td>
                      <td class="text-right">${formatCurr(data.totalExpenses)}</td>
                    </tr>
                    <tr>
                      <td>Total Purchase Orders</td>
                      <td class="text-right">${data.totalPurchaseOrders}</td>
                    </tr>
                    <tr>
                      <td>Total Pelanggan</td>
                      <td class="text-right">${data.totalCustomers}</td>
                    </tr>
                    <tr>
                      <td>Total Supplier</td>
                      <td class="text-right">${data.totalSuppliers}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `;
    } catch (err) {
      container.innerHTML = `<div class="empty-state"><div class="empty-state-icon">⚠️</div><div class="empty-state-text">Gagal memuat data: ${err.message}</div></div>`;
    }
  }
};
