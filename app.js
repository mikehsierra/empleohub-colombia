// Datos de APIs colombianas conectadas
const CONNECTED_APIS = [
  { name: 'Computrabajo CO', status: 'Activa', count: 6, latency: '142 ms' },
  { name: 'El Empleo', status: 'Activa', count: 4, latency: '188 ms' },
  { name: 'Magneto / Torre', status: 'Activa', count: 5, latency: '210 ms' },
  { name: 'SPE / BuscoTrabajo', status: 'Activa', count: 3, latency: '165 ms' }
];

// Base de vacantes enfocada en Call Center / Servicio al Cliente y Programador Software Junior
const JOBS_DATA = [
  // --- VERIFICADAS: CALL CENTER / SERVICIO AL CLIENTE ---
  {
    id: 1,
    title: 'Asesor de Servicio al Cliente Bilingüe',
    company: 'Teleperformance Colombia',
    verified: true,
    nit: 'NIT 900.273.591-1 • Gran Empresa Verificada',
    category: 'call-center',
    city: 'Remoto Colombia',
    modality: 'Remoto',
    salary: 2650000,
    source: 'Computrabajo CO',
    hoursAgo: 2,
    description: 'Atención de solicitudes y soporte técnico nivel 1 para cuenta internacional. Capacitación 100% paga y contrato a término indefinido.',
    requirements: ['Inglés B2+ conversacional', 'Bachiller culminado', 'Disponibilidad de horario rotativo', 'Conexión a internet mínima 50 Mbps'],
    url: 'https://www.computrabajo.com.co/'
  },
  {
    id: 2,
    title: 'Asesor de Servicio al Cliente Chat y Voz',
    company: 'Concentrix',
    verified: true,
    nit: 'NIT 900.625.812-4 • Multinacional Verificada',
    category: 'call-center',
    city: 'Bogotá',
    modality: 'Híbrido',
    salary: 1850000,
    source: 'El Empleo',
    hoursAgo: 4,
    description: 'Gestión de consultas de clientes del sector bancario por canales digitales y línea telefónica. Bonificaciones por cumplimiento de KPIs.',
    requirements: ['Técnico o estudiante activo', '6 meses de experiencia en call center', 'Excelente ortografía y redacción'],
    url: 'https://www.elempleo.com/'
  },
  {
    id: 3,
    title: 'Agente Call Center Retención',
    company: 'Foundever',
    verified: true,
    nit: 'NIT 830.089.321-7 • Empresa Verificada',
    category: 'call-center',
    city: 'Mosquera / Sabana',
    modality: 'Presencial',
    salary: 1750000,
    source: 'Computrabajo CO',
    hoursAgo: 5,
    description: 'Retención y fidelización de usuarios de telecomunicaciones. Incluye auxilio de transporte, ruta empresarial y comisiones sin techo.',
    requirements: ['Bachiller', 'Habilidad comercial y empatía', 'Sin experiencia o 3 meses en servicio al cliente'],
    url: 'https://www.computrabajo.com.co/'
  },
  {
    id: 4,
    title: 'Asesor de Soporte al Cliente',
    company: 'Atento Colombia',
    verified: true,
    nit: 'NIT 830.066.440-1 • Empresa Verificada',
    category: 'call-center',
    city: 'Medellín',
    modality: 'Híbrido',
    salary: 1680000,
    source: 'SPE / BuscoTrabajo',
    hoursAgo: 7,
    description: 'Soporte a usuarios de plataforma de delivery y pagos electrónicos. Contrato directo con todas las prestaciones de ley.',
    requirements: ['Experiencia mínima de 6 meses en servicio al cliente', 'Manejo de herramientas ofimáticas'],
    url: 'https://www.serviciodeempleo.gov.co/'
  },
  {
    id: 5,
    title: 'Customer Support Specialist (Español)',
    company: 'TaskUs',
    verified: true,
    nit: 'NIT 901.345.112-8 • Empresa Verificada',
    category: 'call-center',
    city: 'Cali',
    modality: 'Remoto',
    salary: 2100000,
    source: 'Magneto / Torre',
    hoursAgo: 9,
    description: 'Atención de tickets y soporte al usuario para app de movilidad. Excelente ambiente laboral y beneficios de bienestar.',
    requirements: ['Buena comunicación escrita', 'Conocimiento básico de apps móviles', 'Disponibilidad fines de semana'],
    url: 'https://www.magneto365.com/'
  },
  {
    id: 6,
    title: 'Asesor Servicio al Cliente Sector Salud',
    company: 'Emtelco',
    verified: true,
    nit: 'NIT 900.063.927-4 • Empresa Verificada',
    category: 'call-center',
    city: 'Barranquilla',
    modality: 'Presencial',
    salary: 1580000,
    source: 'El Empleo',
    hoursAgo: 12,
    description: 'Agendamiento de citas, orientación al usuario y radicación de solicitudes médicas.',
    requirements: ['Técnico en áreas administrativas o salud', 'Actitud de servicio'],
    url: 'https://www.elempleo.com/'
  },

  // --- VERIFICADAS: PROGRAMADOR SOFTWARE JUNIOR ---
  {
    id: 7,
    title: 'Programador Junior Backend (Node.js)',
    company: 'Mercado Libre Colombia',
    verified: true,
    nit: 'NIT 830.067.394-6 • Empresa Verificada',
    category: 'dev-jr',
    city: 'Remoto Colombia',
    modality: 'Remoto',
    salary: 4500000,
    source: 'Magneto / Torre',
    hoursAgo: 1,
    description: 'Desarrollo y mantenimiento de microservicios para pagos y logística. Acompañamiento de mentores senior.',
    requirements: ['JavaScript / TypeScript y Node.js', 'SQL y Git', 'Conocimientos básicos en APIs REST'],
    url: 'https://www.magneto365.com/'
  },
  {
    id: 8,
    title: 'Desarrollador Frontend Junior (React)',
    company: 'Globant',
    verified: true,
    nit: 'NIT 900.391.214-2 • Multinacional Verificada',
    category: 'dev-jr',
    city: 'Bogotá',
    modality: 'Híbrido',
    salary: 3800000,
    source: 'Magneto / Torre',
    hoursAgo: 3,
    description: 'Construcción de interfaces web responsivas con React, Tailwind CSS y consumo de APIs REST para clientes globales.',
    requirements: ['HTML, CSS, JavaScript ES6+', 'React básico o proyectos personales', 'Inglés intermedio deseable'],
    url: 'https://www.magneto365.com/'
  },
  {
    id: 9,
    title: 'Ingeniero de Software Junior (Java)',
    company: 'Bancolombia',
    verified: true,
    nit: 'NIT 890.903.938-8 • Banco Verificado',
    category: 'dev-jr',
    city: 'Medellín',
    modality: 'Híbrido',
    salary: 4200000,
    source: 'El Empleo',
    hoursAgo: 6,
    description: 'Participación en proyectos de transformación digital bancaria utilizando Java Spring Boot y arquitectura en la nube AWS.',
    requirements: ['Java y Spring Boot básico', 'Bases de datos relacionales', 'Trabajo en equipo bajo Scrum'],
    url: 'https://www.elempleo.com/'
  },
  {
    id: 10,
    title: 'Desarrollador Web Junior Full Stack',
    company: 'Rappi',
    verified: true,
    nit: 'NIT 900.843.898-9 • Empresa Verificada',
    category: 'dev-jr',
    city: 'Remoto Colombia',
    modality: 'Remoto',
    salary: 4100000,
    source: 'Magneto / Torre',
    hoursAgo: 8,
    description: 'Apoyo en el desarrollo de nuevas funcionalidades internas para operaciones y atención al usuario.',
    requirements: ['Python o Node.js', 'React o Vue', 'Control de versiones con Git'],
    url: 'https://www.magneto365.com/'
  },
  {
    id: 11,
    title: 'Software Developer Junior (Python)',
    company: 'Pragma',
    verified: true,
    nit: 'NIT 811.008.765-3 • Empresa Verificada',
    category: 'dev-jr',
    city: 'Mosquera / Sabana',
    modality: 'Remoto',
    salary: 3500000,
    source: 'Computrabajo CO',
    hoursAgo: 10,
    description: 'Desarrollo de automatizaciones, scripts de datos y APIs con Python y FastAPI. Plan de carrera y certificaciones.',
    requirements: ['Python 3', 'Lógica de programación sólida', 'Nociones de Docker y Git'],
    url: 'https://www.computrabajo.com.co/'
  },
  {
    id: 12,
    title: 'Desarrollador Junior .NET / C#',
    company: 'SisteCrédito',
    verified: true,
    nit: 'NIT 811.015.322-7 • Empresa Verificada',
    category: 'dev-jr',
    city: 'Medellín',
    modality: 'Híbrido',
    salary: 3600000,
    source: 'El Empleo',
    hoursAgo: 14,
    description: 'Mantenimiento evolutivo de aplicaciones financieras en .NET Core y SQL Server.',
    requirements: ['C# y .NET básico', 'SQL Server', 'Deseable 6 meses de experiencia o práctica'],
    url: 'https://www.elempleo.com/'
  },

  // --- ANUNCIOS NO VERIFICADOS (Bloqueados por defecto) ---
  {
    id: 101,
    title: 'Asesor Call Center desde casa gana $4.000.000 ya',
    company: 'Empresa Confidencial / Anónima',
    verified: false,
    nit: 'Sin NIT registrado • Posible riesgo',
    category: 'call-center',
    city: 'Remoto Colombia',
    modality: 'Remoto',
    salary: 4000000,
    source: 'Computrabajo CO',
    hoursAgo: 2,
    description: 'Anuncio sin datos fiscales ni página web comprobada. Se recomienda no compartir datos bancarios.',
    requirements: ['Sin requisitos claros'],
    url: '#'
  },
  {
    id: 102,
    title: 'Programador Junior Urgente (Pago en efectivo)',
    company: 'Inversiones Digitales XYZ',
    verified: false,
    nit: 'No verificada en Cámara de Comercio',
    category: 'dev-jr',
    city: 'Bogotá',
    modality: 'Presencial',
    salary: 3000000,
    source: 'SPE / BuscoTrabajo',
    hoursAgo: 5,
    description: 'Oferta de anunciante no comprobado y sin correo corporativo.',
    requirements: ['Contactar por número personal'],
    url: '#'
  },
  {
    id: 103,
    title: 'Agente de Atención al Cliente sin experiencia',
    company: 'Comercializadora Global (Sin datos)',
    verified: false,
    nit: 'Sin trayectoria comprobable',
    category: 'call-center',
    city: 'Cali',
    modality: 'Remoto',
    salary: 2800000,
    source: 'Computrabajo CO',
    hoursAgo: 11,
    description: 'Anuncio bloqueado automáticamente por el filtro anti-fraude.',
    requirements: ['No especificados'],
    url: '#'
  }
];

// Estado global de la aplicación
const state = {
  profile: 'all',
  onlyVerified: true,
  onlyFavorites: false,
  search: '',
  city: 'all',
  modality: 'all',
  sort: 'recent',
  favorites: JSON.parse(localStorage.getItem('empleohub_favorites') || '[]')
};

// Formateador de moneda colombiana (COP)
const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0
});

// Referencias al DOM
const els = {
  jobsGrid: document.getElementById('jobs-grid'),
  emptyState: document.getElementById('empty-state'),
  kpiTotal: document.getElementById('kpi-total'),
  kpiBlocked: document.getElementById('kpi-blocked'),
  kpiAvgSalary: document.getElementById('kpi-avg-salary'),
  kpiFavorites: document.getElementById('kpi-favorites'),
  blockedBannerCount: document.getElementById('blocked-banner-count'),
  lastSyncTime: document.getElementById('last-sync-time'),
  syncBtn: document.getElementById('btn-sync'),
  syncIcon: document.getElementById('sync-icon'),
  syncBar: document.getElementById('sync-progress-bar'),
  apisPanel: document.getElementById('apis-panel'),
  apiCardsGrid: document.getElementById('api-cards-grid'),
  toggleVerified: document.getElementById('toggle-verified-only'),
  btnOnlyFavorites: document.getElementById('btn-only-favorites'),
  filterSearch: document.getElementById('filter-search'),
  filterCity: document.getElementById('filter-city'),
  filterModality: document.getElementById('filter-modality'),
  filterSort: document.getElementById('filter-sort'),
  modal: document.getElementById('job-modal'),
  modalBody: document.getElementById('modal-body'),
  modalApply: document.getElementById('btn-modal-apply'),
  themeIcon: document.getElementById('theme-icon')
};

// Inicialización
function init() {
  initTheme();
  updateSyncTimestamp();
  renderApiCards();
  attachEvents();
  render();
  lucide.createIcons();
}

// Modo Claro / Oscuro
function initTheme() {
  const saved = localStorage.getItem('empleohub_theme');
  if (saved === 'dark') {
    document.documentElement.classList.add('dark');
    els.themeIcon.setAttribute('data-lucide', 'sun');
  }
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('empleohub_theme', isDark ? 'dark' : 'light');
  els.themeIcon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
  lucide.createIcons();
}

// Timestamp de última sincronización
function updateSyncTimestamp() {
  const now = new Date();
  els.lastSyncTime.textContent = now.toLocaleTimeString('es-CO', {
    hour: '2-digit',
    minute: '2-digit'
  }) + ' (Hoy)';
}

// Renderizar tarjetas de APIs
function renderApiCards() {
  els.apiCardsGrid.innerHTML = CONNECTED_APIS.map(api => `
    <div class="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
      <div class="flex items-center justify-between">
        <span class="text-sm font-semibold">${api.name}</span>
        <span class="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">${api.status}</span>
      </div>
      <div class="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>${api.count} vacantes</span>
        <span>${api.latency}</span>
      </div>
    </div>
  `).join('');
}

// Filtrado y ordenamiento
function getFilteredJobs() {
  let list = [...JOBS_DATA];

  if (state.onlyVerified) {
    list = list.filter(job => job.verified);
  }
  if (state.profile !== 'all') {
    list = list.filter(job => job.category === state.profile);
  }
  if (state.onlyFavorites) {
    list = list.filter(job => state.favorites.includes(job.id));
  }
  if (state.city !== 'all') {
    list = list.filter(job => job.city === state.city);
  }
  if (state.modality !== 'all') {
    list = list.filter(job => job.modality === state.modality);
  }
  if (state.search.trim()) {
    const q = state.search.toLowerCase();
    list = list.filter(job =>
      job.title.toLowerCase().includes(q) ||
      job.company.toLowerCase().includes(q) ||
      job.description.toLowerCase().includes(q) ||
      job.requirements.some(r => r.toLowerCase().includes(q))
    );
  }

  if (state.sort === 'salary-desc') {
    list.sort((a, b) => b.salary - a.salary);
  } else if (state.sort === 'salary-asc') {
    list.sort((a, b) => a.salary - b.salary);
  } else {
    list.sort((a, b) => a.hoursAgo - b.hoursAgo);
  }

  return list;
}

// Renderizado principal
function render() {
  const blockedTotal = JOBS_DATA.filter(j => !j.verified).length;
  const visibleBlocked = state.onlyVerified ? blockedTotal : 0;
  const jobs = getFilteredJobs();

  // KPIs
  els.kpiTotal.textContent = jobs.length;
  els.kpiBlocked.textContent = visibleBlocked;
  els.blockedBannerCount.textContent = blockedTotal;
  els.kpiFavorites.textContent = state.favorites.length;

  const avgSalary = jobs.length
    ? Math.round(jobs.reduce((acc, j) => acc + j.salary, 0) / jobs.length)
    : 0;
  els.kpiAvgSalary.textContent = copFormatter.format(avgSalary);

  // Estado vacío
  if (jobs.length === 0) {
    els.jobsGrid.innerHTML = '';
    els.emptyState.classList.remove('hidden');
    return;
  }
  els.emptyState.classList.add('hidden');

  // Tarjetas de vacantes
  els.jobsGrid.innerHTML = jobs.map(job => {
    const isFav = state.favorites.includes(job.id);
    const catBadge = job.category === 'dev-jr'
      ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">Software Jr</span>`
      : `<span class="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300">Call Center</span>`;

    const verifiedBadge = job.verified
      ? `<span title="${job.nit}" class="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
           <i data-lucide="badge-check" class="w-3.5 h-3.5"></i> Empresa Verificada
         </span>`
      : `<span title="${job.nit}" class="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
           <i data-lucide="alert-triangle" class="w-3.5 h-3.5"></i> No verificada
         </span>`;

    return `
      <article class="job-card bg-white dark:bg-slate-900 rounded-2xl border ${job.verified ? 'border-slate-200 dark:border-slate-800' : 'border-amber-300 dark:border-amber-700'} p-5 flex flex-col justify-between gap-4 shadow-sm">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              ${catBadge}
              <span class="text-[11px] text-slate-500 dark:text-slate-400">Hace ${job.hoursAgo}h</span>
            </div>
            <button data-fav="${job.id}" class="btn-fav p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer ${isFav ? 'text-rose-500' : 'text-slate-400'}" title="Guardar en favoritos">
              <i data-lucide="heart" class="w-4 h-4 ${isFav ? 'fill-rose-500' : ''}"></i>
            </button>
          </div>

          <h3 class="mt-3 text-base font-bold leading-snug">${job.title}</h3>
          <p class="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">${job.company}</p>
          <div class="mt-1">${verifiedBadge}</div>

          <div class="mt-3 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span class="inline-flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i>${job.city}</span>
            <span class="inline-flex items-center gap-1"><i data-lucide="laptop" class="w-3.5 h-3.5"></i>${job.modality}</span>
            <span class="inline-flex items-center gap-1"><i data-lucide="globe" class="w-3.5 h-3.5"></i>${job.source}</span>
          </div>
        </div>

        <div class="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
          <div>
            <p class="text-[11px] text-slate-400">Salario mensual</p>
            <p class="text-base font-bold text-blue-600 dark:text-blue-400">${copFormatter.format(job.salary)}</p>
          </div>
          <button data-open="${job.id}" class="btn-open px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-semibold transition cursor-pointer">
            Ver detalles
          </button>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

// Abrir modal de vacante
function openModal(id) {
  const job = JOBS_DATA.find(j => j.id === id);
  if (!job) return;

  els.modalBody.innerHTML = `
    <div class="flex items-start justify-between gap-4">
      <div>
        <span class="text-xs font-semibold text-blue-600 dark:text-blue-400">${job.source}</span>
        <h2 class="text-xl font-bold mt-1">${job.title}</h2>
        <p class="text-sm font-medium text-slate-600 dark:text-slate-300 mt-0.5">${job.company}</p>
      </div>
      <span class="text-lg font-bold text-blue-600 dark:text-blue-400 shrink-0">${copFormatter.format(job.salary)}</span>
    </div>

    <div class="p-3 rounded-xl ${job.verified ? 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60' : 'bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60'} text-xs flex items-center gap-2">
      <i data-lucide="${job.verified ? 'shield-check' : 'alert-triangle'}" class="w-4 h-4 ${job.verified ? 'text-emerald-600' : 'text-amber-600'}"></i>
      <span><strong>Estado de verificación:</strong> ${job.nit}</span>
    </div>

    <div class="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-300">
      <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">${job.city}</span>
      <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">${job.modality}</span>
      <span class="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">Publicado hace ${job.hoursAgo}h</span>
    </div>

    <div>
      <h4 class="text-sm font-bold mb-1">Descripción del cargo</h4>
      <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${job.description}</p>
    </div>

    <div>
      <h4 class="text-sm font-bold mb-2">Requisitos principales</h4>
      <ul class="list-disc list-inside space-y-1 text-sm text-slate-600 dark:text-slate-300">
        ${job.requirements.map(r => `<li>${r}</li>`).join('')}
      </ul>
    </div>
  `;

  els.modalApply.href = job.url;
  els.modal.classList.remove('hidden');
  els.modal.classList.add('flex');
  lucide.createIcons();
}

// Simular sincronización diaria
function simulateSync() {
  els.syncIcon.classList.add('spin-animation');
  els.syncBtn.disabled = true;
  els.syncBar.style.opacity = '1';
  els.syncBar.style.width = '40%';

  setTimeout(() => {
    els.syncBar.style.width = '85%';
  }, 300);

  setTimeout(() => {
    els.syncBar.style.width = '100%';
    updateSyncTimestamp();
    els.syncIcon.classList.remove('spin-animation');
    els.syncBtn.disabled = false;
    setTimeout(() => {
      els.syncBar.style.opacity = '0';
      els.syncBar.style.width = '0';
    }, 300);
  }, 900);
}

// Eventos
function attachEvents() {
  document.getElementById('btn-theme').addEventListener('click', toggleTheme);
  els.syncBtn.addEventListener('click', simulateSync);

  document.getElementById('btn-toggle-apis').addEventListener('click', () => {
    els.apisPanel.classList.toggle('hidden');
  });
  document.getElementById('btn-close-apis').addEventListener('click', () => {
    els.apisPanel.classList.add('hidden');
  });

  // Probador de API real con fallback
  document.getElementById('btn-test-api').addEventListener('click', async () => {
    const url = document.getElementById('custom-api-url').value.trim();
    const apiKey = document.getElementById('custom-api-key').value.trim();
    const statusEl = document.getElementById('api-test-status');
    statusEl.classList.remove('hidden');

    if (!url) {
      statusEl.textContent = 'Ingresa una URL de API válida para probar la conexión.';
      return;
    }

    statusEl.textContent = 'Conectando al endpoint...';
    try {
      const headers = apiKey ? { Authorization: `Bearer ${apiKey}` } : {};
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      statusEl.textContent = `Conexión exitosa (${res.status}). Respuesta recibida correctamente.`;
    } catch (err) {
      statusEl.textContent = `No se pudo conectar directamente (CORS o red: ${err.message}). Se mantienen los datos de respaldo locales.`;
    }
  });

  // Toggle solo verificadas
  els.toggleVerified.addEventListener('change', (e) => {
    state.onlyVerified = e.target.checked;
    render();
  });

  // Pestañas de perfil
  document.querySelectorAll('.profile-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.profile-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.profile = btn.dataset.profile;
      render();
    });
  });

  // Solo favoritos
  els.btnOnlyFavorites.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    els.btnOnlyFavorites.classList.toggle('bg-rose-500', state.onlyFavorites);
    els.btnOnlyFavorites.classList.toggle('text-white', state.onlyFavorites);
    els.btnOnlyFavorites.classList.toggle('border-rose-500', state.onlyFavorites);
    render();
  });

  // Filtros
  els.filterSearch.addEventListener('input', (e) => {
    state.search = e.target.value;
    render();
  });
  els.filterCity.addEventListener('change', (e) => {
    state.city = e.target.value;
    render();
  });
  els.filterModality.addEventListener('change', (e) => {
    state.modality = e.target.value;
    render();
  });
  els.filterSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    render();
  });

  // Reset filtros
  document.getElementById('btn-reset-filters').addEventListener('click', () => {
    state.search = '';
    state.city = 'all';
    state.modality = 'all';
    state.profile = 'all';
    state.onlyFavorites = false;
    els.filterSearch.value = '';
    els.filterCity.value = 'all';
    els.filterModality.value = 'all';
    document.querySelectorAll('.profile-tab').forEach(b => b.classList.toggle('active', b.dataset.profile === 'all'));
    els.btnOnlyFavorites.classList.remove('bg-rose-500', 'text-white', 'border-rose-500');
    render();
  });

  // Delegación de clics en tarjetas (favoritos y modal)
  els.jobsGrid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('.btn-fav');
    if (favBtn) {
      const id = Number(favBtn.dataset.fav);
      if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter(f => f !== id);
      } else {
        state.favorites.push(id);
      }
      localStorage.setItem('empleohub_favorites', JSON.stringify(state.favorites));
      render();
      return;
    }

    const openBtn = e.target.closest('.btn-open');
    if (openBtn) {
      openModal(Number(openBtn.dataset.open));
    }
  });

  // Cerrar modal
  document.getElementById('btn-modal-close').addEventListener('click', () => {
    els.modal.classList.add('hidden');
    els.modal.classList.remove('flex');
  });
  els.modal.addEventListener('click', (e) => {
    if (e.target === els.modal) {
      els.modal.classList.add('hidden');
      els.modal.classList.remove('flex');
    }
  });
}

document.addEventListener('DOMContentLoaded', init);