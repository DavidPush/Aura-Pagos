// Utility Functions

function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');

    const iconMap = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };

    const colorMap = {
        'success': 'bg-green-500',
        'error': 'bg-red-500',
        'warning': 'bg-yellow-500',
        'info': 'bg-blue-500'
    };

    const notification = document.createElement('div');
    notification.className = `notification ${colorMap[type]} text-white px-6 py-4 rounded-xl shadow-lg mb-4 flex items-center space-x-3`;
    notification.innerHTML = `
        <i class="fas fa-${iconMap[type]} text-xl"></i>
        <span class="flex-1">${message}</span>
        <button onclick="this.parentElement.remove()" class="text-white hover:text-gray-200">
            <i class="fas fa-times"></i>
        </button>
    `;

    container.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 5000);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP'
    }).format(amount);
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('es-CL');
}

function formatDateTime(dateString) {
    return new Date(dateString).toLocaleString('es-CL');
}

function getBadgeClass(estado) {
    const map = {
        'Pendiente': 'badge-pending',
        'Aprobado': 'badge-approved',
        'Rechazado': 'badge-rejected',
        'Pagado': 'badge-paid'
    };
    return map[estado] || 'badge-pending';
}

function downloadExcel(data, filename) {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, 'Datos');
    XLSX.writeFile(wb, filename);
}

