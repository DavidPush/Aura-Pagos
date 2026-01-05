// Forms Module - Handle form operations
const Forms = {
    uploadedFiles: [],

    loadFormData() {
        this.loadEmpresas();
        this.loadObras();
        this.loadProcesos();
        this.setupFileUpload();
        this.setupFormSubmit();

        // Set today as default
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('fechaProceso').value = today;

        this.setupCurrencyInput();
    },

    setupCurrencyInput() {
        const montoInput = document.getElementById('monto');

        montoInput.addEventListener('input', (e) => {
            this.formatMontoInput(e);
        });

        // Prevent non-numeric input (except backspace, delete, tab, etc.)
        montoInput.addEventListener('keydown', (e) => {
            const allowedKeys = ['Backspace', 'Delete', 'Tab', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
            if (allowedKeys.includes(e.key)) return;
            if (e.ctrlKey || e.metaKey) return;

            if (!/^\d$/.test(e.key)) {
                e.preventDefault();
            }
        });
    },

    formatMontoInput(e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value === '') {
            e.target.value = '';
            return;
        }

        const number = parseInt(value, 10);
        e.target.value = new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: 'CLP',
            maximumFractionDigits: 0
        }).format(number);
    },

    loadEmpresas() {
        const select = document.getElementById('empresa');
        let html = '<option value="">Seleccione...</option>';
        DataManager.empresas.forEach(e => {
            html += `<option value="${e.id}" data-codigo="${e.codigo}">${e.nombre}</option>`;
        });
        select.innerHTML = html;
    },

    loadObras() {
        const select = document.getElementById('obra');
        let html = '<option value="">Seleccione...</option>';
        DataManager.obras.filter(o => o.estado === 'Activo').forEach(o => {
            html += `<option value="${o.id}" data-auxiliar="${o.auxiliar}">${o.nombre}</option>`;
        });
        select.innerHTML = html;
    },

    loadProcesos() {
        const select = document.getElementById('proceso');
        let html = '<option value="">Seleccione...</option>';
        DataManager.procesos.filter(p => p.estado === 'Activo').forEach(p => {
            html += `<option value="${p.id}" data-objeto="${p.cuentaObjeto}" data-auxiliar="${p.cuentaAuxiliar}">${p.nombre}</option>`;
        });
        select.innerHTML = html;
    },

    calcularUNE() {
        const empresaSelect = document.getElementById('empresa');
        const obraSelect = document.getElementById('obra');

        if (empresaSelect.value && obraSelect.value) {
            const codigoEmpresa = empresaSelect.options[empresaSelect.selectedIndex].dataset.codigo;
            const auxiliarObra = obraSelect.options[obraSelect.selectedIndex].dataset.auxiliar;
            const une = codigoEmpresa + auxiliarObra;
            document.getElementById('une').value = une;
        }
        this.calcularGlosa();
    },

    calcularCuentas() {
        const procesoSelect = document.getElementById('proceso');

        if (procesoSelect.value) {
            const cuentaObjeto = procesoSelect.options[procesoSelect.selectedIndex].dataset.objeto;
            const cuentaAuxiliar = procesoSelect.options[procesoSelect.selectedIndex].dataset.auxiliar;
            document.getElementById('cuentaObjeto').value = cuentaObjeto;
            document.getElementById('cuentaAuxiliar').value = cuentaAuxiliar;
        }
        this.calcularGlosa();
    },

    calcularGlosa() {
        const empresaSelect = document.getElementById('empresa');
        const obraSelect = document.getElementById('obra');
        const procesoSelect = document.getElementById('proceso');
        const mesProceso = document.getElementById('mesProceso').value;

        if (empresaSelect.value && obraSelect.value && procesoSelect.value && mesProceso) {
            const proceso = procesoSelect.options[procesoSelect.selectedIndex].text;
            const obra = obraSelect.options[obraSelect.selectedIndex].text;
            const glosa = `${proceso} ${obra} ${mesProceso.substring(0, 3).toUpperCase()}`;
            document.getElementById('glosa').value = glosa;
        }
    },

    setupFileUpload() {
        const fileUploadArea = document.getElementById('fileUploadArea');
        const fileInput = document.getElementById('documentos');

        fileUploadArea.addEventListener('click', () => fileInput.click());

        fileUploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            fileUploadArea.classList.add('dragover');
        });

        fileUploadArea.addEventListener('dragleave', () => {
            fileUploadArea.classList.remove('dragover');
        });

        fileUploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            fileUploadArea.classList.remove('dragover');
            this.handleFiles(e.dataTransfer.files);
        });

        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });
    },

    handleFiles(files) {
        for (let file of files) {
            if (file.type === 'application/pdf') {
                this.uploadedFiles.push(file);
            }
        }
        this.displayFiles();
    },

    displayFiles() {
        const container = document.getElementById('fileList');
        let html = '';

        if (this.uploadedFiles.length === 0) {
            container.innerHTML = '';
            return;
        }

        this.uploadedFiles.forEach((file, index) => {
            const fileSize = (file.size / 1024).toFixed(2);
            html += `
                <div class="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 hover:shadow-md transition-all">
                    <div class="flex items-center space-x-3">
                        <div class="bg-red-100 p-2 rounded-lg">
                            <i class="fas fa-file-pdf text-red-600 text-xl"></i>
                        </div>
                        <div>
                            <p class="font-semibold text-gray-800 text-sm">${file.name}</p>
                            <p class="text-xs text-gray-500">${fileSize} KB</p>
                        </div>
                    </div>
                    <button type="button" onclick="Forms.removeFile(${index})" 
                        class="text-red-500 hover:text-red-700 hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        });

        container.innerHTML = html;
    },

    removeFile(index) {
        this.uploadedFiles.splice(index, 1);
        this.displayFiles();
    },

    setupFormSubmit() {
        document.getElementById('formSolicitud').addEventListener('submit', (e) => {
            e.preventDefault();
            this.showPreview();
        });
    },

    getFormData() {
        const empresaSelect = document.getElementById('empresa');
        const obraSelect = document.getElementById('obra');
        const procesoSelect = document.getElementById('proceso');

        return {
            solicitanteId: currentUser.id,
            solicitanteNombre: currentUser.nombre,
            mesProceso: document.getElementById('mesProceso').value,
            fechaProceso: document.getElementById('fechaProceso').value,
            fechaPago: document.getElementById('fechaPago').value,
            empresaId: empresaSelect.value,
            empresaNombre: empresaSelect.options[empresaSelect.selectedIndex].text,
            empresaCodigo: empresaSelect.options[empresaSelect.selectedIndex].dataset.codigo,
            obraId: obraSelect.value,
            obraNombre: obraSelect.options[obraSelect.selectedIndex].text,
            obraAuxiliar: obraSelect.options[obraSelect.selectedIndex].dataset.auxiliar,
            procesoId: procesoSelect.value,
            procesoNombre: procesoSelect.options[procesoSelect.selectedIndex].text,
            monto: this.cleanMonto(document.getElementById('monto').value),
            observaciones: document.getElementById('observaciones').value,
            une: document.getElementById('une').value,
            cuentaObjeto: document.getElementById('cuentaObjeto').value,
            cuentaAuxiliar: document.getElementById('cuentaAuxiliar').value,
            glosa: document.getElementById('glosa').value,
            estado: 'Pendiente',
            etapa: 'Jefe RRHH',
            historial: [{
                fecha: new Date().toISOString(),
                usuario: currentUser.nombre,
                accion: 'Solicitud creada'
            }],
            archivos: this.uploadedFiles.map(f => f.name)
        };
    },

    showPreview() {
        // Validate form before showing preview
        if (!Validation.validateForm()) {
            showNotification('Por favor corrija los errores en el formulario', 'error');
            return;
        }

        const data = this.getFormData();

        // Populate Preview Modal
        document.getElementById('previewMes').textContent = data.mesProceso;
        document.getElementById('previewFechaProceso').textContent = formatDate(data.fechaProceso);
        document.getElementById('previewFechaPago').textContent = formatDate(data.fechaPago);
        document.getElementById('previewEmpresa').textContent = data.empresaNombre;
        document.getElementById('previewObra').textContent = data.obraNombre;
        document.getElementById('previewProceso').textContent = data.procesoNombre;
        document.getElementById('previewUne').textContent = data.une;
        document.getElementById('previewObjeto').textContent = data.cuentaObjeto;
        document.getElementById('previewAuxiliar').textContent = data.cuentaAuxiliar;
        document.getElementById('previewMonto').textContent = formatCurrency(data.monto);
        document.getElementById('previewGlosa').textContent = data.glosa;
        document.getElementById('previewObservaciones').textContent = data.observaciones || 'Sin observaciones';

        // Populate Files
        const filesList = document.getElementById('previewArchivos');
        filesList.innerHTML = '';
        if (data.archivos.length > 0) {
            data.archivos.forEach(file => {
                const li = document.createElement('li');
                li.className = 'flex items-center text-gray-700';
                li.innerHTML = `<i class="fas fa-file-pdf text-red-500 mr-2"></i>${file}`;
                filesList.appendChild(li);
            });
        } else {
            filesList.innerHTML = '<li class="text-gray-500 italic">No hay archivos adjuntos</li>';
        }

        // Show Modal
        document.getElementById('previewModal').classList.remove('hidden');
    },

    closePreview() {
        document.getElementById('previewModal').classList.add('hidden');
    },

    confirmSubmission() {
        this.closePreview();
        this.executeSubmission();
    },

    executeSubmission() {
        const nuevaSolicitud = this.getFormData();

        const solicitud = DataManager.addSolicitud(nuevaSolicitud);
        DataManager.addLog(`Solicitud #${solicitud.id} creada`, 'create',
            `Monto: ${formatCurrency(solicitud.monto)}`);

        showNotification('Solicitud creada exitosamente', 'success');
        this.resetForm();
        navigateTo('misSolicitudes');
    },

    cleanMonto(formattedMonto) {
        if (!formattedMonto) return 0;
        // Remove non-numeric characters except for possible decimal point (though CLP usually doesn't have decimals in this context)
        // For CLP with thousands separators as dots, we just remove everything that is not a digit
        return parseInt(formattedMonto.replace(/\D/g, ''), 10) || 0;
    },

    resetForm() {
        document.getElementById('formSolicitud').reset();
        document.getElementById('une').value = '';
        document.getElementById('cuentaObjeto').value = '';
        document.getElementById('cuentaAuxiliar').value = '';
        document.getElementById('glosa').value = '';
        this.uploadedFiles = [];
        this.displayFiles();
    }
};

