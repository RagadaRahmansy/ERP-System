const express = require('express');
const path = require('path');
const Database = require('./db/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ═══════════════════════════════════════════════════════════
// DATABASE COLLECTIONS
// ═══════════════════════════════════════════════════════════
const db = {
  employees: new Database('employees'),
  departments: new Database('departments'),
  attendance: new Database('attendance'),
  accounts: new Database('accounts'),
  journals: new Database('journals'),
  products: new Database('products'),
  warehouses: new Database('warehouses'),
  stockMovements: new Database('stock_movements'),
  customers: new Database('customers'),
  leads: new Database('leads'),
  salesOrders: new Database('sales_orders'),
  suppliers: new Database('suppliers'),
  purchaseOrders: new Database('purchase_orders'),
  activities: new Database('activities'),
  ap_ar: new Database('ap_ar'),
};

// ═══════════════════════════════════════════════════════════
// SEED DATA
// ═══════════════════════════════════════════════════════════
function seedDatabase() {
  console.log('🌱 Seeding database...');

  db.departments.seed([
    { name: 'Engineering', code: 'ENG', head: 'Budi Santoso', budget: 500000000 },
    { name: 'Human Resources', code: 'HR', head: 'Siti Rahayu', budget: 200000000 },
    { name: 'Finance', code: 'FIN', head: 'Ahmad Wijaya', budget: 300000000 },
    { name: 'Marketing', code: 'MKT', head: 'Dewi Lestari', budget: 400000000 },
    { name: 'Operations', code: 'OPS', head: 'Rudi Hartono', budget: 350000000 },
    { name: 'Sales', code: 'SAL', head: 'Rina Fitriani', budget: 450000000 },
  ]);

  db.employees.seed([
    { name: 'Budi Santoso', email: 'budi@company.com', phone: '081234567890', department: 'Engineering', position: 'VP Engineering', salary: 45000000, status: 'Active', joinDate: '2020-01-15', avatar: '' },
    { name: 'Siti Rahayu', email: 'siti@company.com', phone: '081234567891', department: 'Human Resources', position: 'HR Director', salary: 38000000, status: 'Active', joinDate: '2019-06-20', avatar: '' },
    { name: 'Ahmad Wijaya', email: 'ahmad@company.com', phone: '081234567892', department: 'Finance', position: 'CFO', salary: 50000000, status: 'Active', joinDate: '2018-03-10', avatar: '' },
    { name: 'Dewi Lestari', email: 'dewi@company.com', phone: '081234567893', department: 'Marketing', position: 'Marketing Manager', salary: 35000000, status: 'Active', joinDate: '2021-02-01', avatar: '' },
    { name: 'Rudi Hartono', email: 'rudi@company.com', phone: '081234567894', department: 'Operations', position: 'COO', salary: 48000000, status: 'Active', joinDate: '2019-09-15', avatar: '' },
    { name: 'Rina Fitriani', email: 'rina@company.com', phone: '081234567895', department: 'Sales', position: 'Sales Director', salary: 40000000, status: 'Active', joinDate: '2020-07-01', avatar: '' },
    { name: 'Andi Prasetyo', email: 'andi@company.com', phone: '081234567896', department: 'Engineering', position: 'Senior Developer', salary: 28000000, status: 'Active', joinDate: '2021-04-10', avatar: '' },
    { name: 'Maya Putri', email: 'maya@company.com', phone: '081234567897', department: 'Engineering', position: 'UI/UX Designer', salary: 25000000, status: 'Active', joinDate: '2022-01-15', avatar: '' },
    { name: 'Fajar Nugroho', email: 'fajar@company.com', phone: '081234567898', department: 'Marketing', position: 'Digital Marketing', salary: 20000000, status: 'Active', joinDate: '2022-06-01', avatar: '' },
    { name: 'Lisa Permata', email: 'lisa@company.com', phone: '081234567899', department: 'Finance', position: 'Accountant', salary: 18000000, status: 'Active', joinDate: '2023-01-10', avatar: '' },
    { name: 'Hendra Kusuma', email: 'hendra@company.com', phone: '081234567800', department: 'Sales', position: 'Account Executive', salary: 22000000, status: 'Active', joinDate: '2022-09-01', avatar: '' },
    { name: 'Putri Wulandari', email: 'putri@company.com', phone: '081234567801', department: 'Operations', position: 'Supply Chain Analyst', salary: 19000000, status: 'On Leave', joinDate: '2023-03-15', avatar: '' },
  ]);

  db.attendance.seed([
    { employeeName: 'Budi Santoso', date: '2026-06-02', checkIn: '08:00', checkOut: '17:05', status: 'Present', overtime: 0 },
    { employeeName: 'Siti Rahayu', date: '2026-06-02', checkIn: '07:55', checkOut: '17:00', status: 'Present', overtime: 0 },
    { employeeName: 'Ahmad Wijaya', date: '2026-06-02', checkIn: '08:15', checkOut: '17:30', status: 'Late', overtime: 0.5 },
    { employeeName: 'Dewi Lestari', date: '2026-06-02', checkIn: '08:00', checkOut: '18:00', status: 'Present', overtime: 1 },
    { employeeName: 'Rudi Hartono', date: '2026-06-02', checkIn: '07:50', checkOut: '17:00', status: 'Present', overtime: 0 },
    { employeeName: 'Rina Fitriani', date: '2026-06-02', checkIn: '', checkOut: '', status: 'Absent', overtime: 0 },
    { employeeName: 'Andi Prasetyo', date: '2026-06-02', checkIn: '08:05', checkOut: '17:10', status: 'Present', overtime: 0 },
    { employeeName: 'Maya Putri', date: '2026-06-02', checkIn: '09:00', checkOut: '18:00', status: 'Late', overtime: 0 },
  ]);

  db.accounts.seed([
    { code: '1000', name: 'Kas & Bank', type: 'Asset', balance: 2500000000, category: 'Current Asset' },
    { code: '1100', name: 'Piutang Usaha', type: 'Asset', balance: 850000000, category: 'Current Asset' },
    { code: '1200', name: 'Persediaan', type: 'Asset', balance: 1200000000, category: 'Current Asset' },
    { code: '1300', name: 'Aset Tetap', type: 'Asset', balance: 3500000000, category: 'Fixed Asset' },
    { code: '2000', name: 'Hutang Usaha', type: 'Liability', balance: 650000000, category: 'Current Liability' },
    { code: '2100', name: 'Hutang Bank', type: 'Liability', balance: 1500000000, category: 'Long-term Liability' },
    { code: '3000', name: 'Modal Saham', type: 'Equity', balance: 4000000000, category: 'Equity' },
    { code: '3100', name: 'Laba Ditahan', type: 'Equity', balance: 1900000000, category: 'Equity' },
    { code: '4000', name: 'Pendapatan Penjualan', type: 'Revenue', balance: 8500000000, category: 'Revenue' },
    { code: '4100', name: 'Pendapatan Jasa', type: 'Revenue', balance: 2200000000, category: 'Revenue' },
    { code: '5000', name: 'Harga Pokok Penjualan', type: 'Expense', balance: 5100000000, category: 'COGS' },
    { code: '5100', name: 'Beban Gaji', type: 'Expense', balance: 1800000000, category: 'Operating Expense' },
    { code: '5200', name: 'Beban Operasional', type: 'Expense', balance: 950000000, category: 'Operating Expense' },
    { code: '5300', name: 'Beban Marketing', type: 'Expense', balance: 600000000, category: 'Operating Expense' },
  ]);

  db.journals.seed([
    { date: '2026-06-01', reference: 'JV-001', description: 'Penjualan Produk A', debitAccount: 'Kas & Bank', creditAccount: 'Pendapatan Penjualan', amount: 150000000, status: 'Posted' },
    { date: '2026-06-01', reference: 'JV-002', description: 'Pembelian Bahan Baku', debitAccount: 'Persediaan', creditAccount: 'Hutang Usaha', amount: 85000000, status: 'Posted' },
    { date: '2026-06-01', reference: 'JV-003', description: 'Pembayaran Gaji Mei', debitAccount: 'Beban Gaji', creditAccount: 'Kas & Bank', amount: 180000000, status: 'Posted' },
    { date: '2026-06-02', reference: 'JV-004', description: 'Penerimaan Piutang PT ABC', debitAccount: 'Kas & Bank', creditAccount: 'Piutang Usaha', amount: 200000000, status: 'Posted' },
    { date: '2026-06-02', reference: 'JV-005', description: 'Beban Listrik & Air', debitAccount: 'Beban Operasional', creditAccount: 'Kas & Bank', amount: 25000000, status: 'Draft' },
    { date: '2026-06-02', reference: 'JV-006', description: 'Penjualan Jasa Konsulting', debitAccount: 'Piutang Usaha', creditAccount: 'Pendapatan Jasa', amount: 75000000, status: 'Posted' },
  ]);

  db.warehouses.seed([
    { name: 'Gudang Utama Jakarta', code: 'WH-JKT', location: 'Jakarta Utara', capacity: 5000, used: 3200, manager: 'Rudi Hartono' },
    { name: 'Gudang Surabaya', code: 'WH-SBY', location: 'Surabaya', capacity: 3000, used: 1800, manager: 'Andi Prasetyo' },
    { name: 'Gudang Bandung', code: 'WH-BDG', location: 'Bandung', capacity: 2000, used: 950, manager: 'Fajar Nugroho' },
  ]);

  db.products.seed([
    { sku: 'PRD-001', name: 'Laptop ProMax 15"', category: 'Electronics', price: 18500000, cost: 14000000, stock: 245, minStock: 50, warehouse: 'Gudang Utama Jakarta', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-002', name: 'Monitor UltraWide 34"', category: 'Electronics', price: 8900000, cost: 6500000, stock: 120, minStock: 30, warehouse: 'Gudang Utama Jakarta', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-003', name: 'Keyboard Mechanical RGB', category: 'Accessories', price: 1500000, cost: 800000, stock: 500, minStock: 100, warehouse: 'Gudang Surabaya', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-004', name: 'Mouse Wireless Pro', category: 'Accessories', price: 750000, cost: 350000, stock: 800, minStock: 150, warehouse: 'Gudang Surabaya', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-005', name: 'Server Rack 42U', category: 'Infrastructure', price: 45000000, cost: 32000000, stock: 15, minStock: 5, warehouse: 'Gudang Utama Jakarta', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-006', name: 'UPS 3000VA', category: 'Infrastructure', price: 12000000, cost: 8500000, stock: 35, minStock: 10, warehouse: 'Gudang Bandung', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-007', name: 'Kabel Cat6 305m', category: 'Accessories', price: 2200000, cost: 1500000, stock: 80, minStock: 20, warehouse: 'Gudang Bandung', unit: 'box', status: 'Active' },
    { sku: 'PRD-008', name: 'Printer LaserJet Pro', category: 'Electronics', price: 5500000, cost: 3800000, stock: 60, minStock: 15, warehouse: 'Gudang Utama Jakarta', unit: 'pcs', status: 'Active' },
    { sku: 'PRD-009', name: 'Webcam 4K HDR', category: 'Electronics', price: 2800000, cost: 1800000, stock: 0, minStock: 25, warehouse: 'Gudang Surabaya', unit: 'pcs', status: 'Out of Stock' },
    { sku: 'PRD-010', name: 'Headset Noise Cancel', category: 'Accessories', price: 3200000, cost: 2000000, stock: 10, minStock: 30, warehouse: 'Gudang Utama Jakarta', unit: 'pcs', status: 'Low Stock' },
  ]);

  db.stockMovements.seed([
    { date: '2026-06-01', product: 'Laptop ProMax 15"', type: 'IN', quantity: 50, warehouse: 'Gudang Utama Jakarta', reference: 'PO-001', notes: 'Pembelian dari Supplier A' },
    { date: '2026-06-01', product: 'Monitor UltraWide 34"', type: 'OUT', quantity: 10, warehouse: 'Gudang Utama Jakarta', reference: 'SO-001', notes: 'Penjualan ke PT XYZ' },
    { date: '2026-06-02', product: 'Keyboard Mechanical RGB', type: 'IN', quantity: 200, warehouse: 'Gudang Surabaya', reference: 'PO-002', notes: 'Restock dari Supplier B' },
    { date: '2026-06-02', product: 'Server Rack 42U', type: 'OUT', quantity: 2, warehouse: 'Gudang Utama Jakarta', reference: 'SO-002', notes: 'Pengiriman ke PT ABC' },
    { date: '2026-06-02', product: 'Mouse Wireless Pro', type: 'TRANSFER', quantity: 100, warehouse: 'Gudang Surabaya → Gudang Bandung', reference: 'TF-001', notes: 'Transfer antar gudang' },
  ]);

  db.customers.seed([
    { name: 'PT Teknologi Maju', contact: 'Bapak Surya', email: 'surya@tekno.com', phone: '021-5551234', address: 'Jakarta Selatan', type: 'Corporate', creditLimit: 500000000, outstandingBalance: 125000000, status: 'Active' },
    { name: 'CV Mitra Solusi', contact: 'Ibu Wati', email: 'wati@mitrasolusi.com', phone: '021-5555678', address: 'Bandung', type: 'Corporate', creditLimit: 200000000, outstandingBalance: 45000000, status: 'Active' },
    { name: 'PT Global Infrastruktur', contact: 'Bapak Haris', email: 'haris@global.com', phone: '031-5559012', address: 'Surabaya', type: 'Corporate', creditLimit: 1000000000, outstandingBalance: 350000000, status: 'Active' },
    { name: 'Toko Komputer Jaya', contact: 'Bapak Dedi', email: 'dedi@kompjaya.com', phone: '022-5553456', address: 'Bandung', type: 'Retail', creditLimit: 50000000, outstandingBalance: 12000000, status: 'Active' },
    { name: 'PT Data Center Indo', contact: 'Ibu Lia', email: 'lia@datacenter.id', phone: '021-5557890', address: 'Jakarta Barat', type: 'Corporate', creditLimit: 2000000000, outstandingBalance: 780000000, status: 'Active' },
  ]);

  db.leads.seed([
    { name: 'PT Retail Nusantara', contact: 'Bapak Agus', email: 'agus@retail.com', phone: '021-4441234', source: 'Website', value: 250000000, stage: 'Qualification', probability: 40, assignedTo: 'Hendra Kusuma', notes: 'Tertarik dengan paket server' },
    { name: 'Startup Digital ID', contact: 'Ibu Sari', email: 'sari@digital.id', phone: '021-4445678', source: 'Referral', value: 80000000, stage: 'Proposal', probability: 60, assignedTo: 'Rina Fitriani', notes: 'Butuh setup kantor lengkap' },
    { name: 'Bank Merdeka', contact: 'Bapak Irwan', email: 'irwan@bankmerdeka.com', phone: '021-4449012', source: 'Cold Call', value: 1500000000, stage: 'Negotiation', probability: 75, assignedTo: 'Rina Fitriani', notes: 'Proyek infrastruktur IT besar' },
    { name: 'RS Harapan Bunda', contact: 'Dr. Ani', email: 'ani@rshb.com', phone: '021-4443456', source: 'Exhibition', value: 450000000, stage: 'Discovery', probability: 20, assignedTo: 'Hendra Kusuma', notes: 'Butuh network upgrade' },
    { name: 'Universitas Nusantara', contact: 'Bapak Prof. Darmawan', email: 'darmawan@uninus.ac.id', phone: '022-4447890', source: 'Website', value: 320000000, stage: 'Proposal', probability: 55, assignedTo: 'Hendra Kusuma', notes: 'Lab komputer 3 ruangan' },
  ]);

  db.salesOrders.seed([
    { orderNumber: 'SO-2026-001', date: '2026-06-01', customer: 'PT Teknologi Maju', items: '5x Laptop ProMax, 5x Monitor UltraWide', total: 137000000, status: 'Confirmed', paymentStatus: 'Partial', dueDate: '2026-07-01' },
    { orderNumber: 'SO-2026-002', date: '2026-06-01', customer: 'PT Global Infrastruktur', items: '2x Server Rack 42U, 2x UPS 3000VA', total: 114000000, status: 'Shipped', paymentStatus: 'Unpaid', dueDate: '2026-07-15' },
    { orderNumber: 'SO-2026-003', date: '2026-06-02', customer: 'CV Mitra Solusi', items: '20x Keyboard Mechanical, 20x Mouse Wireless', total: 45000000, status: 'Processing', paymentStatus: 'Paid', dueDate: '2026-06-30' },
    { orderNumber: 'SO-2026-004', date: '2026-06-02', customer: 'Toko Komputer Jaya', items: '10x Printer LaserJet, 5x Webcam 4K', total: 69000000, status: 'Draft', paymentStatus: 'Unpaid', dueDate: '2026-07-02' },
  ]);

  db.suppliers.seed([
    { name: 'PT Distributor Utama', contact: 'Bapak Joko', email: 'joko@distutama.com', phone: '021-6661234', address: 'Jakarta Pusat', category: 'Electronics', rating: 4.5, status: 'Active', paymentTerms: 'Net 30' },
    { name: 'CV Aksesoris Komputer', contact: 'Ibu Ratna', email: 'ratna@akseskomp.com', phone: '022-6665678', address: 'Bandung', category: 'Accessories', rating: 4.2, status: 'Active', paymentTerms: 'Net 14' },
    { name: 'PT Server Indonesia', contact: 'Bapak Bambang', email: 'bambang@serverid.com', phone: '021-6669012', address: 'Jakarta Timur', category: 'Infrastructure', rating: 4.8, status: 'Active', paymentTerms: 'Net 45' },
    { name: 'Global Tech Supply', contact: 'Mr. James', email: 'james@globaltech.com', phone: '+65-12345678', address: 'Singapore', category: 'Electronics', rating: 4.6, status: 'Active', paymentTerms: 'Net 60' },
  ]);

  db.purchaseOrders.seed([
    { poNumber: 'PO-2026-001', date: '2026-05-28', supplier: 'PT Distributor Utama', items: '50x Laptop ProMax 15"', total: 700000000, status: 'Received', paymentStatus: 'Paid', expectedDate: '2026-06-01' },
    { poNumber: 'PO-2026-002', date: '2026-05-30', supplier: 'CV Aksesoris Komputer', items: '200x Keyboard Mechanical RGB', total: 160000000, status: 'Received', paymentStatus: 'Partial', expectedDate: '2026-06-02' },
    { poNumber: 'PO-2026-003', date: '2026-06-01', supplier: 'PT Server Indonesia', items: '10x Server Rack 42U', total: 320000000, status: 'Shipped', paymentStatus: 'Unpaid', expectedDate: '2026-06-10' },
    { poNumber: 'PO-2026-004', date: '2026-06-02', supplier: 'Global Tech Supply', items: '100x Webcam 4K HDR, 50x Headset NC', total: 280000000, status: 'Confirmed', paymentStatus: 'Unpaid', expectedDate: '2026-06-20' },
    { poNumber: 'PO-2026-005', date: '2026-06-02', supplier: 'PT Distributor Utama', items: '30x Monitor UltraWide 34"', total: 195000000, status: 'Draft', paymentStatus: 'Unpaid', expectedDate: '2026-06-25' },
  ]);

  db.activities.seed([
    { date: '2026-06-02T08:15:00', user: 'Ahmad Wijaya', module: 'Finance', action: 'Membuat jurnal JV-005', type: 'create' },
    { date: '2026-06-02T08:30:00', user: 'Rina Fitriani', module: 'Sales', action: 'Update status SO-2026-002 ke Shipped', type: 'update' },
    { date: '2026-06-02T09:00:00', user: 'Rudi Hartono', module: 'Inventory', action: 'Terima barang PO-2026-002', type: 'update' },
    { date: '2026-06-02T09:15:00', user: 'Hendra Kusuma', module: 'Sales', action: 'Tambah lead baru: Universitas Nusantara', type: 'create' },
    { date: '2026-06-02T09:30:00', user: 'Siti Rahayu', module: 'HR', action: 'Update status cuti Putri Wulandari', type: 'update' },
    { date: '2026-06-02T10:00:00', user: 'Lisa Permata', module: 'Finance', action: 'Posting jurnal JV-004', type: 'update' },
    { date: '2026-06-02T10:30:00', user: 'Budi Santoso', module: 'Procurement', action: 'Buat PO-2026-005 ke PT Distributor Utama', type: 'create' },
  ]);

  db.ap_ar.seed([
    { refNumber: 'INV-001', type: 'Piutang', partner: 'PT Teknologi Maju', date: '2026-05-15', dueDate: '2026-06-15', amount: 125000000, status: 'Belum Lunas' },
    { refNumber: 'INV-002', type: 'Piutang', partner: 'CV Mitra Solusi', date: '2026-05-20', dueDate: '2026-06-20', amount: 45000000, status: 'Belum Lunas' },
    { refNumber: 'BILL-001', type: 'Hutang', partner: 'PT Distributor Utama', date: '2026-05-28', dueDate: '2026-06-27', amount: 35000000, status: 'Lunas' },
    { refNumber: 'BILL-002', type: 'Hutang', partner: 'CV Aksesoris Komputer', date: '2026-06-01', dueDate: '2026-06-15', amount: 15000000, status: 'Belum Lunas' },
  ]);

  console.log('✅ Database seeding complete!\n');
}

// ═══════════════════════════════════════════════════════════
// API ROUTES — DASHBOARD
// ═══════════════════════════════════════════════════════════
app.get('/api/dashboard/stats', (req, res) => {
  const totalEmployees = db.employees.count();
  const totalProducts = db.products.count();
  const totalCustomers = db.customers.count();
  const totalSuppliers = db.suppliers.count();

  const revenue = db.accounts.getAll().find(a => a.code === '4000');
  const expenses = db.accounts.getAll().filter(a => a.type === 'Expense');
  const totalExpenses = expenses.reduce((s, e) => s + e.balance, 0);
  const totalRevenue = revenue ? revenue.balance : 0;

  const salesOrders = db.salesOrders.getAll();
  const purchaseOrders = db.purchaseOrders.getAll();
  const leads = db.leads.getAll();
  const activities = db.activities.getAll();

  const lowStockProducts = db.products.getAll().filter(p => p.stock <= p.minStock);

  res.json({
    totalEmployees,
    totalProducts,
    totalCustomers,
    totalSuppliers,
    totalRevenue,
    totalExpenses,
    netProfit: totalRevenue - totalExpenses,
    totalSalesOrders: salesOrders.length,
    totalPurchaseOrders: purchaseOrders.length,
    totalLeads: leads.length,
    pipelineValue: leads.reduce((s, l) => s + l.value, 0),
    lowStockCount: lowStockProducts.length,
    recentActivities: activities.sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 10),
    salesByStatus: {
      Draft: salesOrders.filter(o => o.status === 'Draft').length,
      Processing: salesOrders.filter(o => o.status === 'Processing').length,
      Confirmed: salesOrders.filter(o => o.status === 'Confirmed').length,
      Shipped: salesOrders.filter(o => o.status === 'Shipped').length,
    },
    monthlyRevenue: [
      { month: 'Jan', value: 750000000 },
      { month: 'Feb', value: 820000000 },
      { month: 'Mar', value: 690000000 },
      { month: 'Apr', value: 910000000 },
      { month: 'May', value: 870000000 },
      { month: 'Jun', value: 950000000 },
    ]
  });
});

// ═══════════════════════════════════════════════════════════
// API ROUTES — HR
// ═══════════════════════════════════════════════════════════
app.get('/api/employees', (req, res) => res.json(db.employees.getAll(req.query)));
app.get('/api/employees/:id', (req, res) => {
  const emp = db.employees.getById(req.params.id);
  emp ? res.json(emp) : res.status(404).json({ error: 'Not found' });
});
app.post('/api/employees', (req, res) => res.status(201).json(db.employees.create(req.body)));
app.put('/api/employees/:id', (req, res) => {
  const emp = db.employees.update(req.params.id, req.body);
  emp ? res.json(emp) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/employees/:id', (req, res) => {
  db.employees.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/departments', (req, res) => res.json(db.departments.getAll(req.query)));
app.post('/api/departments', (req, res) => res.status(201).json(db.departments.create(req.body)));
app.put('/api/departments/:id', (req, res) => {
  const dept = db.departments.update(req.params.id, req.body);
  dept ? res.json(dept) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/departments/:id', (req, res) => {
  db.departments.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/attendance', (req, res) => res.json(db.attendance.getAll(req.query)));
app.post('/api/attendance', (req, res) => res.status(201).json(db.attendance.create(req.body)));

// ═══════════════════════════════════════════════════════════
// API ROUTES — FINANCE
// ═══════════════════════════════════════════════════════════
app.get('/api/accounts', (req, res) => res.json(db.accounts.getAll(req.query)));
app.post('/api/accounts', (req, res) => res.status(201).json(db.accounts.create(req.body)));
app.put('/api/accounts/:id', (req, res) => {
  const acc = db.accounts.update(req.params.id, req.body);
  acc ? res.json(acc) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/accounts/:id', (req, res) => {
  db.accounts.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/journals', (req, res) => res.json(db.journals.getAll(req.query)));
app.post('/api/journals', (req, res) => res.status(201).json(db.journals.create(req.body)));
app.put('/api/journals/:id', (req, res) => {
  const j = db.journals.update(req.params.id, req.body);
  j ? res.json(j) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/journals/:id', (req, res) => {
  db.journals.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/ap-ar', (req, res) => res.json(db.ap_ar.getAll(req.query)));
app.post('/api/ap-ar', (req, res) => res.status(201).json(db.ap_ar.create(req.body)));
app.put('/api/ap-ar/:id', (req, res) => {
  const item = db.ap_ar.update(req.params.id, req.body);
  item ? res.json(item) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/ap-ar/:id', (req, res) => {
  db.ap_ar.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

// ═══════════════════════════════════════════════════════════
// API ROUTES — INVENTORY
// ═══════════════════════════════════════════════════════════
app.get('/api/products', (req, res) => res.json(db.products.getAll(req.query)));
app.get('/api/products/:id', (req, res) => {
  const p = db.products.getById(req.params.id);
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
});
app.post('/api/products', (req, res) => res.status(201).json(db.products.create(req.body)));
app.put('/api/products/:id', (req, res) => {
  const p = db.products.update(req.params.id, req.body);
  p ? res.json(p) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/products/:id', (req, res) => {
  db.products.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/warehouses', (req, res) => res.json(db.warehouses.getAll(req.query)));
app.post('/api/warehouses', (req, res) => res.status(201).json(db.warehouses.create(req.body)));

app.get('/api/stock-movements', (req, res) => res.json(db.stockMovements.getAll(req.query)));
app.post('/api/stock-movements', (req, res) => res.status(201).json(db.stockMovements.create(req.body)));

// ═══════════════════════════════════════════════════════════
// API ROUTES — SALES / CRM
// ═══════════════════════════════════════════════════════════
app.get('/api/customers', (req, res) => res.json(db.customers.getAll(req.query)));
app.post('/api/customers', (req, res) => res.status(201).json(db.customers.create(req.body)));
app.put('/api/customers/:id', (req, res) => {
  const c = db.customers.update(req.params.id, req.body);
  c ? res.json(c) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/customers/:id', (req, res) => {
  db.customers.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/leads', (req, res) => res.json(db.leads.getAll(req.query)));
app.post('/api/leads', (req, res) => res.status(201).json(db.leads.create(req.body)));
app.put('/api/leads/:id', (req, res) => {
  const l = db.leads.update(req.params.id, req.body);
  l ? res.json(l) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/leads/:id', (req, res) => {
  db.leads.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/sales-orders', (req, res) => res.json(db.salesOrders.getAll(req.query)));
app.post('/api/sales-orders', (req, res) => res.status(201).json(db.salesOrders.create(req.body)));
app.put('/api/sales-orders/:id', (req, res) => {
  const o = db.salesOrders.update(req.params.id, req.body);
  o ? res.json(o) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/sales-orders/:id', (req, res) => {
  db.salesOrders.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

// ═══════════════════════════════════════════════════════════
// API ROUTES — PROCUREMENT
// ═══════════════════════════════════════════════════════════
app.get('/api/suppliers', (req, res) => res.json(db.suppliers.getAll(req.query)));
app.post('/api/suppliers', (req, res) => res.status(201).json(db.suppliers.create(req.body)));
app.put('/api/suppliers/:id', (req, res) => {
  const s = db.suppliers.update(req.params.id, req.body);
  s ? res.json(s) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/suppliers/:id', (req, res) => {
  db.suppliers.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

app.get('/api/purchase-orders', (req, res) => res.json(db.purchaseOrders.getAll(req.query)));
app.post('/api/purchase-orders', (req, res) => res.status(201).json(db.purchaseOrders.create(req.body)));
app.put('/api/purchase-orders/:id', (req, res) => {
  const po = db.purchaseOrders.update(req.params.id, req.body);
  po ? res.json(po) : res.status(404).json({ error: 'Not found' });
});
app.delete('/api/purchase-orders/:id', (req, res) => {
  db.purchaseOrders.delete(req.params.id) ? res.json({ success: true }) : res.status(404).json({ error: 'Not found' });
});

// ═══════════════════════════════════════════════════════════
// API ROUTES — REPORTS
// ═══════════════════════════════════════════════════════════
app.get('/api/reports/financial-summary', (req, res) => {
  const accounts = db.accounts.getAll();
  const assets = accounts.filter(a => a.type === 'Asset');
  const liabilities = accounts.filter(a => a.type === 'Liability');
  const equity = accounts.filter(a => a.type === 'Equity');
  const revenue = accounts.filter(a => a.type === 'Revenue');
  const expenses = accounts.filter(a => a.type === 'Expense');

  res.json({
    totalAssets: assets.reduce((s, a) => s + a.balance, 0),
    totalLiabilities: liabilities.reduce((s, a) => s + a.balance, 0),
    totalEquity: equity.reduce((s, a) => s + a.balance, 0),
    totalRevenue: revenue.reduce((s, a) => s + a.balance, 0),
    totalExpenses: expenses.reduce((s, a) => s + a.balance, 0),
    netIncome: revenue.reduce((s, a) => s + a.balance, 0) - expenses.reduce((s, a) => s + a.balance, 0),
    assets, liabilities, equity, revenue, expenses
  });
});

app.get('/api/reports/inventory-summary', (req, res) => {
  const products = db.products.getAll();
  const totalValue = products.reduce((s, p) => s + (p.stock * p.cost), 0);
  const totalRetailValue = products.reduce((s, p) => s + (p.stock * p.price), 0);
  const lowStock = products.filter(p => p.stock <= p.minStock);
  const outOfStock = products.filter(p => p.stock === 0);

  const byCategory = {};
  products.forEach(p => {
    if (!byCategory[p.category]) byCategory[p.category] = { count: 0, value: 0, items: 0 };
    byCategory[p.category].count++;
    byCategory[p.category].value += p.stock * p.cost;
    byCategory[p.category].items += p.stock;
  });

  res.json({ totalProducts: products.length, totalValue, totalRetailValue, lowStock, outOfStock, byCategory });
});

app.get('/api/reports/sales-summary', (req, res) => {
  const orders = db.salesOrders.getAll();
  const leads = db.leads.getAll();
  const customers = db.customers.getAll();

  const totalSales = orders.reduce((s, o) => s + o.total, 0);
  const paidOrders = orders.filter(o => o.paymentStatus === 'Paid');
  const unpaidOrders = orders.filter(o => o.paymentStatus === 'Unpaid');

  const stageDistribution = {};
  leads.forEach(l => {
    stageDistribution[l.stage] = (stageDistribution[l.stage] || 0) + 1;
  });

  res.json({
    totalOrders: orders.length,
    totalSales,
    paidCount: paidOrders.length,
    unpaidCount: unpaidOrders.length,
    totalCustomers: customers.length,
    totalLeads: leads.length,
    pipelineValue: leads.reduce((s, l) => s + l.value, 0),
    stageDistribution,
    outstandingReceivables: customers.reduce((s, c) => s + c.outstandingBalance, 0),
  });
});

app.get('/api/reports/hr-summary', (req, res) => {
  const employees = db.employees.getAll();
  const departments = db.departments.getAll();
  const attendance = db.attendance.getAll();

  const byDepartment = {};
  employees.forEach(e => {
    if (!byDepartment[e.department]) byDepartment[e.department] = { count: 0, totalSalary: 0 };
    byDepartment[e.department].count++;
    byDepartment[e.department].totalSalary += e.salary;
  });

  const totalSalary = employees.reduce((s, e) => s + e.salary, 0);
  const presentToday = attendance.filter(a => a.status === 'Present').length;
  const lateToday = attendance.filter(a => a.status === 'Late').length;
  const absentToday = attendance.filter(a => a.status === 'Absent').length;

  res.json({
    totalEmployees: employees.length,
    totalDepartments: departments.length,
    totalSalary,
    avgSalary: Math.round(totalSalary / employees.length),
    byDepartment,
    attendanceToday: { present: presentToday, late: lateToday, absent: absentToday },
    activeEmployees: employees.filter(e => e.status === 'Active').length,
    onLeave: employees.filter(e => e.status === 'On Leave').length,
  });
});

// ═══════════════════════════════════════════════════════════
// ACTIVITIES LOG
// ═══════════════════════════════════════════════════════════
app.get('/api/activities', (req, res) => {
  const activities = db.activities.getAll();
  res.json(activities.sort((a, b) => new Date(b.date) - new Date(a.date)));
});
app.post('/api/activities', (req, res) => res.status(201).json(db.activities.create(req.body)));

// ═══════════════════════════════════════════════════════════
// FALLBACK — Serve SPA
// ═══════════════════════════════════════════════════════════
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ═══════════════════════════════════════════════════════════
// START SERVER
// ═══════════════════════════════════════════════════════════
seedDatabase();

app.listen(PORT, () => {
  console.log(`🚀 ERP System running at http://localhost:${PORT}`);
  console.log(`📊 API available at http://localhost:${PORT}/api`);
});
