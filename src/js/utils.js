import { state } from './state.js';

// ====================================================================
// ══ TOAST SYSTEM ══
// ====================================================================
export function mostrarToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3200);
}

// ====================================================================
// ══ CONFIRMATION MODAL SYSTEM ══
// ====================================================================
export function showConfirm(titulo, msg, extrasHtml, callback) {
  const titleEl = document.getElementById('confirm-titulo');
  const msgEl = document.getElementById('confirm-msg');
  const extrasEl = document.getElementById('confirm-extras');
  const modalEl = document.getElementById('modal-confirmar');
  const confirmBtn = document.getElementById('confirm-btn-si');

  if (titleEl) titleEl.textContent = titulo;
  if (msgEl) msgEl.textContent = msg;
  if (extrasEl) extrasEl.innerHTML = extrasHtml || '';
  
  state.accionPendiente = callback;
  
  if (modalEl) modalEl.classList.add('visible');
  
  // Reset confirmation button text by default
  if (confirmBtn) confirmBtn.textContent = 'Sí, confirmar';
}

export function cerrarModalConfirm() {
  const modalEl = document.getElementById('modal-confirmar');
  if (modalEl) modalEl.classList.remove('visible');
  state.accionPendiente = null;
}

export function ejecutarAccionPendiente() {
  if (typeof state.accionPendiente === 'function') {
    state.accionPendiente();
    state.accionPendiente = null;
  }
}

// ====================================================================
// ══ SEARCH / FILTER HELPERS ══
// ====================================================================
export function filtrarDatos(data, query, campos) {
  if (!query || !query.trim()) return data;
  const q = query.toLowerCase().trim();
  return data.filter(item =>
    campos.some(campo => String(item[campo]).toLowerCase().includes(q))
  );
}

// ====================================================================
// ══ DATE HELPERS ══
// ====================================================================
export function hoyStr() {
  const d = new Date();
  const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  return d.getDate() + ' ' + meses[d.getMonth()] + ' ' + d.getFullYear();
}

export function ahoraStr() {
  const d = new Date();
  return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}
