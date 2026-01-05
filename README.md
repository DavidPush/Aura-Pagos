Sistema AURA - Gestión de Pagos

Sistema web para la digitalización y automatización del proceso de solicitud, aprobación y registro de pagos a Finanzas.

Estructura del Proyecto

aura-sistema/

index.html (Página de login)

dashboard.html (Dashboard principal)

css/

styles.css (Estilos personalizados)

js/

app.js (Lógica principal)

data.js (Manejo de datos)

forms.js (Formularios)

workflow.js (Workflow de aprobación)

admin.js (Administración)

reports.js (Reportes)

utils.js (Utilidades)

README.md

Tecnologías

Tailwind CSS (Framework CSS)

Font Awesome (Iconos)

SheetJS (XLSX) (Exportación Excel)

LocalStorage (Persistencia de datos)

Colores del Sistema

Purple Heart: #5937b6 (Principal)

Casablanca: #f6bd45 (Acento)

Shakespeare: #46cacd (Complementario)

Usuarios de Prueba

admin/admin (Administrador)

solicitante/123 (Solicitante)

jefe/123 (Jefe RRHH)

gerente/123 (Gerente RRHH)

finanzas/123 (Finanzas)

Funcionalidades Principales

Workflow de Aprobación (3 etapas)
Jefe RRHH → Gerente RRHH → Finanzas
Incluye aprobación, rechazo y devolución de solicitudes.

Generación Automática de Códigos
UNE (Código Empresa + Auxiliar Obra)
Cuenta Objeto y Cuenta Auxiliar
Glosa automática

Exportación a Excel
Comprobantes contables
Reportes completos
Reportes mensuales
Reportes de pagos

Sistema de Logs
Auditoría de todas las acciones
Historial de solicitudes

Reportes y Analíticas
Estadísticas en tiempo real
Resumen de solicitudes
Exportación de datos

Administración de Tablas Maestras
CRUD de Empresas
CRUD de Obras
CRUD de Procesos
CRUD de Usuarios

Instalación

Clonar o descargar el proyecto.

Abrir el archivo index.html en un navegador moderno.

Iniciar sesión con alguno de los usuarios de prueba.

Uso

Crear una Solicitud:

Iniciar sesión como Solicitante o Administrador.

Entrar a “Nueva Solicitud”.

Completar el formulario con mes, fechas, empresa, obra y proceso.

El sistema genera automáticamente UNE, cuentas y glosa.

Ingresar monto, observaciones y adjuntar PDF si es necesario.

Enviar la solicitud.

Aprobar Solicitudes:

Iniciar sesión como Jefe RRHH, Gerente RRHH o Finanzas.

Ir a “Aprobaciones” o “Finanzas”.

Revisar solicitudes pendientes.

Aprobar, rechazar o devolver con comentarios.

Marcar como Pagado:

En “Finanzas”, buscar solicitudes aprobadas.

Seleccionar “Marcar Pagado”.

Se generará automáticamente el comprobante contable en Excel.

Generar Reportes:

Iniciar sesión como Administrador.

Ir a “Reportes”.

Elegir el tipo de reporte.

El archivo Excel se descargará automáticamente.

Licencia

Propietario: AURA Ingeniería S.A.
