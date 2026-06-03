// ═══════════════════════════════════════════════════════════
// API CLIENT — Centralized HTTP helper
// ═══════════════════════════════════════════════════════════

window.ERP = window.ERP || {};

window.ERP.api = {
  async get(url) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);
    return res.json();
  },

  async post(url, data) {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`POST ${url} failed: ${res.status}`);
    return res.json();
  },

  async put(url, data) {
    const res = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`PUT ${url} failed: ${res.status}`);
    return res.json();
  },

  async delete(url) {
    const res = await fetch(url, { method: 'DELETE' });
    if (!res.ok) throw new Error(`DELETE ${url} failed: ${res.status}`);
    return res.json();
  }
};

// ── HELPERS ──────────────────────────────────────────────
window.ERP.formatCurrency = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n);

window.ERP.formatNumber = (n) =>
  new Intl.NumberFormat('id-ID').format(n);

window.ERP.formatDate = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
};

window.ERP.formatDateTime = (dateStr) => {
  if (!dateStr) return '-';
  const d = new Date(dateStr);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
};

window.ERP.getBadgeClass = (status) => {
  const map = {
    'Active': 'success', 'Inactive': 'danger', 'On Leave': 'warning',
    'Draft': 'info', 'Posted': 'success', 'Confirmed': 'primary',
    'Shipped': 'warning', 'Processing': 'info', 'Received': 'success',
    'Paid': 'success', 'Unpaid': 'danger', 'Partial': 'warning',
    'Present': 'success', 'Late': 'warning', 'Absent': 'danger',
    'Low Stock': 'warning', 'Out of Stock': 'danger',
    'Discovery': 'info', 'Qualification': 'primary', 'Proposal': 'purple',
    'Negotiation': 'warning', 'Closed Won': 'success', 'Closed Lost': 'danger',
  };
  return map[status] || 'info';
};

// Toast notification system
window.ERP.toast = (message, type = 'info') => {
  const container = document.getElementById('toastContainer');
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('toast-exit');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
};

// Modal helper
window.ERP.showModal = (title, formHtml, onSubmit) => {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay active';
  overlay.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <h3>${title}</h3>
        <button class="modal-close">✕</button>
      </div>
      <div class="modal-body">${formHtml}</div>
      <div class="modal-footer">
        <button class="btn modal-cancel-btn">Batal</button>
        <button class="btn btn-primary" id="modal-submit-btn">Simpan</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.querySelector('.modal-close').addEventListener('click', close);
  overlay.querySelector('.modal-cancel-btn').addEventListener('click', close);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  overlay.querySelector('#modal-submit-btn').addEventListener('click', async () => {
    try {
      await onSubmit();
      close();
    } catch (err) {
      window.ERP.toast(err.message, 'error');
    }
  });
  return overlay;
};

// Confirm dialog
window.ERP.confirm = (message) => {
  return new Promise((resolve) => {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay active';
    overlay.innerHTML = `
      <div class="modal" style="max-width: 400px;">
        <div class="modal-header">
          <h3>Konfirmasi</h3>
          <button class="modal-close">✕</button>
        </div>
        <div class="modal-body">
          <p style="color: var(--text-secondary); font-size: 0.9rem;">${message}</p>
        </div>
        <div class="modal-footer">
          <button class="btn" id="confirm-no">Batal</button>
          <button class="btn btn-danger" id="confirm-yes">Hapus</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    const close = (val) => { overlay.remove(); resolve(val); };
    overlay.querySelector('.modal-close').addEventListener('click', () => close(false));
    overlay.querySelector('#confirm-no').addEventListener('click', () => close(false));
    overlay.querySelector('#confirm-yes').addEventListener('click', () => close(true));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(false); });
  });
};
