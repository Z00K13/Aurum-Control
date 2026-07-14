// ==================================================================
// AURUM CONTROL — Logica del Sistema (Vanilla JS + LocalStorage)
// ==================================================================

// --- Datos Iniciales de Respaldo (Mock Data) ---
const initialBranches = [
  { id: 'B1', name: 'Matriz Principal', address: 'Av. de la Reforma 450, Centro', phone: '555-0192' },
  { id: 'B2', name: 'Sucursal Centro Histórico', address: 'Calle Madero 28, Centro', phone: '555-0143' },
  { id: 'B3', name: 'Sucursal Plaza San Pedro', address: 'Blvd. San Pedro 1024, Local 14', phone: '555-0177' }
];

const initialCategories = [
  { id: 'CAT1', name: 'Anillos', code: 'AN', description: 'Anillos de compromiso, matrimonio y moda' },
  { id: 'CAT2', name: 'Collares y Cadenas', code: 'CO', description: 'Cadenas, collares, gargantillas y dijes' },
  { id: 'CAT3', name: 'Pulseras', code: 'PU', description: 'Esclavas, pulseras de eslabones y brazaletes' },
  { id: 'CAT4', name: 'Aretes y Pendientes', code: 'AR', description: 'Broqueles, arracadas y aretes largos' },
  { id: 'CAT5', name: 'Relojería de Lujo', code: 'RE', description: 'Relojes de marcas premium y colección' }
];

const initialProducts = [
  {
    id: 'P1',
    code: 'AN-OR18-001',
    name: 'Anillo de Compromiso Tiffany Oro 18K',
    description: 'Anillo de oro amarillo de 18K con diamante central de 0.5 quilates corte brillante.',
    categoryId: 'CAT1',
    metal: 'Oro 18K Amarillo',
    weight: 4.2,
    carats: 0.5,
    buyPrice: 12000,
    sellPrice: 24500,
    lowStockAlert: 2,
    stock: { 'B1': 5, 'B2': 2, 'B3': 1 }
  },
  {
    id: 'P2',
    code: 'CO-PL92-002',
    name: 'Cadena de Plata Italiana .925 Figaro',
    description: 'Cadena de plata de ley .925 de 55 cm, eslabón Figaro de 5mm.',
    categoryId: 'CAT2',
    metal: 'Plata Ley .925',
    weight: 18.5,
    carats: 0,
    buyPrice: 650,
    sellPrice: 1890,
    lowStockAlert: 5,
    stock: { 'B1': 15, 'B2': 8, 'B3': 10 }
  },
  {
    id: 'P3',
    code: 'AN-OR14-003',
    name: 'Argolla de Matrimonio Clásica Oro 14K',
    description: 'Argolla clásica de oro blanco de 14K con acabado pulido espejo, 4mm de ancho.',
    categoryId: 'CAT1',
    metal: 'Oro 14K Blanco',
    weight: 3.8,
    carats: 0,
    buyPrice: 4200,
    sellPrice: 8900,
    lowStockAlert: 3,
    stock: { 'B1': 8, 'B2': 4, 'B3': 3 }
  },
  {
    id: 'P4',
    code: 'AR-OR18-004',
    name: 'Broqueles de Oro Amarillo 18K con Zafiro',
    description: 'Aretes tipo broquel de oro de 18K con zafiro natural redondo de 3mm.',
    categoryId: 'CAT4',
    metal: 'Oro 18K Amarillo',
    weight: 2.1,
    carats: 0.3,
    buyPrice: 3800,
    sellPrice: 7990,
    lowStockAlert: 2,
    stock: { 'B1': 3, 'B2': 1, 'B3': 2 }
  },
  {
    id: 'P5',
    code: 'PU-OR14-005',
    name: 'Esclava Tejido Cartier Oro Blanco 14K',
    description: 'Esclava para caballero de oro blanco de 14K, tejido Cartier, 20 cm de largo.',
    categoryId: 'CAT3',
    metal: 'Oro 14K Blanco',
    weight: 12.4,
    carats: 0,
    buyPrice: 9500,
    sellPrice: 19800,
    lowStockAlert: 2,
    stock: { 'B1': 2, 'B2': 0, 'B3': 1 }
  },
  {
    id: 'P6',
    code: 'RE-ACXX-006',
    name: 'Reloj Cartier Tank Must de Acero',
    description: 'Reloj de cuarzo de alta gama, caja de acero, esfera plateada, correa de piel de becerro.',
    categoryId: 'CAT5',
    metal: 'Acero Inoxidable',
    weight: 75.0,
    carats: 0,
    buyPrice: 35000,
    sellPrice: 62000,
    lowStockAlert: 1,
    stock: { 'B1': 2, 'B2': 1, 'B3': 0 }
  }
];

const generateInitialDates = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toISOString();
};

const initialSales = [
  {
    id: 'V-1001',
    code: 'TKT-2026-0701',
    date: generateInitialDates(6),
    branchId: 'B1',
    customerName: 'Juan Pérez',
    items: [{ productId: 'P1', quantity: 1, price: 24500, cost: 12000, name: 'Anillo de Compromiso Tiffany Oro 18K' }],
    subtotal: 24500,
    discount: 1000,
    tax: 3760,
    total: 27260,
    paymentMethod: 'Tarjeta de Crédito',
    notes: 'Cliente frecuente, se aplicó descuento de $1000.'
  },
  {
    id: 'V-1002',
    code: 'TKT-2026-0702',
    date: generateInitialDates(5),
    branchId: 'B2',
    customerName: 'María Rodríguez',
    items: [{ productId: 'P2', quantity: 2, price: 1890, cost: 650, name: 'Cadena de Plata Italiana .925 eslabón Figaro' }],
    subtotal: 3780,
    discount: 0,
    tax: 604.8,
    total: 4384.8,
    paymentMethod: 'Efectivo',
    notes: 'Pago completo en ventanilla.'
  },
  {
    id: 'V-1003',
    code: 'TKT-2026-0703',
    date: generateInitialDates(4),
    branchId: 'B3',
    customerName: 'Carlos Gómez',
    items: [{ productId: 'P3', quantity: 1, price: 8900, cost: 4200, name: 'Argolla de Matrimonio Clásica Oro 14K' }],
    subtotal: 8900,
    discount: 450,
    tax: 1352,
    total: 9802,
    paymentMethod: 'Transferencia',
    notes: 'Pago recibido y validado por administración.'
  },
  {
    id: 'V-1004',
    code: 'TKT-2026-0704',
    date: generateInitialDates(3),
    branchId: 'B1',
    customerName: 'Sofía Martínez',
    items: [
      { productId: 'P4', quantity: 1, price: 7990, cost: 3800, name: 'Broqueles de Oro Amarillo 18K con Zafiro' },
      { productId: 'P2', quantity: 1, price: 1890, cost: 650, name: 'Cadena de Plata Italiana .925 eslabón Figaro' }
    ],
    subtotal: 9880,
    discount: 500,
    tax: 1500.8,
    total: 10880.8,
    paymentMethod: 'Tarjeta de Débito',
    notes: ''
  },
  {
    id: 'V-1005',
    code: 'TKT-2026-0705',
    date: generateInitialDates(2),
    branchId: 'B2',
    customerName: 'Jorge Hernández',
    items: [{ productId: 'P5', quantity: 1, price: 19800, cost: 9500, name: 'Esclava Tejido Cartier Oro Blanco 14K' }],
    subtotal: 19800,
    discount: 0,
    tax: 3168,
    total: 22968,
    paymentMethod: 'Tarjeta de Crédito',
    notes: 'Empacado para regalo.'
  },
  {
    id: 'V-1006',
    code: 'TKT-2026-0706',
    date: generateInitialDates(1),
    branchId: 'B1',
    customerName: 'Lucía Fernández',
    items: [{ productId: 'P2', quantity: 3, price: 1890, cost: 650, name: 'Cadena de Plata Italiana .925 eslabón Figaro' }],
    subtotal: 5670,
    discount: 200,
    tax: 875.2,
    total: 6345.2,
    paymentMethod: 'Efectivo',
    notes: ''
  }
];

const initialStockMovements = [
  {
    id: 'M1',
    date: generateInitialDates(7),
    type: 'Entrada',
    productId: 'P1',
    productName: 'Anillo de Compromiso Tiffany Oro 18K',
    quantity: 10,
    branchId: 'B1',
    branchName: 'Matriz Principal',
    reason: 'Abastecimiento de Proveedor',
    user: 'Administrador'
  },
  {
    id: 'M2',
    date: generateInitialDates(6),
    type: 'Traspaso',
    productId: 'P1',
    productName: 'Anillo de Compromiso Tiffany Oro 18K',
    quantity: 2,
    branchId: 'B1',
    targetBranchId: 'B2',
    branchName: 'Matriz Principal',
    targetBranchName: 'Sucursal Centro Histórico',
    reason: 'Traspaso por alta demanda',
    user: 'Administrador'
  },
  {
    id: 'M3',
    date: generateInitialDates(5),
    type: 'Entrada',
    productId: 'P6',
    productName: 'Reloj Cartier Tank Must de Acero',
    quantity: 3,
    branchId: 'B1',
    branchName: 'Matriz Principal',
    reason: 'Compra inicial',
    user: 'Administrador'
  },
  {
    id: 'M4',
    date: generateInitialDates(4),
    type: 'Salida',
    productId: 'P2',
    productName: 'Cadena de Plata Italiana .925 eslabón Figaro',
    quantity: 1,
    branchId: 'B3',
    branchName: 'Sucursal Plaza San Pedro',
    reason: 'Merma - Eslabón dañado en exhibición',
    user: 'Gerente San Pedro'
  },
  {
    id: 'M5',
    date: generateInitialDates(3),
    type: 'Traspaso',
    productId: 'P6',
    productName: 'Reloj Cartier Tank Must de Acero',
    quantity: 1,
    branchId: 'B1',
    targetBranchId: 'B2',
    branchName: 'Matriz Principal',
    targetBranchName: 'Sucursal Centro Histórico',
    reason: 'Traspaso de inventario',
    user: 'Administrador'
  }
];


// --- Carga del Estado (LocalStorage) ---
let branches = JSON.parse(localStorage.getItem('aurum_branches')) || initialBranches;
let categories = JSON.parse(localStorage.getItem('aurum_categories')) || initialCategories;
let products = JSON.parse(localStorage.getItem('aurum_products')) || initialProducts;
let sales = JSON.parse(localStorage.getItem('aurum_sales')) || initialSales;
let stockMovements = JSON.parse(localStorage.getItem('aurum_movements')) || initialStockMovements;

let activeTab = 'dashboard';
let selectedBranchId = localStorage.getItem('aurum_active_branch') || 'B1';
let timePeriod = 'week';
let darkMode = localStorage.getItem('aurum_dark_mode') === 'true';

let cart = [];
let selectedProductId = null;
let editingProduct = null;

// --- Formateadores de Utilidad ---
const formatCurrency = (val) => {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN'
  }).format(val || 0);
};

const formatDateReadable = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  return date.toLocaleDateString('es-MX', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const saveState = () => {
  localStorage.setItem('aurum_branches', JSON.stringify(branches));
  localStorage.setItem('aurum_categories', JSON.stringify(categories));
  localStorage.setItem('aurum_products', JSON.stringify(products));
  localStorage.setItem('aurum_sales', JSON.stringify(sales));
  localStorage.setItem('aurum_movements', JSON.stringify(stockMovements));
};

// --- Toast de Notificación ---
const showToast = (message, type = 'success') => {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `card`;
  toast.style.cssText = `
    padding: 12px 18px;
    background-color: var(--card);
    border: 0.75px solid ${type === 'success' ? 'var(--ok)' : 'var(--danger)'};
    box-shadow: 0 10px 30px rgba(0,0,0,0.15);
    color: ${type === 'success' ? 'var(--ok-text)' : 'var(--danger-text)'};
    font-size: 11px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    pointer-events: auto;
    animation: slideIn 0.3s ease forwards;
    display: flex;
    align-items: center;
    gap: 8px;
  `;
  
  const icon = document.createElement('i');
  icon.setAttribute('data-lucide', type === 'success' ? 'check-circle' : 'alert-triangle');
  icon.style.width = '14px';
  icon.style.height = '14px';
  
  const text = document.createElement('span');
  text.innerText = message;
  
  toast.appendChild(icon);
  toast.appendChild(text);
  container.appendChild(toast);
  
  lucide.createIcons();

  setTimeout(() => {
    toast.style.animation = 'none';
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, 3500);
};

// --- Modales ---
const openModal = (modalId) => {
  document.getElementById(modalId).style.display = 'flex';
};

const closeModal = (modalId) => {
  document.getElementById(modalId).style.display = 'none';
};

// --- Cambio de Tema (Modo Oscuro) ---
const applyTheme = () => {
  if (darkMode) {
    document.documentElement.classList.add('dark');
    document.getElementById('theme-icon-light').style.display = 'none';
    document.getElementById('theme-icon-dark').style.display = 'block';
  } else {
    document.documentElement.classList.remove('dark');
    document.getElementById('theme-icon-light').style.display = 'block';
    document.getElementById('theme-icon-dark').style.display = 'none';
  }
  localStorage.setItem('aurum_dark_mode', darkMode);
};

// --- Navegación por Tabs ---
const switchTab = (tabName) => {
  activeTab = tabName;
  
  // Ocultar todos
  document.querySelectorAll('.tab-content').forEach(el => el.style.display = 'none');
  // Quitar active de sidebar links
  document.querySelectorAll('.sidebar-link').forEach(el => el.classList.remove('active'));
  
  // Mostrar seleccionado
  document.getElementById(`tab-${tabName}-content`).style.display = 'block';
  const matchingLink = document.querySelector(`.sidebar-link[data-tab="${tabName}"]`);
  if (matchingLink) matchingLink.classList.add('active');
  
  // Actualizar Título de Cabecera
  const titles = {
    'dashboard': { t: 'Panel de Control', s: 'Métricas generales de la joyería' },
    'catalog': { t: 'Catálogo de Artículos', s: 'Gestión de joyas, metales e inventario' },
    'pos': { t: 'Terminal Punto de Venta', s: 'Registro de ventas y facturación de caja' },
    'branches': { t: 'Red de Sucursales', s: 'Puntos de venta y almacenamiento' },
    'history': { t: 'Historial de Operaciones', s: 'Libro de auditoría y movimientos de mercancía' }
  };
  
  document.getElementById('page-title').innerText = titles[tabName].t;
  document.getElementById('page-subtitle').innerText = titles[tabName].s;
  
  // Mostrar / Ocultar selector de período
  const periodSelector = document.getElementById('period-selector-container');
  if (tabName === 'dashboard') {
    periodSelector.style.display = 'flex';
  } else {
    periodSelector.style.display = 'none';
  }
  
  // Re-renderizar contenido de la tab seleccionada
  renderActiveTab();
};

// --- RENDERERS ---

const renderActiveTab = () => {
  if (activeTab === 'dashboard') renderDashboard();
  else if (activeTab === 'catalog') renderCatalog();
  else if (activeTab === 'pos') renderPOS();
  else if (activeTab === 'branches') renderBranches();
  else if (activeTab === 'history') renderHistory();
};

// ── 1. RENDER DASHBOARD ──
const renderDashboard = () => {
  // Filtrar Ventas por Sucursal y Periodo
  let filteredSales = sales;
  if (selectedBranchId !== 'ALL') {
    filteredSales = sales.filter(s => s.branchId === selectedBranchId);
  }
  
  const now = new Date();
  if (timePeriod !== 'all') {
    filteredSales = filteredSales.filter(s => {
      const saleDate = new Date(s.date);
      const diffTime = Math.abs(now - saleDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (timePeriod === 'week') return diffDays <= 7;
      if (timePeriod === 'month') return diffDays <= 30;
      if (timePeriod === 'year') return diffDays <= 365;
      return true;
    });
  }

  // Cálculos de KPIs
  let totalRevenue = 0;
  let totalSoldItems = 0;
  filteredSales.forEach(s => {
    totalRevenue += s.total;
    s.items.forEach(i => totalSoldItems += i.quantity);
  });

  // Inventario y Alertas
  let totalStock = 0;
  let inventoryValue = 0;
  let activeAlerts = 0;
  let alertListHTML = '';
  
  products.forEach(p => {
    // Stock en la sucursal seleccionada
    let pStock = 0;
    if (selectedBranchId === 'ALL') {
      pStock = Object.values(p.stock).reduce((a, b) => a + b, 0);
    } else {
      pStock = p.stock[selectedBranchId] || 0;
    }
    
    totalStock += pStock;
    inventoryValue += (pStock * p.sellPrice);
    
    if (pStock <= p.lowStockAlert) {
      activeAlerts++;
      alertListHTML += `
        <div class="stock-alert-item">
          <div class="stock-alert-details">
            <h4>${p.name}</h4>
            <span style="font-size: 10px; color: var(--text-2); font-family: var(--mono);">${p.code} • ${p.metal}</span>
          </div>
          <div class="stock-alert-qty">
            <strong>${pStock}</strong> / ${p.lowStockAlert} u.
          </div>
        </div>
      `;
    }
  });

  // Asignar KPI values
  document.getElementById('kpi-revenue').innerText = formatCurrency(totalRevenue);
  document.getElementById('kpi-sold').innerText = totalSoldItems;
  document.getElementById('kpi-stock').innerText = totalStock;
  document.getElementById('kpi-inventory-val').innerText = formatCurrency(inventoryValue);
  document.getElementById('kpi-alerts').innerText = activeAlerts;
  
  document.getElementById('alert-count-badge').innerText = `${activeAlerts} Alertas`;
  document.getElementById('stock-alerts-list').innerHTML = alertListHTML || `
    <div style="text-align: center; color: var(--text-2); padding: 30px 10px; font-size: 11px;">
      <i data-lucide="check-circle" style="width: 20px; height: 20px; color: var(--ok); margin-bottom: 6px; display: block; margin-left: auto; margin-right: auto;"></i>
      Sin alertas de stock bajo. Todo el inventario está óptimo.
    </div>
  `;

  // Gráfico de Ventas (simulado)
  // Agrupar ventas de los últimos 7 días
  const chartContainer = document.querySelector('.sales-chart-container');
  let chartHTML = '';
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const dailyTotals = Array(7).fill(0);
  
  sales.forEach(s => {
    const saleDate = new Date(s.date);
    const dayDiff = Math.floor((now - saleDate) / (1000 * 60 * 60 * 24));
    if (dayDiff >= 0 && dayDiff < 7) {
      dailyTotals[6 - dayDiff] += s.total;
    }
  });
  
  const maxVal = Math.max(...dailyTotals, 1000);
  for (let i = 0; i < 7; i++) {
    const dayIndex = (now.getDay() - 6 + i + 7) % 7;
    const heightPercent = Math.min((dailyTotals[i] / maxVal) * 80 + 5, 85);
    chartHTML += `
      <div style="flex: 1; display: flex; flex-direction: column; align-items: center; height: 100%;">
        <span style="font-size: 9px; font-family: var(--mono); color: var(--gold); margin-bottom: 4px; font-weight: 500;">
          ${dailyTotals[i] > 0 ? '$' + Math.round(dailyTotals[i] / 100) / 10 + 'k' : ''}
        </span>
        <div style="width: 20px; height: ${heightPercent}%; background-color: ${dailyTotals[i] > 0 ? 'var(--gold)' : 'var(--border)'}; border-radius: 2px 2px 0 0; transition: height 0.3s ease; box-shadow: ${dailyTotals[i] > 0 ? '0 4px 12px var(--gold-glow)' : 'none'};"></div>
        <span style="font-size: 9px; color: var(--text-2); text-transform: uppercase; margin-top: 6px; letter-spacing: 0.05em;">${days[dayIndex]}</span>
      </div>
    `;
  }
  chartContainer.innerHTML = chartHTML;

  // Distribución por Categorías
  const catDistribution = {};
  categories.forEach(c => catDistribution[c.id] = { name: c.name, count: 0 });
  products.forEach(p => {
    let pStock = selectedBranchId === 'ALL' ? Object.values(p.stock).reduce((a, b) => a + b, 0) : p.stock[selectedBranchId] || 0;
    if (catDistribution[p.categoryId]) {
      catDistribution[p.categoryId].count += pStock;
    }
  });

  const maxCatCount = Math.max(...Object.values(catDistribution).map(c => c.count), 1);
  let catBarsHTML = '';
  Object.values(catDistribution).forEach(c => {
    const percent = (c.count / maxCatCount) * 100;
    catBarsHTML += `
      <div class="category-bar-row">
        <span class="category-bar-name" title="${c.name}">${c.name}</span>
        <div class="category-bar-track">
          <div class="category-bar-fill" style="width: ${percent}%;"></div>
        </div>
        <span class="category-bar-value">${c.count} unidades</span>
      </div>
    `;
  });
  document.getElementById('category-distribution-bars').innerHTML = catBarsHTML;

  // Últimos Movimientos
  let recentMovementsHTML = '';
  const recentLogs = stockMovements.slice(0, 5);
  recentLogs.forEach(m => {
    let badgeClass = 'badge-info';
    if (m.type === 'Entrada') badgeClass = 'badge-success';
    else if (m.type === 'Salida') badgeClass = 'badge-danger';
    else if (m.type === 'Traspaso') badgeClass = 'badge-warn';
    else if (m.type === 'Venta') badgeClass = 'badge-ok';

    recentMovementsHTML += `
      <tr>
        <td style="font-size: 10px; color: var(--text-2);">${new Date(m.date).toLocaleDateString('es-MX', {month:'short', day:'2-digit'})}</td>
        <td><span class="badge ${badgeClass}">${m.type}</span></td>
        <td style="font-weight: 500; font-size: 11px;">${m.productName}</td>
        <td class="text-right text-mono"><strong>${m.quantity}</strong></td>
      </tr>
    `;
  });
  document.getElementById('recent-movements-tbody').innerHTML = recentMovementsHTML || `
    <tr>
      <td colspan="4" style="text-align: center; color: var(--text-2); padding: 20px;">Sin movimientos registrados.</td>
    </tr>
  `;

  lucide.createIcons();
};

// ── 2. RENDER CATALOG ──
const renderCatalog = () => {
  const searchQuery = document.getElementById('catalog-search').value.toLowerCase();
  const categoryFilter = document.getElementById('catalog-category-filter').value;
  
  let filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery) ||
                          p.code.toLowerCase().includes(searchQuery) ||
                          p.metal.toLowerCase().includes(searchQuery);
    const matchesCategory = categoryFilter === 'ALL' || p.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  let tableHTML = '';
  filteredProducts.forEach(p => {
    const categoryName = categories.find(c => c.id === p.categoryId)?.name || 'Sin Categoría';
    const totalStock = Object.values(p.stock).reduce((a, b) => a + b, 0);
    const hasLowStock = totalStock <= p.lowStockAlert;

    tableHTML += `
      <tr class="${selectedProductId === p.id ? 'selected' : ''}" style="cursor: pointer;" onclick="selectProduct('${p.id}')">
        <td class="text-mono" style="font-weight: 600; color: var(--gold);">${p.code}</td>
        <td style="font-weight: 500; font-size: 12px; white-space: normal; min-width: 150px;">${p.name}</td>
        <td style="font-size: 11px; color: var(--text-2);">${categoryName}</td>
        <td style="font-size: 11px;">${p.metal}</td>
        <td class="text-mono text-right">${p.weight}g</td>
        <td class="text-mono text-right" style="color: var(--text-2);">${formatCurrency(p.buyPrice)}</td>
        <td class="text-mono text-right" style="font-weight: 600;">${formatCurrency(p.sellPrice)}</td>
        <td class="text-mono text-right">
          <span style="font-weight: 700; ${hasLowStock ? 'color: var(--danger-text);' : ''}">${totalStock}</span>
        </td>
        <td>
          <div style="display: flex; gap: 4px;" onclick="event.stopPropagation()">
            <button class="btn btn-ghost btn-sm btn-icon-only" onclick="editProduct('${p.id}')" title="Editar">
              <i data-lucide="edit" style="width: 11px; height: 11px;"></i>
            </button>
            <button class="btn btn-ghost btn-sm btn-icon-only" style="color: var(--danger);" onclick="deleteProduct('${p.id}')" title="Eliminar">
              <i data-lucide="trash-2" style="width: 11px; height: 11px;"></i>
            </button>
          </div>
        </td>
      </tr>
    `;
  });

  document.getElementById('catalog-tbody').innerHTML = tableHTML || `
    <tr>
      <td colspan="9" style="text-align: center; color: var(--text-2); padding: 40px;">No se encontraron productos en el catálogo.</td>
    </tr>
  `;

  // Detalle derecho
  if (selectedProductId) {
    const product = products.find(p => p.id === selectedProductId);
    if (product) {
      document.getElementById('no-product-selected').style.display = 'none';
      const detailPanel = document.getElementById('product-detail-panel');
      detailPanel.style.display = 'block';

      const catName = categories.find(c => c.id === product.categoryId)?.name || 'General';
      const totalStock = Object.values(product.stock).reduce((a, b) => a + b, 0);

      let branchStockHTML = '';
      branches.forEach(b => {
        const bStock = product.stock[b.id] || 0;
        branchStockHTML += `
          <div style="display: flex; justify-content: space-between; align-items: center; font-size: 11px; padding: 6px 0; border-bottom: 0.5px solid var(--border-sub);">
            <span style="color: var(--text-2); font-weight: 400;">${b.name}</span>
            <span class="text-mono" style="font-weight: 600;">${bStock} u.</span>
          </div>
        `;
      });

      detailPanel.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
          <div>
            <span class="text-mono" style="font-size: 10px; font-weight: 600; color: var(--gold);">${product.code}</span>
            <h3 style="font-family: var(--serif-display); font-size: 16px; font-weight: 400; margin-top: 2px;">${product.name}</h3>
          </div>
          <button class="btn btn-secondary btn-icon-only btn-sm" onclick="deselectProduct()" title="Cerrar ficha">
            <i data-lucide="x" style="width: 12px; height: 12px;"></i>
          </button>
        </div>

        <p style="font-size: 11px; color: var(--text-2); line-height: 1.4; margin-bottom: 16px; font-style: italic;">
          ${product.description || 'Sin descripción detallada.'}
        </p>

        <div style="background-color: var(--bg); border: 0.5px solid var(--border); border-radius: 3px; padding: 10px 12px; margin-bottom: 16px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px;">
          <div><strong style="color: var(--text-2);">Categoría:</strong> ${catName}</div>
          <div><strong style="color: var(--text-2);">Material:</strong> ${product.metal}</div>
          <div><strong style="color: var(--text-2);">Peso:</strong> ${product.weight}g</div>
          <div><strong style="color: var(--text-2);">Gemas:</strong> ${product.carats > 0 ? product.carats + ' Ct' : 'Ninguna'}</div>
        </div>

        <div style="margin-bottom: 16px;">
          <h4 style="font-size: 9px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-2); margin-bottom: 6px;">Inventario por Sucursal</h4>
          <div>${branchStockHTML}</div>
          <div style="display: flex; justify-content: space-between; font-weight: 600; font-size: 11px; padding: 8px 0 0 0; margin-top: 4px; border-top: 0.75px solid var(--border);">
            <span>STOCK TOTAL</span>
            <span class="text-mono" style="color: ${totalStock <= product.lowStockAlert ? 'var(--danger-text)' : 'inherit'};">${totalStock} unidades</span>
          </div>
        </div>
      `;
    } else {
      deselectProduct();
    }
  } else {
    document.getElementById('product-detail-panel').style.display = 'none';
    document.getElementById('no-product-selected').style.display = 'block';
  }

  lucide.createIcons();
};

const selectProduct = (id) => {
  selectedProductId = id;
  renderCatalog();
};

const deselectProduct = () => {
  selectedProductId = null;
  renderCatalog();
};

// ── 3. RENDER PUNTO DE VENTA (POS) ──
const renderPOS = () => {
  const searchQuery = document.getElementById('pos-search').value.toLowerCase();
  const categoryFilter = document.getElementById('pos-category-filter').value;

  // Filtrar productos que tengan existencia en la sucursal seleccionada
  let filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery) ||
                          p.code.toLowerCase().includes(searchQuery);
    const matchesCategory = categoryFilter === 'ALL' || p.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Renderizar productos en el Grid
  let gridHTML = '';
  filteredProducts.forEach(p => {
    const bStock = p.stock[selectedBranchId] || 0;
    const isOutOfStock = bStock <= 0;

    gridHTML += `
      <div class="pos-product-card ${isOutOfStock ? 'no-stock' : ''}" onclick="addToCart('${p.id}')">
        <div>
          <span class="pos-product-meta">${p.code}</span>
          <h4 class="pos-product-name">${p.name}</h4>
          <div class="pos-product-stock-pill">
            <span class="badge ${isOutOfStock ? 'badge-danger' : 'badge-info'}" style="font-size: 8px;">
              ${isOutOfStock ? 'Sin existencias' : 'Stock: ' + bStock + ' u.'}
            </span>
          </div>
        </div>
        <div class="pos-product-footer">
          <span class="pos-product-price">${formatCurrency(p.sellPrice)}</span>
          <button class="btn btn-primary btn-icon-only btn-sm" ${isOutOfStock ? 'disabled' : ''} style="padding: 5px 6px;">
            <i data-lucide="plus" style="width: 10px; height: 10px;"></i>
          </button>
        </div>
      </div>
    `;
  });

  document.getElementById('pos-products-list').innerHTML = gridHTML || `
    <div style="grid-column: 1/-1; text-align: center; color: var(--text-2); padding: 40px 10px;">
      No se encontraron productos disponibles en esta sucursal.
    </div>
  `;

  // Renderizar Carrito
  let cartHTML = '';
  let subtotal = 0;
  
  cart.forEach((item, idx) => {
    const itemTotal = item.quantity * item.price;
    subtotal += itemTotal;

    cartHTML += `
      <div class="pos-cart-item">
        <div class="pos-cart-item-info">
          <h5 class="pos-cart-item-name" title="${item.name}">${item.name}</h5>
          <span class="pos-cart-item-price">${formatCurrency(item.price)} c/u</span>
        </div>
        <div class="pos-cart-item-qty-control">
          <button class="pos-cart-item-qty-btn" onclick="updateCartQty(${idx}, -1)">-</button>
          <span class="pos-cart-item-qty">${item.quantity}</span>
          <button class="pos-cart-item-qty-btn" onclick="updateCartQty(${idx}, 1)">+</button>
        </div>
        <span class="pos-cart-item-total">${formatCurrency(itemTotal)}</span>
      </div>
    `;
  });

  document.getElementById('pos-cart-items-container').innerHTML = cartHTML || `
    <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--text-3); text-align: center; padding: 20px;">
      <i data-lucide="shopping-cart" style="width: 28px; height: 28px; stroke-width: 1.5; margin-bottom: 6px;"></i>
      <span style="font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 500;">El carrito está vacío</span>
    </div>
  `;

  // Totales de compra
  const discountPercent = parseFloat(document.getElementById('pos-discount').value) || 0;
  const discountAmount = subtotal * (discountPercent / 100);
  const taxedSubtotal = subtotal - discountAmount;
  const tax = taxedSubtotal * 0.16;
  const total = taxedSubtotal + tax;

  document.getElementById('pos-subtotal').innerText = formatCurrency(subtotal);
  document.getElementById('pos-discount-amount').innerText = `-${formatCurrency(discountAmount)}`;
  document.getElementById('pos-tax').innerText = formatCurrency(tax);
  document.getElementById('pos-total').innerText = formatCurrency(total);

  lucide.createIcons();
};

const addToCart = (productId) => {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const bStock = product.stock[selectedBranchId] || 0;
  if (bStock <= 0) {
    showToast('Producto sin existencias en esta sucursal', 'error');
    return;
  }

  const existingIndex = cart.findIndex(item => item.productId === productId);
  if (existingIndex > -1) {
    if (cart[existingIndex].quantity >= bStock) {
      showToast('No puedes exceder el stock físico disponible en sucursal', 'error');
      return;
    }
    cart[existingIndex].quantity++;
  } else {
    cart.push({
      productId: product.id,
      name: product.name,
      price: product.sellPrice,
      cost: product.buyPrice,
      quantity: 1
    });
  }

  renderPOS();
};

const updateCartQty = (index, change) => {
  const item = cart[index];
  const product = products.find(p => p.id === item.productId);
  const bStock = product.stock[selectedBranchId] || 0;

  if (change > 0 && item.quantity >= bStock) {
    showToast('No puedes agregar más del stock disponible', 'error');
    return;
  }

  item.quantity += change;
  if (item.quantity <= 0) {
    cart.splice(index, 1);
  }
  renderPOS();
};

// ── 4. RENDER SUCURSALES ──
const renderBranches = () => {
  let gridHTML = '';
  branches.forEach(b => {
    // Contar productos totales
    let totalItems = 0;
    products.forEach(p => {
      totalItems += (p.stock[b.id] || 0);
    });

    gridHTML += `
      <div class="category-card" style="min-height: 140px;">
        <div class="category-details">
          <h3>${b.name}</h3>
          <p style="margin-bottom: 6px;"><strong style="font-size: 10px; text-transform: uppercase;">Dirección:</strong> ${b.address}</p>
          <p style="margin-bottom: 6px;"><strong style="font-size: 10px; text-transform: uppercase;">Teléfono:</strong> ${b.phone || 'No registrado'}</p>
          <div style="font-size: 11px; margin-top: 8px;"><strong style="font-size: 10px; text-transform: uppercase; color: var(--gold);">Inventario:</strong> <span class="text-mono" style="font-weight: 600;">${totalItems} unidades</span></div>
        </div>
        <div class="category-actions" onclick="event.stopPropagation()">
          <button class="btn btn-ghost btn-sm" onclick="editBranch('${b.id}')">Editar</button>
        </div>
      </div>
    `;
  });

  document.getElementById('branches-grid').innerHTML = gridHTML;
  lucide.createIcons();
};

// ── 5. RENDER HISTORIAL DE MOVIMIENTOS ──
const renderHistory = () => {
  const searchQuery = document.getElementById('history-search').value.toLowerCase();
  const typeFilter = document.getElementById('history-type-filter').value;
  const branchFilter = document.getElementById('history-branch-filter').value;

  let filteredMovements = stockMovements.filter(m => {
    const matchesSearch = m.productName.toLowerCase().includes(searchQuery) ||
                          (m.productId && m.productId.toLowerCase().includes(searchQuery)) ||
                          m.reason.toLowerCase().includes(searchQuery) ||
                          m.user.toLowerCase().includes(searchQuery);
    const matchesType = typeFilter === 'ALL' || m.type === typeFilter;
    const matchesBranch = branchFilter === 'ALL' || m.branchId === branchFilter || m.targetBranchId === branchFilter;
    return matchesSearch && matchesType && matchesBranch;
  });

  let tableHTML = '';
  filteredMovements.forEach(m => {
    let badgeClass = 'badge-info';
    if (m.type === 'Entrada') badgeClass = 'badge-success';
    else if (m.type === 'Salida') badgeClass = 'badge-danger';
    else if (m.type === 'Traspaso') badgeClass = 'badge-warn';
    else if (m.type === 'Venta') badgeClass = 'badge-ok';

    const branchText = m.type === 'Traspaso' 
      ? `<span style="font-size: 11px; color: var(--text-2);">${m.branchName} <i data-lucide="chevron-right" style="width: 10px; height: 10px; vertical-align: middle;"></i> ${m.targetBranchName}</span>`
      : `<span style="font-size: 11px;">${m.branchName}</span>`;

    tableHTML += `
      <tr>
        <td class="text-mono" style="font-size: 11px; color: var(--text-2);">${formatDateReadable(m.date)}</td>
        <td><span class="badge ${badgeClass}">${m.type}</span></td>
        <td>
          <div style="font-weight: 500; font-size: 12px;">${m.productName}</div>
          <div style="font-size: 10px; color: var(--text-2); font-family: var(--mono);">${m.productId || ''}</div>
        </td>
        <td>${branchText}</td>
        <td class="text-right text-mono"><strong>${m.quantity}</strong></td>
        <td style="font-size: 11px; color: var(--text-2); white-space: normal; max-width: 250px;">${m.reason}</td>
        <td style="font-size: 11px; font-weight: 500;">${m.user}</td>
      </tr>
    `;
  });

  document.getElementById('history-tbody').innerHTML = tableHTML || `
    <tr>
      <td colspan="7" style="text-align: center; color: var(--text-2); padding: 40px;">No se encontraron registros en el historial.</td>
    </tr>
  `;

  lucide.createIcons();
};

// --- Rellenar Dropdowns y Selectores ---
const populateSelects = () => {
  // Selector de Sucursales de la Cabecera
  const branchSelector = document.getElementById('branch-selector');
  let options = '<option value="ALL">Todas las Sucursales</option>';
  branches.forEach(b => {
    options += `<option value="${b.id}" ${b.id === selectedBranchId ? 'selected' : ''}>${b.name}</option>`;
  });
  branchSelector.innerHTML = options;

  // Dropdown de Sucursales en Formularios de Ajustes e Historial
  const historyBranchFilter = document.getElementById('history-branch-filter');
  historyBranchFilter.innerHTML = `<option value="ALL">Todas las Sucursales</option>` + 
    branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');

  const adjBranchSelect = document.getElementById('adj-branch-select');
  adjBranchSelect.innerHTML = branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');

  const transSrcSelect = document.getElementById('trans-source-branch-select');
  transSrcSelect.innerHTML = branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');

  const transDestSelect = document.getElementById('trans-target-branch-select');
  transDestSelect.innerHTML = branches.map(b => `<option value="${b.id}">${b.name}</option>`).join('');

  // Dropdown de Categorías en el Catálogo y POS
  const catOptions = categories.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('catalog-category-filter').innerHTML = `<option value="ALL">Todas las Categorías</option>` + catOptions;
  document.getElementById('pos-category-filter').innerHTML = `<option value="ALL">Todas</option>` + catOptions;

  // Categorías en formulario de Producto
  document.getElementById('form-product-category').innerHTML = `<option value="" disabled selected>Seleccione categoría...</option>` + catOptions;

  // Productos en formulario de Ajustes
  const productOptions = products.map(p => `<option value="${p.id}">${p.code} - ${p.name}</option>`).join('');
  document.getElementById('adj-product-select').innerHTML = `<option value="" disabled selected>Seleccione producto...</option>` + productOptions;
  document.getElementById('trans-product-select').innerHTML = `<option value="" disabled selected>Seleccione producto...</option>` + productOptions;
};

// --- MANEJADORES DE GUARDADO / FORMULARIOS ---

// 1. Guardar Producto (Agregar / Editar)
document.getElementById('product-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  const id = editingProduct ? editingProduct.id : 'P' + Date.now();
  
  const productData = {
    id: id,
    code: formData.get('code'),
    name: formData.get('name'),
    description: formData.get('description') || '',
    categoryId: formData.get('categoryId'),
    metal: formData.get('metal'),
    weight: parseFloat(formData.get('weight')) || 0,
    carats: parseFloat(formData.get('carats')) || 0,
    buyPrice: parseFloat(formData.get('buyPrice')) || 0,
    sellPrice: parseFloat(formData.get('sellPrice')) || 0,
    lowStockAlert: parseInt(formData.get('lowStockAlert')) || 2,
    stock: editingProduct ? editingProduct.stock : branches.reduce((acc, curr) => {
      acc[curr.id] = 0; // Inicializar stock en 0 para todas las sucursales
      return acc;
    }, {})
  };

  if (editingProduct) {
    products = products.map(p => p.id === editingProduct.id ? productData : p);
    showToast('Producto actualizado correctamente');
  } else {
    products.push(productData);
    showToast('Producto agregado al catálogo');

    // Registrar historial de stock inicial en la sucursal seleccionada
    stockMovements.unshift({
      id: 'M-' + Date.now(),
      date: new Date().toISOString(),
      type: 'Entrada',
      productId: productData.code,
      productName: productData.name,
      quantity: 0,
      branchId: selectedBranchId,
      branchName: branches.find(b => b.id === selectedBranchId)?.name || 'Matriz Principal',
      reason: 'Registro inicial de producto (Existencia en 0)',
      user: 'Administrador'
    });
  }

  saveState();
  closeModal('product-modal');
  e.target.reset();
  editingProduct = null;
  populateSelects();
  renderCatalog();
  renderDashboard();
});

const editProduct = (id) => {
  editingProduct = products.find(p => p.id === id);
  if (!editingProduct) return;

  document.getElementById('product-modal-title').innerText = 'Editar Producto';
  
  document.getElementById('form-product-code').value = editingProduct.code;
  document.getElementById('form-product-name').value = editingProduct.name;
  document.getElementById('form-product-description').value = editingProduct.description;
  document.getElementById('form-product-category').value = editingProduct.categoryId;
  document.getElementById('form-product-metal').value = editingProduct.metal;
  document.getElementById('form-product-weight').value = editingProduct.weight;
  document.getElementById('form-product-carats').value = editingProduct.carats;
  document.getElementById('form-product-buy').value = editingProduct.buyPrice;
  document.getElementById('form-product-sell').value = editingProduct.sellPrice;
  document.getElementById('form-product-alert').value = editingProduct.lowStockAlert;

  openModal('product-modal');
};

const deleteProduct = (id) => {
  if (confirm('¿Está seguro de eliminar este producto del catálogo permanentemente?')) {
    products = products.filter(p => p.id !== id);
    if (selectedProductId === id) selectedProductId = null;
    saveState();
    showToast('Producto eliminado del catálogo', 'error');
    populateSelects();
    renderCatalog();
    renderDashboard();
  }
};

// Generador de SKU
document.getElementById('btn-generate-sku').addEventListener('click', () => {
  const categoryId = document.getElementById('form-product-category').value;
  const metal = document.getElementById('form-product-metal').value;

  if (!categoryId) {
    alert('Por favor selecciona una categoría primero.');
    return;
  }

  const category = categories.find(c => c.id === categoryId);
  const catCode = category ? category.code.toUpperCase() : 'PR';

  let metalCode = 'GEN';
  if (metal.includes('Oro 18K')) metalCode = 'OR18';
  else if (metal.includes('Oro 14K')) metalCode = 'OR14';
  else if (metal.includes('Plata')) metalCode = 'PL92';
  else if (metal.includes('Platino')) metalCode = 'PT95';
  else if (metal.includes('Acero')) metalCode = 'ACXX';

  // Contar productos similares
  const count = products.filter(p => p.categoryId === categoryId).length + 1;
  const seq = String(count).padStart(3, '0');

  document.getElementById('form-product-code').value = `${catCode}-${metalCode}-${seq}`;
});


// 2. Guardar Sucursal
document.getElementById('branch-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  
  const newBranch = {
    id: 'B' + (branches.length + 1),
    name: formData.get('name'),
    address: formData.get('address'),
    phone: formData.get('phone') || ''
  };

  branches.push(newBranch);

  // Inicializar stock de todos los productos en 0 para la nueva sucursal
  products.forEach(p => {
    p.stock[newBranch.id] = 0;
  });

  saveState();
  closeModal('branch-modal');
  e.target.reset();
  showToast('Sucursal agregada correctamente');
  populateSelects();
  renderBranches();
  renderDashboard();
});


// 3. Ajuste de Stock (Entrada / Salida)
document.getElementById('adjustment-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const prodId = formData.get('productId');
  const type = formData.get('type');
  const branchId = formData.get('branchId');
  const quantity = parseInt(formData.get('quantity')) || 0;
  const reason = formData.get('reason');

  const product = products.find(p => p.id === prodId);
  const branch = branches.find(b => b.id === branchId);

  if (!product || !branch) return;

  if (type === 'Salida' && (product.stock[branchId] || 0) < quantity) {
    showToast('No es posible registrar una salida mayor al stock disponible de esta sucursal.', 'error');
    return;
  }

  // Modificar stock
  if (type === 'Entrada') {
    product.stock[branchId] = (product.stock[branchId] || 0) + quantity;
  } else {
    product.stock[branchId] = (product.stock[branchId] || 0) - quantity;
  }

  // Registrar movimiento
  stockMovements.unshift({
    id: 'M-' + Date.now(),
    date: new Date().toISOString(),
    type: type,
    productId: product.code,
    productName: product.name,
    quantity: quantity,
    branchId: branchId,
    branchName: branch.name,
    reason: reason,
    user: 'Administrador'
  });

  saveState();
  closeModal('stock-modal');
  e.target.reset();
  showToast('Inventario ajustado correctamente');
  renderActiveTab();
  renderDashboard();
});


// 4. Traspaso de Stock
document.getElementById('transfer-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const prodId = formData.get('productId');
  const sourceBranchId = formData.get('sourceBranchId');
  const targetBranchId = formData.get('targetBranchId');
  const quantity = parseInt(formData.get('quantity')) || 0;
  const reason = formData.get('reason') || 'Traspaso estándar';

  if (sourceBranchId === targetBranchId) {
    showToast('La sucursal origen y destino deben ser distintas.', 'error');
    return;
  }

  const product = products.find(p => p.id === prodId);
  const sourceBranch = branches.find(b => b.id === sourceBranchId);
  const targetBranch = branches.find(b => b.id === targetBranchId);

  if (!product || !sourceBranch || !targetBranch) return;

  if ((product.stock[sourceBranchId] || 0) < quantity) {
    showToast('La sucursal origen no cuenta con existencias suficientes.', 'error');
    return;
  }

  // Transferir
  product.stock[sourceBranchId] = (product.stock[sourceBranchId] || 0) - quantity;
  product.stock[targetBranchId] = (product.stock[targetBranchId] || 0) + quantity;

  // Registrar movimiento
  stockMovements.unshift({
    id: 'M-' + Date.now(),
    date: new Date().toISOString(),
    type: 'Traspaso',
    productId: product.code,
    productName: product.name,
    quantity: quantity,
    branchId: sourceBranchId,
    branchName: sourceBranch.name,
    targetBranchId: targetBranchId,
    targetBranchName: targetBranch.name,
    reason: reason,
    user: 'Administrador'
  });

  saveState();
  closeModal('stock-modal');
  e.target.reset();
  showToast('Traspaso registrado con éxito');
  renderActiveTab();
  renderDashboard();
});


// 5. Completar Venta (POS Checkout)
document.getElementById('pos-checkout-btn').addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('El carrito está vacío', 'error');
    return;
  }

  const customerName = document.getElementById('pos-customer').value || 'Público General';
  const paymentMethod = document.getElementById('pos-payment').value;
  const discountPercent = parseFloat(document.getElementById('pos-discount').value) || 0;

  // Restar stock físico y preparar artículos de venta
  const saleItems = [];
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const product = products.find(p => p.id === item.productId);
    if (!product) continue;
    
    const bStock = product.stock[selectedBranchId] || 0;
    if (bStock < item.quantity) {
      showToast(`El producto ${product.name} excede las existencias físicas actuales.`, 'error');
      return;
    }

    product.stock[selectedBranchId] = bStock - item.quantity;
    subtotal += (item.quantity * item.price);

    saleItems.push({
      productId: product.code,
      name: product.name,
      quantity: item.quantity,
      price: item.price,
      cost: product.buyPrice
    });

    // Registrar salida en logs
    stockMovements.unshift({
      id: 'M-' + Date.now() + '-' + i,
      date: new Date().toISOString(),
      type: 'Venta',
      productId: product.code,
      productName: product.name,
      quantity: item.quantity,
      branchId: selectedBranchId,
      branchName: branches.find(b => b.id === selectedBranchId)?.name || 'Sucursal',
      reason: `Facturación POS Folio TKT-${Date.now()}`,
      user: 'Cajero'
    });
  }

  // Calcular totales
  const discountAmount = subtotal * (discountPercent / 100);
  const taxedSubtotal = subtotal - discountAmount;
  const tax = taxedSubtotal * 0.16;
  const total = taxedSubtotal + tax;

  const newSale = {
    id: 'V-' + Date.now(),
    code: 'TKT-' + Date.now().toString().slice(-8),
    date: new Date().toISOString(),
    branchId: selectedBranchId,
    customerName: customerName,
    items: saleItems,
    subtotal: subtotal,
    discount: discountAmount,
    tax: tax,
    total: total,
    paymentMethod: paymentMethod,
    notes: discountPercent > 0 ? `Descuento del ${discountPercent}% aplicado.` : ''
  };

  sales.unshift(newSale);
  saveState();

  // Mostrar ticket
  showReceipt(newSale);

  // Limpiar carrito
  cart = [];
  document.getElementById('pos-customer').value = 'Público General';
  document.getElementById('pos-discount').value = '0';
  document.getElementById('pos-payment').value = 'Efectivo';
  
  showToast('Venta registrada con éxito');
  renderActiveTab();
  renderDashboard();
});

// Mostrar ticket del recibo
const showReceipt = (sale) => {
  const branch = branches.find(b => b.id === sale.branchId);
  document.getElementById('receipt-branch-name').innerText = branch ? branch.name.toUpperCase() : 'AURUM SUCURSAL';
  document.getElementById('receipt-branch-address').innerText = branch ? branch.address : '';
  
  document.getElementById('receipt-id').innerText = sale.code;
  document.getElementById('receipt-date').innerText = formatDateReadable(sale.date);
  document.getElementById('receipt-customer').innerText = sale.customerName;
  document.getElementById('receipt-payment').innerText = sale.paymentMethod;

  let itemsHTML = '';
  sale.items.forEach(i => {
    itemsHTML += `
      <tr>
        <td style="padding: 6px 0; vertical-align: top;">
          ${i.name}<br>
          <span style="color: #8e8e93; font-size: 9px;">${formatCurrency(i.price)} c/u</span>
        </td>
        <td style="padding: 6px 0; text-align: center; vertical-align: top;">${i.quantity}</td>
        <td style="padding: 6px 0; text-align: right; vertical-align: top;">${formatCurrency(i.quantity * i.price)}</td>
      </tr>
    `;
  });
  document.getElementById('receipt-items-tbody').innerHTML = itemsHTML;

  document.getElementById('receipt-subtotal').innerText = formatCurrency(sale.subtotal);
  document.getElementById('receipt-discount').innerText = `-${formatCurrency(sale.discount)}`;
  document.getElementById('receipt-tax').innerText = formatCurrency(sale.tax);
  document.getElementById('receipt-total').innerText = formatCurrency(sale.total);

  openModal('receipt-modal');
};

// Imprimir recibo
document.getElementById('btn-print-receipt').addEventListener('click', () => {
  window.print();
});


// Vaciar carrito
document.getElementById('pos-clear-cart-btn').addEventListener('click', () => {
  if (confirm('¿Vaciar los artículos del carrito actual?')) {
    cart = [];
    renderPOS();
    showToast('Carrito vaciado', 'error');
  }
});


// --- EVENT LISTENERS GENERALES ---

// Buscadores y filtros reactivos
document.getElementById('catalog-search').addEventListener('input', renderCatalog);
document.getElementById('catalog-category-filter').addEventListener('change', renderCatalog);
document.getElementById('pos-search').addEventListener('input', renderPOS);
document.getElementById('pos-category-filter').addEventListener('change', renderPOS);
document.getElementById('pos-discount').addEventListener('input', renderPOS);

document.getElementById('history-search').addEventListener('input', renderHistory);
document.getElementById('history-type-filter').addEventListener('change', renderHistory);
document.getElementById('history-branch-filter').addEventListener('change', renderHistory);

// Selector de Sucursal Activa
document.getElementById('branch-selector').addEventListener('change', (e) => {
  selectedBranchId = e.target.value;
  localStorage.setItem('aurum_active_branch', selectedBranchId);
  
  // Actualizar pill
  const activeBranch = branches.find(b => b.id === selectedBranchId);
  document.getElementById('active-branch-sidebar-pill').innerText = activeBranch ? activeBranch.name : 'Todas las sucursales';
  
  showToast(`Sucursal activa cambiada`);
  renderActiveTab();
  if (activeTab !== 'dashboard') {
    renderDashboard(); // Asegurar de recalcular KPIs
  }
});

// Selector de periodo en Dashboard
document.getElementById('period-selector').addEventListener('change', (e) => {
  timePeriod = e.target.value;
  renderDashboard();
});

// Botones de abrir modales
document.getElementById('btn-add-product').addEventListener('click', () => {
  editingProduct = null;
  document.getElementById('product-form').reset();
  document.getElementById('product-modal-title').innerText = 'Agregar Nuevo Producto';
  openModal('product-modal');
});

document.getElementById('btn-add-branch').addEventListener('click', () => {
  document.getElementById('branch-form').reset();
  openModal('branch-modal');
});

document.getElementById('btn-adjust-stock').addEventListener('click', () => {
  document.getElementById('adjustment-form').reset();
  document.getElementById('transfer-form').reset();
  
  // Inicialmente mostrar formulario ajuste
  document.getElementById('adjustment-form').style.display = 'block';
  document.getElementById('transfer-form').style.display = 'none';
  document.getElementById('btn-type-adjustment').className = 'btn btn-sm btn-primary';
  document.getElementById('btn-type-transfer').className = 'btn btn-sm btn-secondary';
  
  openModal('stock-modal');
});

// Intercambio de formularios en modal de stock
document.getElementById('btn-type-adjustment').addEventListener('click', () => {
  document.getElementById('adjustment-form').style.display = 'block';
  document.getElementById('transfer-form').style.display = 'none';
  document.getElementById('btn-type-adjustment').className = 'btn btn-sm btn-primary';
  document.getElementById('btn-type-transfer').className = 'btn btn-sm btn-secondary';
});

document.getElementById('btn-type-transfer').addEventListener('click', () => {
  document.getElementById('adjustment-form').style.display = 'none';
  document.getElementById('transfer-form').style.display = 'block';
  document.getElementById('btn-type-adjustment').className = 'btn btn-sm btn-secondary';
  document.getElementById('btn-type-transfer').className = 'btn btn-sm btn-primary';
});

// Cambiar de Tab con click en Sidebar
document.querySelectorAll('.sidebar-link').forEach(link => {
  link.addEventListener('click', (e) => {
    const tabName = e.currentTarget.getAttribute('data-tab');
    switchTab(tabName);
  });
});

// Botón de Modo Oscuro
document.getElementById('dark-mode-toggle').addEventListener('click', () => {
  darkMode = !darkMode;
  applyTheme();
  showToast(`Modo ${darkMode ? 'oscuro' : 'claro'} activado`);
});


// --- INICIALIZACIÓN ---
window.onload = () => {
  applyTheme();
  populateSelects();
  
  // Sincronizar pill sucursal inicial
  const activeBranch = branches.find(b => b.id === selectedBranchId);
  document.getElementById('active-branch-sidebar-pill').innerText = activeBranch ? activeBranch.name : 'Todas';
  
  renderActiveTab();
  lucide.createIcons();
};
