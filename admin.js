// Admin Module - Handle administration operations
const Admin = {
    currentTab: 'empresas',

    loadAdministracion() {
        const html = `
            <div class="bg-white rounded-2xl shadow-lg p-6">
                <div class="flex space-x-4 mb-6 border-b">
                    <button onclick="Admin.switchTab('empresas')" 
                        class="tab-button px-6 py-3 font-semibold ${this.currentTab === 'empresas' ? 'border-b-2 border-purple-heart text-purple-heart' : 'text-gray-600'}">
                        <i class="fas fa-building mr-2"></i>Empresas
                    </button>
                    <button onclick="Admin.switchTab('obras')" 
                        class="tab-button px-6 py-3 font-semibold ${this.currentTab === 'obras' ? 'border-b-2 border-purple-heart text-purple-heart' : 'text-gray-600'}">
                        <i class="fas fa-hard-hat mr-2"></i>Obras
                    </button>
                    <button onclick="Admin.switchTab('procesos')" 
                        class="tab-button px-6 py-3 font-semibold ${this.currentTab === 'procesos' ? 'border-b-2 border-purple-heart text-purple-heart' : 'text-gray-600'}">
                        <i class="fas fa-cogs mr-2"></i>Procesos
                    </button>
                    <button onclick="Admin.switchTab('usuarios')" 
                        class="tab-button px-6 py-3 font-semibold ${this.currentTab === 'usuarios' ? 'border-b-2 border-purple-heart text-purple-heart' : 'text-gray-600'}">
                        <i class="fas fa-users mr-2"></i>Usuarios
                    </button>
                </div>
                <div id="adminContent"></div>
            </div>
        `;
        document.getElementById('adminTabsContainer').innerHTML = html;
        this.loadTabContent();
    },

    switchTab(tab) {
        this.currentTab = tab;
        this.loadAdministracion();
    },

    loadTabContent() {
        switch(this.currentTab) {
            case 'empresas':
                this.loadEmpresas();
                break;
            case 'obras':
                this.loadObras();
                break;
            case 'procesos':
                this.loadProcesos();
                break;
            case 'usuarios':
                this.loadUsuarios();
                break;
        }
    },

    loadEmpresas() {
        let html = `
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-gray-700">Total: ${DataManager.empresas.length} empresas</h3>
                <button onclick="Admin.showModalEmpresa()" class="btn-primary">
                    <i class="fas fa-plus mr-2"></i>Nueva Empresa
                </button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gradient-to-r from-purple-heart to-shakespeare text-white">
                        <tr>
                            <th class="px-6 py-4 text-left">ID</th>
                            <th class="px-6 py-4 text-left">Nombre</th>
                            <th class="px-6 py-4 text-left">Código</th>
                            <th class="px-6 py-4 text-left">RUT</th>
                            <th class="px-6 py-4 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;
        if (DataManager.empresas.length === 0) {
            html += `
                <tr>
                    <td colspan="5" class="px-6 py-8 text-center text-gray-500">
                        No hay empresas registradas. <button onclick="Admin.showModalEmpresa()" class="text-purple-heart hover:underline">Crear una nueva</button>
                    </td>
                </tr>
            `;
        } else {
            DataManager.empresas.forEach(e => {
                html += `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 font-semibold text-purple-heart">${e.id}</td>
                        <td class="px-6 py-4">${e.nombre}</td>
                        <td class="px-6 py-4 font-mono text-sm">${e.codigo}</td>
                        <td class="px-6 py-4 font-mono text-sm">${e.rut}</td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="Admin.editEmpresa(${e.id})" class="text-purple-heart hover:text-shakespeare p-2 hover:bg-purple-50 rounded-lg transition-colors" title="Editar">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="Admin.deleteEmpresa(${e.id})" class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }
        html += '</tbody></table></div>';
        document.getElementById('adminContent').innerHTML = html;
    },

    loadObras() {
        let html = `
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-gray-700">Total: ${DataManager.obras.length} obras</h3>
                <button onclick="Admin.showModalObra()" class="btn-primary">
                    <i class="fas fa-plus mr-2"></i>Nueva Obra
                </button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gradient-to-r from-purple-heart to-shakespeare text-white">
                        <tr>
                            <th class="px-6 py-4 text-left">ID</th>
                            <th class="px-6 py-4 text-left">Nombre</th>
                            <th class="px-6 py-4 text-left">Auxiliar</th>
                            <th class="px-6 py-4 text-left">Estado</th>
                            <th class="px-6 py-4 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;
        if (DataManager.obras.length === 0) {
            html += `
                <tr>
                    <td colspan="5" class="px-6 py-8 text-center text-gray-500">
                        No hay obras registradas. <button onclick="Admin.showModalObra()" class="text-purple-heart hover:underline">Crear una nueva</button>
                    </td>
                </tr>
            `;
        } else {
            DataManager.obras.forEach(o => {
                html += `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 font-semibold text-purple-heart">${o.id}</td>
                        <td class="px-6 py-4">${o.nombre}</td>
                        <td class="px-6 py-4 font-mono text-sm">${o.auxiliar}</td>
                        <td class="px-6 py-4"><span class="${o.estado === 'Activo' ? 'badge-approved' : 'badge-pending'}">${o.estado}</span></td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="Admin.editObra(${o.id})" class="text-purple-heart hover:text-shakespeare p-2 hover:bg-purple-50 rounded-lg transition-colors" title="Editar">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="Admin.deleteObra(${o.id})" class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }
        html += '</tbody></table></div>';
        document.getElementById('adminContent').innerHTML = html;
    },

    loadProcesos() {
        let html = `
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-gray-700">Total: ${DataManager.procesos.length} procesos</h3>
                <button onclick="Admin.showModalProceso()" class="btn-primary">
                    <i class="fas fa-plus mr-2"></i>Nuevo Proceso
                </button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gradient-to-r from-purple-heart to-shakespeare text-white">
                        <tr>
                            <th class="px-6 py-4 text-left">ID</th>
                            <th class="px-6 py-4 text-left">Nombre</th>
                            <th class="px-6 py-4 text-left">Cuenta Objeto</th>
                            <th class="px-6 py-4 text-left">Cuenta Auxiliar</th>
                            <th class="px-6 py-4 text-left">Estado</th>
                            <th class="px-6 py-4 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;
        if (DataManager.procesos.length === 0) {
            html += `
                <tr>
                    <td colspan="6" class="px-6 py-8 text-center text-gray-500">
                        No hay procesos registrados. <button onclick="Admin.showModalProceso()" class="text-purple-heart hover:underline">Crear uno nuevo</button>
                    </td>
                </tr>
            `;
        } else {
            DataManager.procesos.forEach(p => {
                html += `
                    <tr class="hover:bg-gray-50">
                        <td class="px-6 py-4 font-semibold text-purple-heart">${p.id}</td>
                        <td class="px-6 py-4">${p.nombre}</td>
                        <td class="px-6 py-4 font-mono text-sm">${p.cuentaObjeto}</td>
                        <td class="px-6 py-4 font-mono text-sm">${p.cuentaAuxiliar}</td>
                        <td class="px-6 py-4"><span class="${p.estado === 'Activo' ? 'badge-approved' : 'badge-pending'}">${p.estado}</span></td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="Admin.editProceso(${p.id})" class="text-purple-heart hover:text-shakespeare p-2 hover:bg-purple-50 rounded-lg transition-colors" title="Editar">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="Admin.deleteProceso(${p.id})" class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors" title="Eliminar">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }
        html += '</tbody></table></div>';
        document.getElementById('adminContent').innerHTML = html;
    },

    loadUsuarios() {
        let html = `
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold text-gray-700">Total: ${DataManager.usuarios.length} usuarios</h3>
                <button onclick="Admin.showModalUsuario()" class="btn-primary">
                    <i class="fas fa-plus mr-2"></i>Nuevo Usuario
                </button>
            </div>
            <div class="overflow-x-auto">
                <table class="w-full">
                    <thead class="bg-gradient-to-r from-purple-heart to-shakespeare text-white">
                        <tr>
                            <th class="px-6 py-4 text-left">ID</th>
                            <th class="px-6 py-4 text-left">Nombre</th>
                            <th class="px-6 py-4 text-left">Usuario</th>
                            <th class="px-6 py-4 text-left">Email</th>
                            <th class="px-6 py-4 text-left">Rol</th>
                            <th class="px-6 py-4 text-left">Acciones</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-200">
        `;
        if (DataManager.usuarios.length === 0) {
            html += `
                <tr>
                    <td colspan="6" class="px-6 py-8 text-center text-gray-500">
                        No hay usuarios registrados. <button onclick="Admin.showModalUsuario()" class="text-purple-heart hover:underline">Crear uno nuevo</button>
                    </td>
                </tr>
            `;
        } else {
            DataManager.usuarios.forEach(u => {
                const isCurrentUser = currentUser && currentUser.id === u.id;
                html += `
                    <tr class="hover:bg-gray-50 ${isCurrentUser ? 'bg-purple-50' : ''}">
                        <td class="px-6 py-4 font-semibold text-purple-heart">${u.id}</td>
                        <td class="px-6 py-4">${u.nombre} ${isCurrentUser ? '<span class="text-xs text-purple-600">(Tú)</span>' : ''}</td>
                        <td class="px-6 py-4 font-mono text-sm">${u.username}</td>
                        <td class="px-6 py-4">${u.email}</td>
                        <td class="px-6 py-4"><span class="badge-approved">${u.rol}</span></td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="Admin.editUsuario(${u.id})" class="text-purple-heart hover:text-shakespeare p-2 hover:bg-purple-50 rounded-lg transition-colors" title="Editar">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button onclick="Admin.deleteUsuario(${u.id})" class="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors ${isCurrentUser ? 'opacity-50 cursor-not-allowed' : ''}" title="${isCurrentUser ? 'No puede eliminar su propio usuario' : 'Eliminar'}" ${isCurrentUser ? 'disabled' : ''}>
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            });
        }
        html += '</tbody></table></div>';
        document.getElementById('adminContent').innerHTML = html;
    },

    // CRUD methods for empresas, obras, procesos, usuarios
    showModalEmpresa(id = null) {
        const empresa = id ? DataManager.empresas.find(e => e.id === id) : null;
        const modal = `
            <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                    <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl">
                        <h3 class="text-xl font-bold">${empresa ? 'Editar' : 'Nueva'} Empresa</h3>
                    </div>
                    <div class="p-6">
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Nombre</label>
                            <input type="text" id="adminNombre" value="${empresa ? empresa.nombre : ''}" class="form-input">
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Código</label>
                            <input type="text" id="adminCodigo" value="${empresa ? empresa.codigo : ''}" class="form-input">
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">RUT</label>
                            <input type="text" id="adminRut" value="${empresa ? empresa.rut : ''}" class="form-input">
                        </div>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                        <button onclick="document.getElementById('adminModal').remove()" class="btn-secondary">Cancelar</button>
                        <button onclick="Admin.saveEmpresa(${id || 'null'})" class="btn-primary">Guardar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modal);
    },

    saveEmpresa(id) {
        const nombre = document.getElementById('adminNombre').value.trim();
        const codigo = document.getElementById('adminCodigo').value.trim();
        const rut = document.getElementById('adminRut').value.trim();

        if (!nombre || !codigo || !rut) {
            showNotification('Por favor complete todos los campos requeridos', 'error');
            return;
        }

        // Validar que el código no esté duplicado (solo para nuevas empresas)
        if (!id) {
            const existeCodigo = DataManager.empresas.find(e => e.codigo === codigo);
            if (existeCodigo) {
                showNotification('El código de empresa ya existe', 'error');
                return;
            }
        }

        if (id) {
            const empresa = DataManager.empresas.find(e => e.id === id);
            if (empresa) {
                empresa.nombre = nombre;
                empresa.codigo = codigo;
                empresa.rut = rut;
            }
        } else {
            const newId = DataManager.empresas.length > 0 ? Math.max(...DataManager.empresas.map(e => e.id)) + 1 : 1;
            DataManager.empresas.push({ id: newId, nombre, codigo, rut });
        }
        DataManager.saveToStorage();
        document.getElementById('adminModal').remove();
        this.loadEmpresas();
        showNotification('Empresa guardada exitosamente', 'success');
    },

    deleteEmpresa(id) {
        if (confirm('¿Está seguro de eliminar esta empresa?')) {
            DataManager.empresas = DataManager.empresas.filter(e => e.id !== id);
            DataManager.saveToStorage();
            this.loadEmpresas();
            showNotification('Empresa eliminada', 'success');
        }
    },

    editEmpresa(id) {
        this.showModalEmpresa(id);
    },

    // Obras CRUD
    showModalObra(id = null) {
        const obra = id ? DataManager.obras.find(o => o.id === id) : null;
        const modal = `
            <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                    <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl">
                        <h3 class="text-xl font-bold">${obra ? 'Editar' : 'Nueva'} Obra</h3>
                    </div>
                    <div class="p-6">
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Nombre <span class="text-red-500">*</span></label>
                            <input type="text" id="adminObraNombre" value="${obra ? obra.nombre : ''}" class="form-input" required>
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Auxiliar <span class="text-red-500">*</span></label>
                            <input type="text" id="adminObraAuxiliar" value="${obra ? obra.auxiliar : ''}" class="form-input" required placeholder="Ej: 0010">
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Estado <span class="text-red-500">*</span></label>
                            <select id="adminObraEstado" class="form-select" required>
                                <option value="Activo" ${obra && obra.estado === 'Activo' ? 'selected' : ''}>Activo</option>
                                <option value="Inactivo" ${obra && obra.estado === 'Inactivo' ? 'selected' : ''}>Inactivo</option>
                            </select>
                        </div>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                        <button onclick="document.getElementById('adminModal').remove()" class="btn-secondary">Cancelar</button>
                        <button onclick="Admin.saveObra(${id || 'null'})" class="btn-primary">Guardar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modal);
    },

    saveObra(id) {
        const nombre = document.getElementById('adminObraNombre').value.trim();
        const auxiliar = document.getElementById('adminObraAuxiliar').value.trim();
        const estado = document.getElementById('adminObraEstado').value;

        if (!nombre || !auxiliar) {
            showNotification('Por favor complete todos los campos requeridos', 'error');
            return;
        }

        if (id) {
            const obra = DataManager.obras.find(o => o.id === id);
            if (obra) {
                obra.nombre = nombre;
                obra.auxiliar = auxiliar;
                obra.estado = estado;
            }
        } else {
            const newId = DataManager.obras.length > 0 ? Math.max(...DataManager.obras.map(o => o.id)) + 1 : 1;
            DataManager.obras.push({ id: newId, nombre, auxiliar, estado });
        }
        DataManager.saveToStorage();
        document.getElementById('adminModal').remove();
        this.loadObras();
        showNotification('Obra guardada exitosamente', 'success');
    },

    deleteObra(id) {
        if (confirm('¿Está seguro de eliminar esta obra?')) {
            DataManager.obras = DataManager.obras.filter(o => o.id !== id);
            DataManager.saveToStorage();
            this.loadObras();
            showNotification('Obra eliminada', 'success');
        }
    },

    editObra(id) {
        this.showModalObra(id);
    },

    // Procesos CRUD
    showModalProceso(id = null) {
        const proceso = id ? DataManager.procesos.find(p => p.id === id) : null;
        const modal = `
            <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                    <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl">
                        <h3 class="text-xl font-bold">${proceso ? 'Editar' : 'Nuevo'} Proceso</h3>
                    </div>
                    <div class="p-6">
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Nombre <span class="text-red-500">*</span></label>
                            <input type="text" id="adminProcesoNombre" value="${proceso ? proceso.nombre : ''}" class="form-input" required>
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Cuenta Objeto <span class="text-red-500">*</span></label>
                            <input type="text" id="adminProcesoCuentaObjeto" value="${proceso ? proceso.cuentaObjeto : ''}" class="form-input" required placeholder="Ej: 211310">
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Cuenta Auxiliar <span class="text-red-500">*</span></label>
                            <input type="text" id="adminProcesoCuentaAuxiliar" value="${proceso ? proceso.cuentaAuxiliar : ''}" class="form-input" required placeholder="Ej: 0010">
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Estado <span class="text-red-500">*</span></label>
                            <select id="adminProcesoEstado" class="form-select" required>
                                <option value="Activo" ${proceso && proceso.estado === 'Activo' ? 'selected' : ''}>Activo</option>
                                <option value="Inactivo" ${proceso && proceso.estado === 'Inactivo' ? 'selected' : ''}>Inactivo</option>
                            </select>
                        </div>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                        <button onclick="document.getElementById('adminModal').remove()" class="btn-secondary">Cancelar</button>
                        <button onclick="Admin.saveProceso(${id || 'null'})" class="btn-primary">Guardar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modal);
    },

    saveProceso(id) {
        const nombre = document.getElementById('adminProcesoNombre').value.trim();
        const cuentaObjeto = document.getElementById('adminProcesoCuentaObjeto').value.trim();
        const cuentaAuxiliar = document.getElementById('adminProcesoCuentaAuxiliar').value.trim();
        const estado = document.getElementById('adminProcesoEstado').value;

        if (!nombre || !cuentaObjeto || !cuentaAuxiliar) {
            showNotification('Por favor complete todos los campos requeridos', 'error');
            return;
        }

        if (id) {
            const proceso = DataManager.procesos.find(p => p.id === id);
            if (proceso) {
                proceso.nombre = nombre;
                proceso.cuentaObjeto = cuentaObjeto;
                proceso.cuentaAuxiliar = cuentaAuxiliar;
                proceso.estado = estado;
            }
        } else {
            const newId = DataManager.procesos.length > 0 ? Math.max(...DataManager.procesos.map(p => p.id)) + 1 : 1;
            DataManager.procesos.push({ id: newId, nombre, cuentaObjeto, cuentaAuxiliar, estado });
        }
        DataManager.saveToStorage();
        document.getElementById('adminModal').remove();
        this.loadProcesos();
        showNotification('Proceso guardado exitosamente', 'success');
    },

    deleteProceso(id) {
        if (confirm('¿Está seguro de eliminar este proceso?')) {
            DataManager.procesos = DataManager.procesos.filter(p => p.id !== id);
            DataManager.saveToStorage();
            this.loadProcesos();
            showNotification('Proceso eliminado', 'success');
        }
    },

    editProceso(id) {
        this.showModalProceso(id);
    },

    // Usuarios CRUD
    showModalUsuario(id = null) {
        const usuario = id ? DataManager.usuarios.find(u => u.id === id) : null;
        const roles = ['Administrador', 'Solicitante', 'Jefe RRHH', 'Gerente RRHH', 'Finanzas', 'Informado'];
        const rolesOptions = roles.map(rol => 
            `<option value="${rol}" ${usuario && usuario.rol === rol ? 'selected' : ''}>${rol}</option>`
        ).join('');

        const modal = `
            <div id="adminModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                    <div class="bg-gradient-to-r from-purple-heart to-shakespeare text-white p-6 rounded-t-2xl">
                        <h3 class="text-xl font-bold">${usuario ? 'Editar' : 'Nuevo'} Usuario</h3>
                    </div>
                    <div class="p-6">
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Nombre Completo <span class="text-red-500">*</span></label>
                            <input type="text" id="adminUsuarioNombre" value="${usuario ? usuario.nombre : ''}" class="form-input" required>
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Usuario <span class="text-red-500">*</span></label>
                            <input type="text" id="adminUsuarioUsername" value="${usuario ? usuario.username : ''}" class="form-input" required ${usuario ? 'readonly' : ''}>
                            ${usuario ? '<p class="text-xs text-gray-500 mt-1">El nombre de usuario no se puede modificar</p>' : ''}
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Contraseña ${usuario ? '' : '<span class="text-red-500">*</span>'}</label>
                            <input type="password" id="adminUsuarioPassword" value="" class="form-input" ${usuario ? '' : 'required'} placeholder="${usuario ? 'Deje en blanco para mantener la contraseña actual' : ''}">
                            ${usuario ? '<p class="text-xs text-gray-500 mt-1">Deje en blanco para mantener la contraseña actual</p>' : ''}
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Email <span class="text-red-500">*</span></label>
                            <input type="email" id="adminUsuarioEmail" value="${usuario ? usuario.email : ''}" class="form-input" required>
                        </div>
                        <div class="mb-4">
                            <label class="block text-gray-700 font-semibold mb-2">Rol <span class="text-red-500">*</span></label>
                            <select id="adminUsuarioRol" class="form-select" required>
                                ${rolesOptions}
                            </select>
                        </div>
                    </div>
                    <div class="p-6 bg-gray-50 rounded-b-2xl flex justify-end space-x-3">
                        <button onclick="document.getElementById('adminModal').remove()" class="btn-secondary">Cancelar</button>
                        <button onclick="Admin.saveUsuario(${id || 'null'})" class="btn-primary">Guardar</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modal);
    },

    saveUsuario(id) {
        const nombre = document.getElementById('adminUsuarioNombre').value.trim();
        const username = document.getElementById('adminUsuarioUsername').value.trim();
        const password = document.getElementById('adminUsuarioPassword').value.trim();
        const email = document.getElementById('adminUsuarioEmail').value.trim();
        const rol = document.getElementById('adminUsuarioRol').value;

        if (!nombre || !username || !email || !rol) {
            showNotification('Por favor complete todos los campos requeridos', 'error');
            return;
        }

        // Validar que el username no esté duplicado (solo para nuevos usuarios)
        if (!id) {
            const existeUsuario = DataManager.usuarios.find(u => u.username === username);
            if (existeUsuario) {
                showNotification('El nombre de usuario ya existe', 'error');
                return;
            }
            if (!password) {
                showNotification('Debe ingresar una contraseña para el nuevo usuario', 'error');
                return;
            }
        } else {
            // Al editar, validar que el username no esté duplicado con otro usuario
            const existeUsuario = DataManager.usuarios.find(u => u.username === username && u.id !== id);
            if (existeUsuario) {
                showNotification('El nombre de usuario ya está en uso por otro usuario', 'error');
                return;
            }
        }

        if (id) {
            const usuario = DataManager.usuarios.find(u => u.id === id);
            if (usuario) {
                usuario.nombre = nombre;
                usuario.email = email;
                usuario.rol = rol;
                // Solo actualizar contraseña si se ingresó una nueva
                if (password) {
                    usuario.password = password;
                }
            }
        } else {
            const newId = DataManager.usuarios.length > 0 ? Math.max(...DataManager.usuarios.map(u => u.id)) + 1 : 1;
            DataManager.usuarios.push({ 
                id: newId, 
                nombre, 
                username, 
                password, 
                email, 
                rol 
            });
        }
        DataManager.saveToStorage();
        document.getElementById('adminModal').remove();
        this.loadUsuarios();
        showNotification('Usuario guardado exitosamente', 'success');
    },

    deleteUsuario(id) {
        const usuario = DataManager.usuarios.find(u => u.id === id);
        if (!usuario) return;

        // No permitir eliminar al usuario actual
        if (currentUser && currentUser.id === id) {
            showNotification('No puede eliminar su propio usuario', 'error');
            return;
        }

        if (confirm(`¿Está seguro de eliminar al usuario "${usuario.nombre}"?`)) {
            DataManager.usuarios = DataManager.usuarios.filter(u => u.id !== id);
            DataManager.saveToStorage();
            this.loadUsuarios();
            showNotification('Usuario eliminado', 'success');
        }
    },

    editUsuario(id) {
        this.showModalUsuario(id);
    }
};

