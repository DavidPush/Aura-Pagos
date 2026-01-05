// Main Application Logic
let currentUser = null;

// Check authentication
function checkAuth() {
    const userStr = sessionStorage.getItem('currentUser');
    if (!userStr) {
        window.location.href = 'index.html';
        return null;
    }
    return JSON.parse(userStr);
}

// Initialize app
window.addEventListener('DOMContentLoaded', () => {
    currentUser = checkAuth();
    if (!currentUser) return;

    DataManager.loadFromStorage();
    setupUI();
    setupMenuByRole();
    setupSidebar();
    navigateTo('dashboard');
});

// Sidebar toggle functionality
function setupSidebar() {
    // Close sidebar on window resize if it's desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            const sidebar = document.getElementById('sidebar');
            const overlay = document.getElementById('sidebarOverlay');
            if (sidebar) sidebar.classList.remove('-translate-x-full');
            if (overlay) overlay.classList.add('hidden');
        }
    });
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    if (sidebar && overlay) {
        sidebar.classList.toggle('-translate-x-full');
        overlay.classList.toggle('hidden');
    }
}

// Setup UI
function setupUI() {
    document.getElementById('currentUserName').textContent = currentUser.nombre;
    document.getElementById('currentUserRole').textContent = currentUser.rol;
}

// Logout
function logout() {
    DataManager.addLog('Cierre de sesión', 'logout', `Usuario ${currentUser.nombre} cerró sesión`);
    sessionStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Setup menu by role
function setupMenuByRole() {
    const role = currentUser.rol;

    // Hide all optional menus
    document.getElementById('menuNuevaSolicitud').classList.add('hidden');
    document.getElementById('menuAprobaciones').classList.add('hidden');
    document.getElementById('menuFinanzas').classList.add('hidden');
    document.getElementById('menuTodasSolicitudes').classList.add('hidden');
    document.getElementById('menuReportes').classList.add('hidden');
    document.getElementById('menuAdmin').classList.add('hidden');

    // Show menus based on role
    if (role === 'Administrador') {
        document.getElementById('menuNuevaSolicitud').classList.remove('hidden');
        document.getElementById('menuAprobaciones').classList.remove('hidden');
        document.getElementById('menuFinanzas').classList.remove('hidden');
        document.getElementById('menuTodasSolicitudes').classList.remove('hidden');
        document.getElementById('menuReportes').classList.remove('hidden');
        document.getElementById('menuAdmin').classList.remove('hidden');
    } else if (role === 'Solicitante') {
        document.getElementById('menuNuevaSolicitud').classList.remove('hidden');
    } else if (role === 'Jefe RRHH' || role === 'Gerente RRHH') {
        document.getElementById('menuAprobaciones').classList.remove('hidden');
    } else if (role === 'Finanzas') {
        document.getElementById('menuFinanzas').classList.remove('hidden');
    }
}

// Navigation
function navigateTo(section) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(s => {
        s.classList.add('hidden');
    });

    // Remove active from all nav items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });

    // Show selected section
    const sectionId = 'section' + section.charAt(0).toUpperCase() + section.slice(1);
    document.getElementById(sectionId).classList.remove('hidden');

    // Mark nav item as active
    event?.currentTarget?.classList.add('active');

    // Close sidebar on mobile after navigation
    if (window.innerWidth < 1024) {
        toggleSidebar();
    }

    // Load section data
    loadSectionData(section);
}

function loadSectionData(section) {
    switch (section) {
        case 'dashboard':
            loadDashboard();
            break;
        case 'nuevaSolicitud':
            Forms.loadFormData();
            break;
        case 'misSolicitudes':
            loadMisSolicitudes();
            break;
        case 'aprobaciones':
            Workflow.loadAprobaciones();
            break;
        case 'finanzas':
            Workflow.loadFinanzas();
            break;
        case 'todasSolicitudes':
            loadTodasSolicitudes();
            break;
        case 'reportes':
            Reports.loadReportes();
            break;
        case 'administracion':
            Admin.loadAdministracion();
            break;
    }
}

// Dashboard
function loadDashboard() {
    const userSolicitudes = DataManager.solicitudes.filter(s => {
        if (currentUser.rol === 'Administrador') return true;
        if (currentUser.rol === 'Solicitante') return s.solicitanteId === currentUser.id;
        if (currentUser.rol === 'Jefe RRHH') return s.etapa === 'Jefe RRHH' && s.estado === 'Pendiente';
        if (currentUser.rol === 'Gerente RRHH') return s.etapa === 'Gerente RRHH' && s.estado === 'Pendiente';
        if (currentUser.rol === 'Finanzas') return s.etapa === 'Finanzas';
        return false;
    });

    const pendientes = userSolicitudes.filter(s => s.estado === 'Pendiente').length;
    const aprobadas = userSolicitudes.filter(s => s.estado === 'Aprobado' || s.estado === 'Pagado').length;
    const rechazadas = userSolicitudes.filter(s => s.estado === 'Rechazado').length;

    document.getElementById('statPendientes').textContent = pendientes;
    document.getElementById('statAprobadas').textContent = aprobadas;
    document.getElementById('statRechazadas').textContent = rechazadas;
    document.getElementById('statTotal').textContent = userSolicitudes.length;

    // Recent requests
    const recientes = userSolicitudes.slice(-5).reverse();
    let html = '';

    if (recientes.length === 0) {
        html = '<p class="text-gray-500 text-center py-8">No hay solicitudes registradas</p>';
    } else {
        html = `
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">ID</th>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Fecha</th>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Empresa</th>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Monto</th>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Estado</th>
                            <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Etapa</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;

        recientes.forEach(s => {
            const badgeClass = getBadgeClass(s.estado);
            html += `
                <tr class="hover:bg-gray-50 cursor-pointer" onclick="verDetalleSolicitud(${s.id})">
                    <td class="px-4 py-3 font-bold text-purple-heart">#${s.id}</td>
                    <td class="px-4 py-3 text-gray-700">${formatDate(s.fechaProceso)}</td>
                    <td class="px-4 py-3 text-gray-700">${s.empresaNombre}</td>
                    <td class="px-4 py-3 text-gray-700">${formatCurrency(s.monto)}</td>
                    <td class="px-4 py-3"><span class="${badgeClass}">${s.estado}</span></td>
                    <td class="px-4 py-3 text-gray-700">${s.etapa}</td>
                </tr>
            `;
        });
        html += '</tbody></table></div>';
    }

    document.getElementById('recentSolicitudes').innerHTML = html;

    // Admin widgets
    if (currentUser.rol === 'Administrador') {
        document.getElementById('adminWidgets').classList.remove('hidden');
        loadActividadReciente();
    }
}

function loadActividadReciente() {
    const ultimosLogs = DataManager.logs.slice(-10).reverse();
    let html = '';

    if (ultimosLogs.length === 0) {
        html = '<p class="text-gray-500 text-sm">No hay actividad reciente</p>';
    } else {
        ultimosLogs.forEach(log => {
            const clase = log.tipo === 'create' ? 'log-create' :
                log.tipo === 'approve' ? 'log-approve' :
                    log.tipo === 'reject' ? 'log-reject' : '';
            html += `
                <div class="log-entry ${clase}">
                    <div class="font-semibold text-gray-800">${log.accion}</div>
                    <div class="text-sm text-gray-600">${formatDateTime(log.fecha)} - ${log.usuario}</div>
                </div>
            `;
        });
    }

    document.getElementById('actividadReciente').innerHTML = html;
}

function loadMisSolicitudes() {
    const misSolicitudes = DataManager.solicitudes.filter(s =>
        currentUser.rol === 'Administrador' || s.solicitanteId === currentUser.id
    );

    let html = '';
    if (misSolicitudes.length === 0) {
        html = '<tr><td colspan="8" class="px-6 py-8 text-center text-gray-500">No tienes solicitudes registradas</td></tr>';
    } else {
        misSolicitudes.reverse().forEach(s => {
            const badgeClass = getBadgeClass(s.estado);
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 font-bold text-purple-heart">#${s.id}</td>
                    <td class="px-6 py-4 text-gray-700">${formatDate(s.fechaProceso)}</td>
                    <td class="px-6 py-4 text-gray-700">${s.empresaNombre}</td>
                    <td class="px-6 py-4 text-gray-700">${s.procesoNombre}</td>
                    <td class="px-6 py-4 text-gray-700">${formatCurrency(s.monto)}</td>
                    <td class="px-6 py-4"><span class="${badgeClass}">${s.estado}</span></td>
                    <td class="px-6 py-4 text-gray-700">${s.etapa}</td>
                    <td class="px-6 py-4">
                        <button onclick="verDetalleSolicitud(${s.id})" class="text-purple-heart hover:text-shakespeare">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        });
    }
    document.getElementById('tablaMisSolicitudes').innerHTML = html;
}


function loadTodasSolicitudes() {
    // Ensure filters are cleared when loading the section
    const inputs = ['filtroTexto', 'filtroEstado', 'filtroFechaDesde', 'filtroFechaHasta', 'filtroMontoMin', 'filtroMontoMax'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
    // Apply filters to show all requests
    aplicarFiltros();
}

function filtrarSolicitudes(criterios) {
    let solicitudes = [...DataManager.solicitudes];

    // Filter by text (ID, solicitante, empresa)
    if (criterios.texto && criterios.texto.trim() !== '') {
        const texto = criterios.texto.toLowerCase().trim();
        solicitudes = solicitudes.filter(s =>
            (s.id && s.id.toString().includes(texto)) ||
            (s.solicitanteNombre && s.solicitanteNombre.toLowerCase().includes(texto)) ||
            (s.empresaNombre && s.empresaNombre.toLowerCase().includes(texto)) ||
            (s.procesoNombre && s.procesoNombre.toLowerCase().includes(texto))
        );
    }

    // Filter by status - only filter if estado is not empty
    if (criterios.estado && criterios.estado.trim() !== '') {
        solicitudes = solicitudes.filter(s => s.estado === criterios.estado);
    }

    // Filter by date range
    if (criterios.fechaDesde && criterios.fechaDesde.trim() !== '') {
        solicitudes = solicitudes.filter(s => {
            if (!s.fechaProceso) return false;
            const fechaSolicitud = new Date(s.fechaProceso);
            const fechaDesde = new Date(criterios.fechaDesde);
            return fechaSolicitud >= fechaDesde;
        });
    }
    if (criterios.fechaHasta && criterios.fechaHasta.trim() !== '') {
        solicitudes = solicitudes.filter(s => {
            if (!s.fechaProceso) return false;
            const fechaSolicitud = new Date(s.fechaProceso);
            const fechaHasta = new Date(criterios.fechaHasta);
            // Set time to end of day for inclusive comparison
            fechaHasta.setHours(23, 59, 59, 999);
            return fechaSolicitud <= fechaHasta;
        });
    }

    // Filter by amount range
    if (criterios.montoMin && criterios.montoMin.trim() !== '') {
        const montoMin = parseFloat(criterios.montoMin);
        if (!isNaN(montoMin)) {
            solicitudes = solicitudes.filter(s => {
                // Handle monto if it's a string with currency symbols
                const montoVal = typeof s.monto === 'string'
                    ? parseFloat(s.monto.replace(/[^0-9.-]+/g, ""))
                    : parseFloat(s.monto);
                return !isNaN(montoVal) && montoVal >= montoMin;
            });
        }
    }
    if (criterios.montoMax && criterios.montoMax.trim() !== '') {
        const montoMax = parseFloat(criterios.montoMax);
        if (!isNaN(montoMax)) {
            solicitudes = solicitudes.filter(s => {
                const montoVal = typeof s.monto === 'string'
                    ? parseFloat(s.monto.replace(/[^0-9.-]+/g, ""))
                    : parseFloat(s.monto);
                return !isNaN(montoVal) && montoVal <= montoMax;
            });
        }
    }

    return solicitudes;
}

function aplicarFiltros() {
    // Ensure the section is visible and table exists
    const tabla = document.getElementById('tablaTodasSolicitudes');
    if (!tabla) {
        console.warn('Tabla de todas las solicitudes no encontrada');
        return;
    }

    const criterios = {
        texto: document.getElementById('filtroTexto')?.value || '',
        estado: document.getElementById('filtroEstado')?.value || '',
        fechaDesde: document.getElementById('filtroFechaDesde')?.value || '',
        fechaHasta: document.getElementById('filtroFechaHasta')?.value || '',
        montoMin: document.getElementById('filtroMontoMin')?.value || '',
        montoMax: document.getElementById('filtroMontoMax')?.value || ''
    };

    const solicitudesFiltradas = filtrarSolicitudes(criterios);

    let html = '';
    if (solicitudesFiltradas.length === 0) {
        html = '<tr><td colspan="9" class="px-6 py-8 text-center text-gray-500">No se encontraron solicitudes con los filtros aplicados</td></tr>';
    } else {
        solicitudesFiltradas.reverse().forEach(s => {
            const badgeClass = getBadgeClass(s.estado);
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-6 py-4 font-bold text-purple-heart">#${s.id}</td>
                    <td class="px-6 py-4 text-gray-700">${s.solicitanteNombre || '-'}</td>
                    <td class="px-6 py-4 text-gray-700">${formatDate(s.fechaProceso)}</td>
                    <td class="px-6 py-4 text-gray-700">${s.empresaNombre || '-'}</td>
                    <td class="px-6 py-4 text-gray-700">${s.procesoNombre || '-'}</td>
                    <td class="px-6 py-4 text-gray-700">${formatCurrency(s.monto)}</td>
                    <td class="px-6 py-4"><span class="${badgeClass}">${s.estado}</span></td>
                    <td class="px-6 py-4 text-gray-700">${s.etapa || '-'}</td>
                    <td class="px-6 py-4">
                        <button onclick="verDetalleSolicitud(${s.id})" class="text-purple-heart hover:text-shakespeare">
                            <i class="fas fa-history mr-1"></i>Ver Historial
                        </button>
                    </td>
                </tr>
            `;
        });
    }
    tabla.innerHTML = html;
}

function limpiarFiltros() {
    const inputs = ['filtroTexto', 'filtroEstado', 'filtroFechaDesde', 'filtroFechaHasta', 'filtroMontoMin', 'filtroMontoMax'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.value = '';
            // Trigger change event to ensure filters are cleared
            el.dispatchEvent(new Event('change', { bubbles: true }));
        }
    });
    // Apply filters after clearing (should show all requests)
    aplicarFiltros();
}

function verDetalleSolicitud(id) {
    const solicitud = DataManager.getSolicitudById(id);
    if (!solicitud) return;

    // Create enhanced timeline with colored steps
    let historialHtml = '<div class="timeline-container">';

    solicitud.historial.forEach((h, index) => {
        // Determine step class based on action
        let stepClass = 'timeline-step';
        let iconClass = 'fa-circle';
        let actionText = h.accion;

        if (h.accion.toLowerCase().includes('aprobad')) {
            stepClass += ' step-completed';
            iconClass = 'fa-check-circle';
        } else if (h.accion.toLowerCase().includes('rechaz')) {
            stepClass += ' step-rejected';
            iconClass = 'fa-times-circle';
        } else if (h.accion.toLowerCase().includes('devuel')) {
            stepClass += ' step-current';
            iconClass = 'fa-undo';
        } else if (h.accion.toLowerCase().includes('creada') || h.accion.toLowerCase().includes('pagado')) {
            stepClass += ' step-completed';
            iconClass = h.accion.toLowerCase().includes('creada') ? 'fa-plus-circle' : 'fa-dollar-sign';
        }

        // If it's the last item and not rejected/completed, mark as current
        if (index === solicitud.historial.length - 1 && !stepClass.includes('step-')) {
            stepClass += ' step-current';
        }

        historialHtml += `
            <div class="${stepClass}">
                <div class="step-header">
                    <i class="fas ${iconClass}"></i>
                    <span>${actionText}</span>
                </div>
                <div class="step-meta">
                    <span><i class="fas fa-user"></i>${h.usuario || h.rol || 'Sistema'}</span>
                    <span><i class="fas fa-clock"></i>${formatDateTime(h.fecha)}</span>
                </div>
                ${h.comentarios ? `<div class="step-comment">${h.comentarios}</div>` : ''}
            </div>
        `;
    });

    historialHtml += '</div>';

    const modal = `
        <div id="detailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div class="bg-white rounded-2xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl sticky top-0 z-10">
                    <div class="flex justify-between items-center">
                        <h3 class="text-xl font-bold">
                            <i class="fas fa-file-invoice mr-2"></i>Detalle de Solicitud #${solicitud.id}
                        </h3>
                        <button onclick="document.getElementById('detailModal').remove()" class="text-white hover:text-gray-200">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                </div>
                <div class="p-6">
                    <!-- Info Grid -->
                    <div class="grid grid-cols-2 gap-4 mb-6 pb-6 border-b border-gray-200">
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Solicitante</label>
                            <p class="text-gray-800">${solicitud.solicitanteNombre}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Estado</label>
                            <p><span class="${getBadgeClass(solicitud.estado)}">${solicitud.estado}</span></p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Empresa</label>
                            <p class="text-gray-800">${solicitud.empresaNombre}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Obra</label>
                            <p class="text-gray-800">${solicitud.obraNombre}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Proceso</label>
                            <p class="text-gray-800">${solicitud.procesoNombre}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Monto</label>
                            <p class="text-gray-800 font-bold text-lg">${formatCurrency(solicitud.monto)}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">UNE</label>
                            <p class="text-gray-800 font-mono text-sm">${solicitud.une}</p>
                        </div>
                        <div>
                            <label class="text-sm font-semibold text-gray-600">Glosa</label>
                            <p class="text-gray-800">${solicitud.glosa}</p>
                        </div>
                    </div>
                    
                    <!-- Timeline -->
                    <div class="mb-6">
                        <h4 class="text-lg font-semibold text-purple-heart mb-4 flex items-center">
                            <i class="fas fa-history mr-2"></i>Historial de Aprobación
                        </h4>
                        ${historialHtml}
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modal);
}

