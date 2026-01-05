// Data Manager - Handle all data operations and localStorage
const DataManager = {
    solicitudes: [],
    empresas: [],
    obras: [],
    procesos: [],
    usuarios: [],
    logs: [],

    initialize() {
        // Initialize with default data if not exists
        if (!localStorage.getItem('usuarios')) {
            this.usuarios = [
                { id: 1, username: 'admin', password: 'admin', nombre: 'Administrador Sistema', email: 'admin@aura.cl', rol: 'Administrador' },
                { id: 2, username: 'solicitante', password: '123', nombre: 'Juan Pérez', email: 'juan@aura.cl', rol: 'Solicitante' },
                { id: 3, username: 'jefe', password: '123', nombre: 'María González', email: 'maria@aura.cl', rol: 'Jefe RRHH' },
                { id: 4, username: 'gerente', password: '123', nombre: 'Carlos Rodríguez', email: 'carlos@aura.cl', rol: 'Gerente RRHH' },
                { id: 5, username: 'finanzas', password: '123', nombre: 'Ana Martínez', email: 'ana@aura.cl', rol: 'Finanzas' },
                { id: 6, username: 'informado', password: '123', nombre: 'Luis Torres', email: 'luis@aura.cl', rol: 'Informado' }
            ];
            localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
        }

        if (!localStorage.getItem('empresas')) {
            this.empresas = [
                { id: 1, nombre: 'AURA INGENIERIA S.A.', codigo: '9301000', rut: '78.119.320-8' },
                { id: 2, nombre: 'CONSTRUCTORA ABC', codigo: '9302000', rut: '76.123.456-7' }
            ];
            localStorage.setItem('empresas', JSON.stringify(this.empresas));
        }

        if (!localStorage.getItem('obras')) {
            this.obras = [
                { id: 1, nombre: 'UMA', auxiliar: '0010', estado: 'Activo' },
                { id: 2, nombre: 'OBRA 200', auxiliar: '0200', estado: 'Activo' },
                { id: 3, nombre: 'PROYECTO CENTRAL', auxiliar: '0300', estado: 'Activo' }
            ];
            localStorage.setItem('obras', JSON.stringify(this.obras));
        }

        if (!localStorage.getItem('procesos')) {
            this.procesos = [
                { id: 1, nombre: 'REMUNERACIONES', cuentaObjeto: '211310', cuentaAuxiliar: '0010', estado: 'Activo' },
                { id: 2, nombre: 'HONORARIOS', cuentaObjeto: '211320', cuentaAuxiliar: '0020', estado: 'Activo' },
                { id: 3, nombre: 'SERVICIOS', cuentaObjeto: '211330', cuentaAuxiliar: '0030', estado: 'Activo' }
            ];
            localStorage.setItem('procesos', JSON.stringify(this.procesos));
        }

        if (!localStorage.getItem('solicitudes')) {
            this.solicitudes = [];
            localStorage.setItem('solicitudes', JSON.stringify(this.solicitudes));
        }

        if (!localStorage.getItem('logs')) {
            this.logs = [];
            localStorage.setItem('logs', JSON.stringify(this.logs));
        }

        this.loadFromStorage();
    },

    loadFromStorage() {
        this.usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];
        this.empresas = JSON.parse(localStorage.getItem('empresas')) || [];
        this.obras = JSON.parse(localStorage.getItem('obras')) || [];
        this.procesos = JSON.parse(localStorage.getItem('procesos')) || [];
        this.solicitudes = JSON.parse(localStorage.getItem('solicitudes')) || [];
        this.logs = JSON.parse(localStorage.getItem('logs')) || [];
    },

    saveToStorage() {
        localStorage.setItem('usuarios', JSON.stringify(this.usuarios));
        localStorage.setItem('empresas', JSON.stringify(this.empresas));
        localStorage.setItem('obras', JSON.stringify(this.obras));
        localStorage.setItem('procesos', JSON.stringify(this.procesos));
        localStorage.setItem('solicitudes', JSON.stringify(this.solicitudes));
        localStorage.setItem('logs', JSON.stringify(this.logs));
    },

    addLog(accion, tipo, detalles) {
        const currentUser = JSON.parse(sessionStorage.getItem('currentUser'));
        const log = {
            id: this.logs.length + 1,
            fecha: new Date().toISOString(),
            usuario: currentUser ? currentUser.nombre : 'Sistema',
            accion: accion,
            tipo: tipo,
            detalles: detalles
        };
        this.logs.push(log);
        this.saveToStorage();
    },

    // CRUD Operations
    getSolicitudById(id) {
        return this.solicitudes.find(s => s.id === id);
    },

    addSolicitud(solicitud) {
        solicitud.id = this.solicitudes.length + 1;
        solicitud.fechaCreacion = new Date().toISOString();
        this.solicitudes.push(solicitud);
        this.saveToStorage();
        return solicitud;
    },

    updateSolicitud(id, updates) {
        const solicitud = this.getSolicitudById(id);
        if (solicitud) {
            Object.assign(solicitud, updates);
            this.saveToStorage();
        }
        return solicitud;
    },

    // Similar CRUD for empresas, obras, procesos, usuarios...
    getEmpresaById(id) {
        return this.empresas.find(e => e.id == id);
    },

    getObraById(id) {
        return this.obras.find(o => o.id == id);
    },

    getProcesoById(id) {
        return this.procesos.find(p => p.id == id);
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    DataManager.initialize();
}

