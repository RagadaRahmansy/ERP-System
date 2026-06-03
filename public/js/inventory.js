window.ERP = window.ERP || {};

window.ERP.Inventory = {
  currentTab: 'produk',

  async render(container) {
    this.container = container;
    this.renderLayout();
    await this.loadTab(this.currentTab);
  },

  renderLayout() {
    this.container.innerHTML = `
      <div class="page-header">
        <div class="page-header-info">
          <h1 class="section-title">Manajemen Inventaris</h1>
          <p class="section-subtitle">Kontrol stok produk, multi-gudang, dan pergerakan barang</p>
        </div>
      </div>
      <div class="tabs">
        <button class="tab ${this.currentTab === 'produk' ? 'active' : ''}" onclick="window.ERP.Inventory.switchTab('produk')">Produk & Stok</button>
        <button class="tab ${this.currentTab === 'gudang' ? 'active' : ''}" onclick="window.ERP.Inventory.switchTab('gudang')">Gudang (Warehouse)</button>
        <button class="tab ${this.currentTab === 'mutasi' ? 'active' : ''}" onclick="window.ERP.Inventory.switchTab('mutasi')">Pergerakan Stok</button>
      </div>
      <div id="invContent"></div>
    `;
  },

  switchTab(tab) {
    this.currentTab = tab;
    this.renderLayout();
    this.loadTab(tab);
  },

  async loadTab(tab) {
    const content = document.getElementById('invContent');
    content.innerHTML = '<div class="loading-spinner"></div>';
    try {
      if (tab === 'produk') await this.renderProduk(content);
      else if (tab === 'gudang') await this.renderGudang(content);
      else if (tab === 'mutasi') await this.renderMutasi(content);
    } catch (err) {
      content.innerHTML = `<div class="empty-state">⚠️ Gagal memuat data: ${err.message}</div>`;
    }
  },

  async renderProduk(content) {
    const data = await window.ERP.api.get('/api/products');
    const nilai = data.reduce((s, p) => s + (p.stock * p.cost), 0);
    const lowStock = data.filter(p => p.stock <= p.minStock && p.stock > 0).length;
    const outStock = data.filter(p => p.stock === 0).length;

    content.innerHTML = `
      <div class="grid-4 mb-24">
        <div class="stat-card accent-indigo"><div class="stat-info"><span class="stat-label">Total Produk</span><span class="stat-value">${data.length}</span></div></div>
        <div class="stat-card accent-teal"><div class="stat-info"><span class="stat-label">Nilai Stok (HPP)</span><span class="stat-value">${window.ERP.formatCurrency(nilai)}</span></div></div>
        <div class="stat-card accent-warning"><div class="stat-info"><span class="stat-label">Stok Menipis</span><span class="stat-value">${lowStock}</span></div></div>
        <div class="stat-card accent-danger"><div class="stat-info"><span class="stat-label">Kehabisan Stok</span><span class="stat-value">${outStock}</span></div></div>
      </div>
      <div class="card">
        <div class="card-header">
          <h3>Daftar Produk</h3>
          <button class="btn btn-primary" onclick="window.ERP.Inventory.addProduk()">+ Tambah Produk</button>
        </div>
        <div class="card-body">
          <div class="table-container">
            <table class="data-table">
              <thead><tr><th>SKU</th><th>Nama</th><th>Kategori</th><th>Stok</th><th>Harga Jual</th><th>Gudang</th><th>Status</th><th>Aksi</th></tr></thead>
              <tbody>
                ${data.map(p => `
                  <tr>
                    <td><strong>${p.sku}</strong></td>
                    <td>${p.name}</td>
                    <td>${p.category}</td>
                    <td>${p.stock} ${p.unit}</td>
                    <td>${window.ERP.formatCurrency(p.price)}</td>
                    <td>${p.warehouse}</td>
                    <td><span class="badge badge-${window.ERP.getBadgeClass(p.status)}">${p.status}</span></td>
                    <td>
                      <button class="btn btn-sm btn-danger" onclick="window.ERP.Inventory.deleteProduk('${p.id}')">Hapus</button>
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

  addProduk() {
    const html = `
      <div class="form-row">
        <div class="form-group"><label>SKU</label><input id="p_sku" class="form-input"></div>
        <div class="form-group"><label>Nama</label><input id="p_name" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Kategori</label><input id="p_cat" class="form-input"></div>
        <div class="form-group"><label>Gudang</label><input id="p_wh" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Harga Jual</label><input type="number" id="p_price" class="form-input"></div>
        <div class="form-group"><label>Harga Pokok (HPP)</label><input type="number" id="p_cost" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Stok Awal</label><input type="number" id="p_stock" class="form-input"></div>
        <div class="form-group"><label>Minimum Stok</label><input type="number" id="p_min" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Satuan (Unit)</label><input id="p_unit" class="form-input"></div>
        <div class="form-group"><label>Status</label><select id="p_status" class="form-select"><option>Active</option><option>Low Stock</option><option>Out of Stock</option></select></div>
      </div>
    `;
    window.ERP.showModal('Tambah Produk', html, async () => {
      await window.ERP.api.post('/api/products', {
        sku: document.getElementById('p_sku').value,
        name: document.getElementById('p_name').value,
        category: document.getElementById('p_cat').value,
        warehouse: document.getElementById('p_wh').value,
        price: Number(document.getElementById('p_price').value),
        cost: Number(document.getElementById('p_cost').value),
        stock: Number(document.getElementById('p_stock').value),
        minStock: Number(document.getElementById('p_min').value),
        unit: document.getElementById('p_unit').value,
        status: document.getElementById('p_status').value
      });
      window.ERP.toast('Produk berhasil ditambahkan', 'success');
      this.loadTab('produk');
    });
  },

  async deleteProduk(id) {
    if(await window.ERP.confirm('Hapus produk ini?')){
      await window.ERP.api.delete(`/api/products/${id}`);
      this.loadTab('produk');
    }
  },

  async renderGudang(content) {
    const data = await window.ERP.api.get('/api/warehouses');
    content.innerHTML = `
      <div class="grid-3 mb-24">
        ${data.map(w => {
          const pct = Math.round((w.used / w.capacity) * 100);
          const color = pct > 90 ? 'bg-rose' : pct > 70 ? 'bg-amber' : 'bg-teal';
          return `
            <div class="card">
              <div class="card-header">
                <h3>${w.name}</h3><span class="badge badge-primary">${w.code}</span>
              </div>
              <div class="card-body">
                <p class="section-subtitle mb-20">📍 ${w.location}<br>👤 Mgr: ${w.manager}</p>
                <div class="flex-between mb-20" style="font-size: 0.8rem">
                  <span>Kapasitas Terpakai</span>
                  <strong>${pct}% (${w.used}/${w.capacity})</strong>
                </div>
                <div class="progress-bar"><div class="progress-fill ${color}" style="width: ${pct}%"></div></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  },

  async renderMutasi(content) {
    const data = await window.ERP.api.get('/api/stock-movements');
    content.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Riwayat Pergerakan Stok</h3>
          <button class="btn btn-primary" onclick="window.ERP.Inventory.addMutasi()">+ Catat Mutasi</button>
        </div>
        <div class="card-body">
          <table class="data-table">
            <thead><tr><th>Tanggal</th><th>Tipe</th><th>Produk</th><th>Jumlah</th><th>Gudang</th><th>Referensi</th></tr></thead>
            <tbody>
              ${data.sort((a,b)=>new Date(b.date)-new Date(a.date)).map(m => `
                <tr>
                  <td>${window.ERP.formatDate(m.date)}</td>
                  <td><span class="badge badge-${m.type==='IN'?'success':m.type==='OUT'?'danger':'info'}">${m.type}</span></td>
                  <td><strong>${m.product}</strong></td>
                  <td>${m.quantity}</td>
                  <td>${m.warehouse}</td>
                  <td>${m.reference}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },
  
  addMutasi() {
    const html = `
      <div class="form-group"><label>Tanggal</label><input type="date" id="m_date" class="form-input"></div>
      <div class="form-row">
        <div class="form-group"><label>Tipe</label><select id="m_type" class="form-select"><option>IN</option><option>OUT</option><option>TRANSFER</option></select></div>
        <div class="form-group"><label>Produk</label><input id="m_prod" class="form-input"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Jumlah</label><input type="number" id="m_qty" class="form-input"></div>
        <div class="form-group"><label>Gudang</label><input id="m_wh" class="form-input"></div>
      </div>
      <div class="form-group"><label>Referensi</label><input id="m_ref" class="form-input"></div>
    `;
    window.ERP.showModal('Catat Mutasi Stok', html, async () => {
      await window.ERP.api.post('/api/stock-movements', {
        date: document.getElementById('m_date').value,
        type: document.getElementById('m_type').value,
        product: document.getElementById('m_prod').value,
        quantity: Number(document.getElementById('m_qty').value),
        warehouse: document.getElementById('m_wh').value,
        reference: document.getElementById('m_ref').value
      });
      window.ERP.toast('Mutasi dicatat', 'success');
      this.loadTab('mutasi');
    });
  }
};
