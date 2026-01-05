// Reports Module - Handle reports and analytics
const Reports = {
    loadReportes() {
        const html = `
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <h3 class="text-xl font-bold text-purple-heart mb-4">
                        <i class="fas fa-file-excel mr-2"></i>Exportar Reportes
                    </h3>
                    <div class="space-y-3">
                        <button onclick="Reports.exportarReporteCompleto()" class="btn-primary w-full">
                            <i class="fas fa-download mr-2"></i>Reporte Completo
                        </button>
                        <button onclick="Reports.exportarReporteMensual()" class="btn-primary w-full">
                            <i class="fas fa-calendar mr-2"></i>Reporte Mensual
                        </button>
                        <button onclick="Reports.exportarReportePagos()" class="btn-primary w-full">
                            <i class="fas fa-dollar-sign mr-2"></i>Reporte de Pagos
                        </button>
                    </div>
                </div>
                <div class="bg-white rounded-2xl shadow-lg p-6">
                    <h3 class="text-xl font-bold text-purple-heart mb-4">
                        <i class="fas fa-chart-pie mr-2"></i>Estadísticas
                    </h3>
                    <div id="estadisticasContainer"></div>
                </div>
            </div>
            <div class="bg-white rounded-2xl shadow-lg p-6">
                <h3 class="text-xl font-bold text-purple-heart mb-4">
                    <i class="fas fa-table mr-2"></i>Resumen de Solicitudes
                </h3>
                <div id="resumenContainer"></div>
            </div>
        `;
        document.getElementById('reportesContainer').innerHTML = html;
        this.loadEstadisticas();
        this.loadResumen();
    },

    loadEstadisticas() {
        const total = DataManager.solicitudes.length;
        const pendientes = DataManager.solicitudes.filter(s => s.estado === 'Pendiente').length;
        const aprobadas = DataManager.solicitudes.filter(s => s.estado === 'Aprobado').length;
        const pagadas = DataManager.solicitudes.filter(s => s.estado === 'Pagado').length;
        const rechazadas = DataManager.solicitudes.filter(s => s.estado === 'Rechazado').length;

        const totalMonto = DataManager.solicitudes.reduce((sum, s) => sum + parseFloat(s.monto || 0), 0);
        const montoPagado = DataManager.solicitudes
            .filter(s => s.estado === 'Pagado')
            .reduce((sum, s) => sum + parseFloat(s.monto || 0), 0);

        const html = `
            <div class="space-y-4">
                <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span class="font-semibold">Total Solicitudes:</span>
                    <span class="text-purple-heart font-bold">${total}</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span class="font-semibold">Pendientes:</span>
                    <span class="text-yellow-600 font-bold">${pendientes}</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span class="font-semibold">Aprobadas:</span>
                    <span class="text-green-600 font-bold">${aprobadas}</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span class="font-semibold">Pagadas:</span>
                    <span class="text-blue-600 font-bold">${pagadas}</span>
                </div>
                <div class="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <span class="font-semibold">Rechazadas:</span>
                    <span class="text-red-600 font-bold">${rechazadas}</span>
                </div>
                <div class="border-t pt-4 mt-4">
                    <div class="flex justify-between items-center p-3 bg-purple-50 rounded-lg mb-2">
                        <span class="font-semibold">Total Monto:</span>
                        <span class="text-purple-heart font-bold">${formatCurrency(totalMonto)}</span>
                    </div>
                    <div class="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                        <span class="font-semibold">Monto Pagado:</span>
                        <span class="text-green-600 font-bold">${formatCurrency(montoPagado)}</span>
                    </div>
                </div>
            </div>
        `;
        document.getElementById('estadisticasContainer').innerHTML = html;
    },

    loadResumen() {
        const html = `
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-4 py-3 text-left">ID</th>
                            <th class="px-4 py-3 text-left">Solicitante</th>
                            <th class="px-4 py-3 text-left">Fecha</th>
                            <th class="px-4 py-3 text-left">Empresa</th>
                            <th class="px-4 py-3 text-left">Monto</th>
                            <th class="px-4 py-3 text-left">Estado</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;
        DataManager.solicitudes.slice(-20).reverse().forEach(s => {
            const badgeClass = getBadgeClass(s.estado);
            html += `
                <tr class="hover:bg-gray-50">
                    <td class="px-4 py-3 font-bold text-purple-heart">#${s.id}</td>
                    <td class="px-4 py-3">${s.solicitanteNombre}</td>
                    <td class="px-4 py-3">${formatDate(s.fechaProceso)}</td>
                    <td class="px-4 py-3">${s.empresaNombre}</td>
                    <td class="px-4 py-3">${formatCurrency(s.monto)}</td>
                    <td class="px-4 py-3"><span class="${badgeClass}">${s.estado}</span></td>
                </tr>
            `;
        });
        html += '</tbody></table></div>';
        document.getElementById('resumenContainer').innerHTML = html;
    },

    exportarReporteCompleto() {
        const data = [
            ['REPORTE COMPLETO DE SOLICITUDES'],
            ['Fecha de generación:', new Date().toLocaleString('es-CL')],
            [''],
            ['ID', 'Solicitante', 'Fecha', 'Empresa', 'Obra', 'Proceso', 'Monto', 'Estado', 'Etapa']
        ];

        DataManager.solicitudes.forEach(s => {
            data.push([
                s.id,
                s.solicitanteNombre,
                formatDate(s.fechaProceso),
                s.empresaNombre,
                s.obraNombre,
                s.procesoNombre,
                s.monto,
                s.estado,
                s.etapa
            ]);
        });

        const filename = `Reporte_Completo_${new Date().toISOString().split('T')[0]}.xlsx`;
        downloadExcel(data, filename);
        showNotification('Reporte exportado exitosamente', 'success');
    },

    exportarReporteMensual() {
        const mes = prompt('Ingrese el mes (1-12):');
        if (!mes) return;

        const solicitudesMes = DataManager.solicitudes.filter(s => {
            const fecha = new Date(s.fechaProceso);
            return fecha.getMonth() + 1 == mes;
        });

        const data = [
            ['REPORTE MENSUAL'],
            ['Mes:', mes],
            ['Fecha de generación:', new Date().toLocaleString('es-CL')],
            [''],
            ['ID', 'Solicitante', 'Fecha', 'Empresa', 'Proceso', 'Monto', 'Estado']
        ];

        solicitudesMes.forEach(s => {
            data.push([
                s.id,
                s.solicitanteNombre,
                formatDate(s.fechaProceso),
                s.empresaNombre,
                s.procesoNombre,
                s.monto,
                s.estado
            ]);
        });

        const filename = `Reporte_Mensual_${mes}_${new Date().getFullYear()}.xlsx`;
        downloadExcel(data, filename);
        showNotification('Reporte mensual exportado exitosamente', 'success');
    },

    exportarReportePagos() {
        const pagadas = DataManager.solicitudes.filter(s => s.estado === 'Pagado');

        const data = [
            ['REPORTE DE PAGOS'],
            ['Fecha de generación:', new Date().toLocaleString('es-CL')],
            [''],
            ['ID', 'Solicitante', 'Fecha Pago', 'Empresa', 'Proceso', 'Monto', 'UNE', 'Glosa']
        ];

        pagadas.forEach(s => {
            data.push([
                s.id,
                s.solicitanteNombre,
                formatDate(s.fechaPago),
                s.empresaNombre,
                s.procesoNombre,
                s.monto,
                s.une,
                s.glosa
            ]);
        });

        const filename = `Reporte_Pagos_${new Date().toISOString().split('T')[0]}.xlsx`;
        downloadExcel(data, filename);
        showNotification('Reporte de pagos exportado exitosamente', 'success');
    }
};

