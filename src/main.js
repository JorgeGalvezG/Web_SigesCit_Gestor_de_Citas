// ====================================================================
// ══ APP ENTRY POINT (VITE) ══
// ====================================================================

// 1. CSS Stylesheets Import
import './css/base.css';
import './css/sidebar.css';
import './css/topbar.css';
import './css/cards.css';
import './css/tables.css';
import './css/calendar.css';
import './css/modules.css';
import './css/modals.css';

// 2. HTML Components/Modules Imports (Raw text)
import loginHtml from './modules/login.html?raw';
import registroHtml from './modules/registro.html?raw';
import dashboardHtml from './modules/dashboard.html?raw';
import agendarHtml from './modules/agendar.html?raw';
import misCitasHtml from './modules/mis-citas.html?raw';
import historialHtml from './modules/historial.html?raw';
import notificacionesHtml from './modules/notificaciones.html?raw';
import eficienciaHtml from './modules/eficiencia.html?raw';
import pacientesHtml from './modules/pacientes.html?raw';
import seguridadHtml from './modules/seguridad.html?raw';
import agendaMedicoHtml from './modules/agenda-medico.html?raw';
import diagnosticoHtml from './modules/diagnostico.html?raw';
import recordatoriosHtml from './modules/recordatorios.html?raw';
import modalsHtml from './modules/modals.html?raw';

// 3. Inject Component HTML into the DOM Shell
document.getElementById('modules-container').innerHTML = `
  ${loginHtml}
  ${registroHtml}
  ${dashboardHtml}
  ${agendarHtml}
  ${misCitasHtml}
  ${historialHtml}
  ${notificacionesHtml}
  ${eficienciaHtml}
  ${pacientesHtml}
  ${seguridadHtml}
  ${agendaMedicoHtml}
  ${diagnosticoHtml}
  ${recordatoriosHtml}
`;

document.getElementById('modals-container').innerHTML = modalsHtml;

// 4. Import JS App Logics
import { state } from './js/state.js';
import { 
  mostrarToast, 
  showConfirm, 
  cerrarModalConfirm, 
  ejecutarAccionPendiente 
} from './js/utils.js';
import { 
  irA, 
  volverAtras, 
  toggleSidebar, 
  checkResponsive, 
  aplicarRol as baseAplicarRol 
} from './js/navigation.js';
import { cambiarMes } from './js/calendar.js';
import { 
  marcarTodasLeidas, 
  mostrarDetalleHistorial, 
  mostrarFichaPaciente, 
  abrirModalReprogramar,
  renderizarDashboardCitas,
  renderizarMedicos,
  renderizarLogsAccesos,
  renderizarUsuarios
} from './js/renderers.js';
import { 
  iniciarSesion, 
  validar2FA, 
  cancelar2FA, 
  cerrarBienvenida, 
  registrarCuenta, 
  selHorario, 
  selMedico, 
  simularEnvioRecordatorios, 
  simularLiberarEspacios, 
  simularAlertarMedicosCancelaciones, 
  guardarAtencionMedica,
  inicializarEventos,
  cerrarModalRegistro,
  cerrarModal,
  abrirModal,
  previewRol
} from './js/events.js';
import { toggleEstadoUsuario } from './js/db.js';

// 5. Expose Navigation and Event Logics to the global window object (HTML click bridge)
window.irA = irA;
window.volverAtras = volverAtras;
window.toggleSidebar = toggleSidebar;
window.iniciarSesion = iniciarSesion;
window.validar2FA = validar2FA;
window.cancelar2FA = cancelar2FA;
window.cerrarBienvenida = cerrarBienvenida;
window.registrarCuenta = registrarCuenta;
window.selHorario = selHorario;
window.selMedico = selMedico;
window.simularEnvioRecordatorios = simularEnvioRecordatorios;
window.simularLiberarEspacios = simularLiberarEspacios;
window.simularAlertarMedicosCancelaciones = simularAlertarMedicosCancelaciones;
window.guardarAtencionMedica = guardarAtencionMedica;
window.cambiarMes = cambiarMes;
window.mostrarToast = mostrarToast;
window.showConfirm = showConfirm;
window.cerrarModalConfirm = cerrarModalConfirm;
window.ejecutarAccionPendiente = ejecutarAccionPendiente;
window.marcarTodasLeidas = marcarTodasLeidas;
window.mostrarDetalleHistorial = mostrarDetalleHistorial;
window.mostrarFichaPaciente = mostrarFichaPaciente;
window.abrirModalReprogramar = abrirModalReprogramar;
window.cerrarModalRegistro = cerrarModalRegistro;
window.cerrarModal = cerrarModal;
window.abrirModal = abrirModal;
window.previewRol = previewRol;
window.toggleEstadoUsuario = toggleEstadoUsuario;
window.renderizarUsuarios = renderizarUsuarios;

// 6. Extend aplicarRol to trigger initial renders
const aplicarRol = function(rol, nombre) {
  baseAplicarRol(rol, nombre);
  setTimeout(() => {
    renderizarDashboardCitas();
    renderizarMedicos();
  }, 100);
};
window.aplicarRol = aplicarRol;

// 7. Initial App Setup
document.addEventListener('DOMContentLoaded', () => {
  // Set up topbar date
  const dateEl = document.getElementById('topbar-fecha');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('es-PE', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  // Setup sidebar responsive listener
  window.addEventListener('resize', checkResponsive);
  
  // Bind topbar menu toggle
  const menuBtn = document.getElementById('btn-menu');
  if (menuBtn) {
    menuBtn.addEventListener('click', toggleSidebar);
  }

  // Bind topbar notification button
  const notiBtn = document.querySelector('.btn-noti');
  if (notiBtn) {
    notiBtn.addEventListener('click', () => irA('notificaciones'));
  }

  // Bind close modal by clicking on overlay backgrounds
  document.querySelectorAll('.modal-overlay').forEach(o => {
    o.addEventListener('click', e => {
      if (e.target === o && o.id !== 'modal-bienvenida' && o.id !== 'modal-registro-exito' && o.id !== 'modal-2fa') {
        cerrarModal();
      }
    });
  });

  // Bind Enter key to validate 2FA modal
  document.addEventListener('keydown', e => {
    const modal2Fa = document.getElementById('modal-2fa');
    if (e.key === 'Enter' && modal2Fa && modal2Fa.classList.contains('visible')) {
      validar2FA();
    }
  });

  // Initialize event handlers
  inicializarEventos();
  
  // Set initial rendering
  renderizarDashboardCitas();
  renderizarMedicos();
  renderizarLogsAccesos();
  
  // Trigger responsive check
  checkResponsive();
  
  // Go to initial view (Login)
  irA('login');
});

// Fallback initialization
setTimeout(() => {
  inicializarEventos();
  renderizarDashboardCitas();
  renderizarMedicos();
  renderizarLogsAccesos();
}, 500);
