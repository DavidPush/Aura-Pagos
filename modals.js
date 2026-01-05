// Modals Module - Custom modal system to replace native alerts and confirms
const Modals = {
    currentModal: null,
    modalQueue: [],

    /**
     * Show confirmation modal (replaces confirm())
     * @param {string} title - Modal title
     * @param {string} message - Modal message
     * @param {Function} onConfirm - Callback when confirmed
     * @param {Function} onCancel - Callback when cancelled (optional)
     */
    showConfirm(title, message, onConfirm, onCancel = null) {
        const modalHtml = `
            <div id="customModal" class="modal-overlay">
                <div class="modal-container modal-confirm">
                    <div class="modal-header">
                        <h3 class="modal-title">
                            <i class="fas fa-question-circle mr-2"></i>${title}
                        </h3>
                    </div>
                    <div class="modal-body">
                        <p class="modal-message">${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button id="modalCancelBtn" class="btn-secondary">
                            <i class="fas fa-times mr-2"></i>Cancelar
                        </button>
                        <button id="modalConfirmBtn" class="btn-primary">
                            <i class="fas fa-check mr-2"></i>Confirmar
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.show(modalHtml, () => {
            const confirmBtn = document.getElementById('modalConfirmBtn');
            const cancelBtn = document.getElementById('modalCancelBtn');

            confirmBtn.addEventListener('click', () => {
                this.close();
                if (onConfirm) onConfirm();
            });

            cancelBtn.addEventListener('click', () => {
                this.close();
                if (onCancel) onCancel();
            });
        });
    },

    /**
     * Show alert modal (replaces alert())
     * @param {string} message - Alert message
     * @param {string} type - Alert type: 'success', 'error', 'warning', 'info'
     */
    showAlert(message, type = 'info') {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const colors = {
            success: 'text-green-600',
            error: 'text-red-600',
            warning: 'text-yellow-600',
            info: 'text-blue-600'
        };

        const titles = {
            success: 'Éxito',
            error: 'Error',
            warning: 'Advertencia',
            info: 'Información'
        };

        const modalHtml = `
            <div id="customModal" class="modal-overlay">
                <div class="modal-container modal-alert modal-${type}">
                    <div class="modal-header">
                        <h3 class="modal-title ${colors[type]}">
                            <i class="fas ${icons[type]} mr-2"></i>${titles[type]}
                        </h3>
                    </div>
                    <div class="modal-body">
                        <p class="modal-message">${message}</p>
                    </div>
                    <div class="modal-footer">
                        <button id="modalOkBtn" class="btn-primary">
                            <i class="fas fa-check mr-2"></i>Aceptar
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.show(modalHtml, () => {
            const okBtn = document.getElementById('modalOkBtn');
            okBtn.addEventListener('click', () => this.close());
        });
    },

    /**
     * Show error modal with details
     * @param {string} message - Error message
     * @param {string} details - Error details (optional)
     */
    showError(message, details = null) {
        const detailsHtml = details ? `
            <div class="mt-4 p-4 bg-gray-100 rounded-lg">
                <p class="text-sm font-semibold text-gray-700 mb-2">Detalles técnicos:</p>
                <pre class="text-xs text-gray-600 overflow-x-auto">${details}</pre>
            </div>
        ` : '';

        const modalHtml = `
            <div id="customModal" class="modal-overlay">
                <div class="modal-container modal-error">
                    <div class="modal-header bg-red-600">
                        <h3 class="modal-title text-white">
                            <i class="fas fa-exclamation-circle mr-2"></i>Error
                        </h3>
                    </div>
                    <div class="modal-body">
                        <p class="modal-message text-red-700">${message}</p>
                        ${detailsHtml}
                    </div>
                    <div class="modal-footer">
                        <button id="modalOkBtn" class="btn-primary bg-red-600 hover:bg-red-700">
                            <i class="fas fa-times mr-2"></i>Cerrar
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.show(modalHtml, () => {
            const okBtn = document.getElementById('modalOkBtn');
            okBtn.addEventListener('click', () => this.close());
        });
    },

    /**
     * Show modal HTML
     * @param {string} html - Modal HTML
     * @param {Function} callback - Callback after modal is shown
     */
    show(html, callback = null) {
        // If there's already a modal, queue this one
        if (this.currentModal) {
            this.modalQueue.push({ html, callback });
            return;
        }

        // Insert modal into DOM
        document.body.insertAdjacentHTML('beforeend', html);
        this.currentModal = document.getElementById('customModal');

        // Trigger animation
        setTimeout(() => {
            this.currentModal.classList.add('modal-show');
        }, 10);

        // Setup close on overlay click
        this.currentModal.addEventListener('click', (e) => {
            if (e.target === this.currentModal) {
                this.close();
            }
        });

        // Setup ESC key to close
        const escHandler = (e) => {
            if (e.key === 'Escape') {
                this.close();
                document.removeEventListener('keydown', escHandler);
            }
        };
        document.addEventListener('keydown', escHandler);

        // Execute callback
        if (callback) callback();
    },

    /**
     * Close current modal
     */
    close() {
        if (!this.currentModal) return;

        // Trigger exit animation
        this.currentModal.classList.remove('modal-show');

        // Remove from DOM after animation
        setTimeout(() => {
            if (this.currentModal) {
                this.currentModal.remove();
                this.currentModal = null;

                // Show next modal in queue if any
                if (this.modalQueue.length > 0) {
                    const next = this.modalQueue.shift();
                    this.show(next.html, next.callback);
                }
            }
        }, 300);
    },

    /**
     * Close all modals and clear queue
     */
    closeAll() {
        this.modalQueue = [];
        this.close();
    }
};
