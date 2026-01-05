// Validation Module - Form validation utilities
const Validation = {
    errors: {},

    /**
     * Validate Chilean RUT format and check digit
     * @param {string} rut - RUT in format XX.XXX.XXX-X or XXXXXXXX-X
     * @returns {boolean} - True if valid
     */
    validateRUT(rut) {
        if (!rut) return false;

        // Remove dots and hyphens
        const cleanRut = rut.replace(/\./g, '').replace(/-/g, '');

        // Check format (7-8 digits + 1 check digit)
        if (cleanRut.length < 8 || cleanRut.length > 9) return false;

        const body = cleanRut.slice(0, -1);
        const checkDigit = cleanRut.slice(-1).toUpperCase();

        // Validate body is numeric
        if (!/^\d+$/.test(body)) return false;

        // Calculate check digit
        let sum = 0;
        let multiplier = 2;

        for (let i = body.length - 1; i >= 0; i--) {
            sum += parseInt(body[i]) * multiplier;
            multiplier = multiplier === 7 ? 2 : multiplier + 1;
        }

        const expectedCheckDigit = 11 - (sum % 11);
        let calculatedCheckDigit;

        if (expectedCheckDigit === 11) {
            calculatedCheckDigit = '0';
        } else if (expectedCheckDigit === 10) {
            calculatedCheckDigit = 'K';
        } else {
            calculatedCheckDigit = expectedCheckDigit.toString();
        }

        return checkDigit === calculatedCheckDigit;
    },

    /**
     * Format RUT with dots and hyphen
     * @param {string} rut - RUT without format
     * @returns {string} - Formatted RUT
     */
    formatRUT(rut) {
        const cleanRut = rut.replace(/\./g, '').replace(/-/g, '');
        const body = cleanRut.slice(0, -1);
        const checkDigit = cleanRut.slice(-1);

        // Add dots every 3 digits from right to left
        const formattedBody = body.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

        return `${formattedBody}-${checkDigit}`;
    },

    /**
     * Validate amount is positive and not empty
     * @param {string|number} monto - Amount to validate
     * @returns {boolean} - True if valid
     */
    validateMonto(monto) {
        if (!monto || monto === '') return false;

        // Clean formatted amount (remove currency symbols and thousands separators)
        const cleanMonto = typeof monto === 'string'
            ? monto.replace(/[^\d]/g, '')
            : monto.toString();

        const amount = parseInt(cleanMonto, 10);

        return !isNaN(amount) && amount > 0;
    },

    /**
     * Validate that payment date is not before process date
     * @param {string} fechaProceso - Process date (YYYY-MM-DD)
     * @param {string} fechaPago - Payment date (YYYY-MM-DD)
     * @returns {boolean} - True if valid
     */
    validateFechas(fechaProceso, fechaPago) {
        if (!fechaProceso || !fechaPago) return false;

        const proceso = new Date(fechaProceso);
        const pago = new Date(fechaPago);

        return pago >= proceso;
    },

    /**
     * Validate required field is not empty
     * @param {string} value - Field value
     * @returns {boolean} - True if valid
     */
    validateRequired(value) {
        return value !== null && value !== undefined && value.toString().trim() !== '';
    },

    /**
     * Show error message for a specific field
     * @param {string} fieldId - Field ID
     * @param {string} message - Error message
     */
    showFieldError(fieldId, message) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        // Store error
        this.errors[fieldId] = message;

        // Add error styling
        field.classList.add('border-red-500', 'border-2');
        field.classList.remove('border-gray-200');

        // Remove existing error message
        this.clearFieldErrorMessage(fieldId);

        // Create error message element
        const errorDiv = document.createElement('div');
        errorDiv.id = `error-${fieldId}`;
        errorDiv.className = 'text-red-500 text-sm mt-1 flex items-center';
        errorDiv.innerHTML = `
            <i class="fas fa-exclamation-circle mr-1"></i>
            <span>${message}</span>
        `;

        // Insert after field
        field.parentNode.insertBefore(errorDiv, field.nextSibling);

        // Add shake animation
        field.classList.add('animate-shake');
        setTimeout(() => field.classList.remove('animate-shake'), 500);
    },

    /**
     * Clear error message for a specific field
     * @param {string} fieldId - Field ID
     */
    clearFieldError(fieldId) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        // Remove error from store
        delete this.errors[fieldId];

        // Remove error styling
        field.classList.remove('border-red-500', 'border-2');
        field.classList.add('border-gray-200');

        // Remove error message
        this.clearFieldErrorMessage(fieldId);
    },

    /**
     * Clear error message element
     * @param {string} fieldId - Field ID
     */
    clearFieldErrorMessage(fieldId) {
        const errorDiv = document.getElementById(`error-${fieldId}`);
        if (errorDiv) {
            errorDiv.remove();
        }
    },

    /**
     * Clear all errors
     */
    clearAllErrors() {
        Object.keys(this.errors).forEach(fieldId => {
            this.clearFieldError(fieldId);
        });
        this.errors = {};
    },

    /**
     * Validate entire form for Nueva Solicitud
     * @returns {boolean} - True if form is valid
     */
    validateForm() {
        this.clearAllErrors();
        let isValid = true;

        // Validate Mes de Proceso
        const mesProceso = document.getElementById('mesProceso').value;
        if (!this.validateRequired(mesProceso)) {
            this.showFieldError('mesProceso', 'Debe seleccionar un mes de proceso');
            isValid = false;
        }

        // Validate Fecha de Proceso
        const fechaProceso = document.getElementById('fechaProceso').value;
        if (!this.validateRequired(fechaProceso)) {
            this.showFieldError('fechaProceso', 'Debe ingresar la fecha de proceso');
            isValid = false;
        }

        // Validate Fecha de Pago
        const fechaPago = document.getElementById('fechaPago').value;
        if (!this.validateRequired(fechaPago)) {
            this.showFieldError('fechaPago', 'Debe ingresar la fecha de pago');
            isValid = false;
        } else if (fechaProceso && !this.validateFechas(fechaProceso, fechaPago)) {
            this.showFieldError('fechaPago', 'La fecha de pago no puede ser anterior a la fecha de proceso');
            isValid = false;
        }

        // Validate Empresa
        const empresa = document.getElementById('empresa').value;
        if (!this.validateRequired(empresa)) {
            this.showFieldError('empresa', 'Debe seleccionar una empresa');
            isValid = false;
        }

        // Validate Obra
        const obra = document.getElementById('obra').value;
        if (!this.validateRequired(obra)) {
            this.showFieldError('obra', 'Debe seleccionar una obra');
            isValid = false;
        }

        // Validate Proceso
        const proceso = document.getElementById('proceso').value;
        if (!this.validateRequired(proceso)) {
            this.showFieldError('proceso', 'Debe seleccionar un proceso');
            isValid = false;
        }

        // Validate Monto
        const monto = document.getElementById('monto').value;
        if (!this.validateMonto(monto)) {
            this.showFieldError('monto', 'Debe ingresar un monto válido mayor a cero');
            isValid = false;
        }

        return isValid;
    },

    /**
     * Setup real-time validation for a field
     * @param {string} fieldId - Field ID
     * @param {Function} validator - Validation function
     * @param {string} errorMessage - Error message
     */
    setupRealtimeValidation(fieldId, validator, errorMessage) {
        const field = document.getElementById(fieldId);
        if (!field) return;

        field.addEventListener('blur', () => {
            const value = field.value;
            if (value && !validator(value)) {
                this.showFieldError(fieldId, errorMessage);
            } else if (value) {
                this.clearFieldError(fieldId);
            }
        });

        field.addEventListener('input', () => {
            if (this.errors[fieldId]) {
                this.clearFieldError(fieldId);
            }
        });
    }
};
