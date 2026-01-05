// Workflow Module - Handle approval workflow
const Workflow = {
    currentSolicitudId: null,
    currentAction: null,

    loadAprobaciones() {
        const pendientes = DataManager.solicitudes.filter(s => {
            if (currentUser.rol === 'Jefe RRHH') {
                return s.etapa === 'Jefe RRHH' && s.estado === 'Pendiente';
            }
            if (currentUser.rol === 'Gerente RRHH') {
                return s.etapa === 'Gerente RRHH' && s.estado === 'Pendiente';
            }
            if (currentUser.rol === 'Administrador') {
                return s.estado === 'Pendiente';
            }
            return false;
        });

        let html = '';
        if (pendientes.length === 0) {
            html = '<tr><td colspan="8" class="px-6 py-8 text-center text-gray-500">No hay solicitudes pendientes de aprobación</td></tr>';
        } else {
            pendientes.forEach(s => {
                html += `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 font-bold text-purple-heart">#${s.id}</td>
                        <td class="px-6 py-4 text-gray-700">${s.solicitanteNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${formatDate(s.fechaProceso)}</td>
                        <td class="px-6 py-4 text-gray-700">${s.empresaNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${s.procesoNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${formatCurrency(s.monto)}</td>
                        <td class="px-6 py-4 text-gray-700">${s.etapa}</td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="Workflow.mostrarAccion(${s.id}, 'aprobar')" 
                                    class="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button onclick="Workflow.mostrarAccion(${s.id}, 'rechazar')" 
                                    class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600">
                                    <i class="fas fa-times"></i>
                                </button>
                                <button onclick="Workflow.mostrarAccion(${s.id}, 'devolver')" 
                                    class="bg-yellow-500 text-white px-3 py-1 rounded-lg hover:bg-yellow-600">
                                    <i class="fas fa-undo"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }
        document.getElementById('tablaAprobaciones').innerHTML = html;
    },

    loadFinanzas() {
        const solicitudesFinanzas = DataManager.solicitudes.filter(s =>
            s.etapa === 'Finanzas' && (s.estado === 'Pendiente' || s.estado === 'Aprobado')
        );

        let html = '';
        if (solicitudesFinanzas.length === 0) {
            html = '<tr><td colspan="8" class="px-6 py-8 text-center text-gray-500">No hay solicitudes en Finanzas</td></tr>';
        } else {
            solicitudesFinanzas.forEach(s => {
                const badgeClass = getBadgeClass(s.estado);
                html += `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 font-bold text-purple-heart">#${s.id}</td>
                        <td class="px-6 py-4 text-gray-700">${s.solicitanteNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${formatDate(s.fechaProceso)}</td>
                        <td class="px-6 py-4 text-gray-700">${s.empresaNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${s.procesoNombre}</td>
                        <td class="px-6 py-4 text-gray-700">${formatCurrency(s.monto)}</td>
                        <td class="px-6 py-4"><span class="${badgeClass}">${s.estado}</span></td>
                        <td class="px-6 py-4">
                            ${s.estado === 'Pendiente' ? `
                                <div class="flex space-x-2">
                                    <button onclick="Workflow.mostrarAccion(${s.id}, 'aprobar')" 
                                        class="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600">
                                        <i class="fas fa-check"></i>
                                    </button>
                                    <button onclick="Workflow.mostrarAccion(${s.id}, 'rechazar')" 
                                        class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600">
                                        <i class="fas fa-times"></i>
                                    </button>
                                </div>
                            ` : `
                                <button onclick="Workflow.marcarPagado(${s.id})" 
                                    class="btn-primary">
                                    <i class="fas fa-dollar-sign mr-2"></i>Marcar Pagado
                                </button>
                            `}
                        </td>
                    </tr>
                `;
            });
        }
        document.getElementById('tablaFinanzas').innerHTML = html;
    },

    mostrarAccion(solicitudId, accion) {
        // Remove existing modal if any
        this.closeModal();

        this.currentSolicitudId = solicitudId;
        this.currentAction = accion;

        // Create and show modal (simplified version)
        const modal = this.createActionModal(accion);
        document.body.insertAdjacentHTML('beforeend', modal);
    },

    createActionModal(accion) {
        const titles = {
            'aprobar': 'Aprobar Solicitud',
            'rechazar': 'Rechazar Solicitud',
            'devolver': 'Devolver Solicitud'
        };

        return `
            <div id="actionModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                    <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl">
                        <h3 class="text-xl font-bold">${titles[accion]}</h3>
                    </div>
                    <div class="p-6">
                        <label class="block text-gray-700 font-semibold mb-2">Comentarios</label>
                        <textarea id="comentariosAccion" rows="4" class="form-input"></textarea>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                        <button onclick="Workflow.closeModal()" class="btn-secondary">Cancelar</button>
                        <button id="btnConfirmarAccion" onclick="Workflow.confirmarAccion()" class="btn-primary">Confirmar</button>
                    </div>
                </div>
            </div>
        `;
    },

    closeModal() {
        document.getElementById('actionModal')?.remove();
    },

    confirmarAccion() {
        const btn = document.getElementById('btnConfirmarAccion');
        const comentarios = document.getElementById('comentariosAccion').value;

        // UI Feedback
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Guardando...';
        }

        // Use setTimeout to allow UI to update
        setTimeout(() => {
            try {
                this.procesarAccion(this.currentSolicitudId, this.currentAction, comentarios);
                this.closeModal();
            } catch (error) {
                console.error('Error processing action:', error);
                Modals.showError('Error al procesar la acción', error.message);
                if (btn) {
                    btn.disabled = false;
                    btn.innerHTML = 'Confirmar';
                }
            }
        }, 100);
    },

    procesarAccion(solicitudId, accion, comentarios) {
        const solicitud = DataManager.getSolicitudById(solicitudId);
        if (!solicitud) return;

        solicitud.historial.push({
            fecha: new Date().toISOString(),
            usuario: currentUser.nombre,
            rol: currentUser.rol,
            accion: accion,
            comentarios: comentarios
        });

        if (accion === 'aprobar') {
            if (solicitud.etapa === 'Jefe RRHH') {
                solicitud.etapa = 'Gerente RRHH';
                DataManager.addLog(`Solicitud #${solicitud.id} aprobada por Jefe RRHH`, 'approve', comentarios);
                showNotification('Solicitud aprobada y enviada a Gerente RRHH', 'success');
            } else if (solicitud.etapa === 'Gerente RRHH') {
                solicitud.etapa = 'Finanzas';
                DataManager.addLog(`Solicitud #${solicitud.id} aprobada por Gerente RRHH`, 'approve', comentarios);
                showNotification('Solicitud aprobada y enviada a Finanzas', 'success');
            } else if (solicitud.etapa === 'Finanzas') {
                solicitud.estado = 'Aprobado';
                DataManager.addLog(`Solicitud #${solicitud.id} aprobada por Finanzas`, 'approve', comentarios);
                showNotification('Solicitud aprobada por Finanzas', 'success');
            }
        } else if (accion === 'rechazar') {
            solicitud.estado = 'Rechazado';
            DataManager.addLog(`Solicitud #${solicitud.id} rechazada`, 'reject', comentarios);
            showNotification('Solicitud rechazada', 'warning');
        } else if (accion === 'devolver') {
            if (solicitud.etapa === 'Gerente RRHH') {
                solicitud.etapa = 'Jefe RRHH';
            } else if (solicitud.etapa === 'Finanzas') {
                solicitud.etapa = 'Gerente RRHH';
            }
            DataManager.addLog(`Solicitud #${solicitud.id} devuelta`, 'update', comentarios);
            showNotification('Solicitud devuelta', 'info');
        }

        DataManager.saveToStorage();
        loadDashboard();
        this.loadAprobaciones();
        this.loadFinanzas();
    },

    marcarPagado(solicitudId) {
        Modals.showConfirm(
            'Confirmar Pago',
            '¿Confirmar que el pago ha sido realizado? Se generará el comprobante contable.',
            () => {
                const solicitud = DataManager.getSolicitudById(solicitudId);
                if (!solicitud) return;

                solicitud.estado = 'Pagado';
                solicitud.historial.push({
                    fecha: new Date().toISOString(),
                    usuario: currentUser.nombre,
                    accion: 'Marcado como Pagado'
                });

                this.generarComprobanteContable(solicitud);
                DataManager.addLog(`Solicitud #${solicitud.id} marcada como Pagada`, 'approve',
                    `Monto: ${formatCurrency(solicitud.monto)}`);
                DataManager.saveToStorage();

                showNotification('Pago registrado y comprobante generado', 'success');
                this.loadFinanzas();
                loadDashboard();
            }
        );
    },

    generarComprobanteContable(solicitud) {
        const codigoContable = `${solicitud.une}.${solicitud.cuentaObjeto}.${solicitud.cuentaAuxiliar}`;
        const glosaDetallada = solicitud.glosa;

        const data = [
            ['COMPROBANTE ÚNICO DE CONTABILIDAD'],
            [''],
            ['Tipo de Operación:', 'EGRESO'],
            ['Fecha Proceso:', solicitud.fechaProceso],
            ['Fecha Pago:', solicitud.fechaPago],
            ['Nombre:', solicitud.empresaNombre],
            ['RUT:', '78.119.320-8'],
            ['Glosa General:', `${solicitud.procesoNombre} ${solicitud.mesProceso.toUpperCase()} ${new Date().getFullYear()}`],
            [''],
            ['DETALLE DE TRANSACCIONES'],
            ['Código Contable', '', 'Monto', 'Glosa Detallada'],
            [codigoContable, '', parseFloat(solicitud.monto), glosaDetallada]
        ];

        const filename = `Comprobante_${solicitud.id}_${solicitud.procesoNombre}_${solicitud.mesProceso}.xlsx`;
        downloadExcel(data, filename);
    }
};

