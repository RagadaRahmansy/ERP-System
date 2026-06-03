// ═══════════════════════════════════════════════════════════
// APP.JS — SPA Router & Core Application Logic
// ═══════════════════════════════════════════════════════════

(function () {
  const contentArea = document.getElementById('contentArea');
  const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const currentTimeEl = document.getElementById('currentTime');

  // Module registry
  const modules = {
    dashboard: { name: 'Dashboard', render: () => window.ERP.Dashboard.render(contentArea) },
    hr: { name: 'SDM / HRIS', render: () => window.ERP.HR.render(contentArea) },
    finance: { name: 'Keuangan', render: () => window.ERP.Finance.render(contentArea) },
    inventory: { name: 'Inventaris', render: () => window.ERP.Inventory.render(contentArea) },
    sales: { name: 'Penjualan & CRM', render: () => window.ERP.Sales.render(contentArea) },
    procurement: { name: 'Pengadaan', render: () => window.ERP.Procurement.render(contentArea) },
    reports: { name: 'Laporan', render: () => window.ERP.Reports.render(contentArea) },
  };

  let currentModule = 'dashboard';

  // Navigate to module
  function navigateTo(moduleId) {
    if (!modules[moduleId]) return;
    currentModule = moduleId;

    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.module === moduleId);
    });

    // Update breadcrumb
    breadcrumbCurrent.textContent = modules[moduleId].name;

    // Show loading
    contentArea.innerHTML = `
      <div class="loading-screen">
        <div class="loading-spinner"></div>
        <p>Memuat ${modules[moduleId].name}...</p>
      </div>
    `;

    // Close sidebar on mobile
    sidebar.classList.remove('open');

    // Render module (with slight delay for loading animation)
    setTimeout(() => {
      try {
        modules[moduleId].render();
      } catch (err) {
        console.error(`Error rendering module ${moduleId}:`, err);
        contentArea.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">⚠️</div>
            <div class="empty-state-text">Gagal memuat modul. Silakan coba lagi.</div>
          </div>
        `;
      }
    }, 200);
  }

  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.dataset.module);
    });
  });

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
  });

  // Close sidebar when clicking outside on mobile
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 900 && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
      sidebar.classList.remove('open');
    }
  });

  // Update clock
  function updateClock() {
    const now = new Date();
    currentTimeEl.textContent = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Global search (placeholder functionality)
  document.getElementById('globalSearch').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      window.ERP.toast(`Mencari "${e.target.value}" di seluruh modul...`, 'info');
      e.target.value = '';
    }
  });

  // Initialize — load dashboard
  navigateTo('dashboard');
})();
