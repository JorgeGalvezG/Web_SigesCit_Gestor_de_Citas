import { state } from './state.js';

export const citasDias = [3, 7, 12, 15, 20, 28];

export function renderCalendario() {
  const cont = document.getElementById('cal-dias');
  if (!cont) return;
  const titulo = state.mesActual.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' });
  const tEl = document.getElementById('cal-titulo');
  if (tEl) tEl.textContent = titulo.charAt(0).toUpperCase() + titulo.slice(1);
  cont.innerHTML = '';
  const primer = new Date(state.mesActual.getFullYear(), state.mesActual.getMonth(), 1).getDay();
  const dias = new Date(state.mesActual.getFullYear(), state.mesActual.getMonth() + 1, 0).getDate();
  const h = new Date();
  for (let i = 0; i < primer; i++) {
    const d = document.createElement('div');
    d.className = 'cal-dia otro-mes';
    cont.appendChild(d);
  }
  for (let d = 1; d <= dias; d++) {
    const div = document.createElement('div');
    div.className = 'cal-dia';
    div.textContent = d;
    if (d === h.getDate() && state.mesActual.getMonth() === h.getMonth() && state.mesActual.getFullYear() === h.getFullYear()) {
      div.classList.add('hoy');
    }
    if (citasDias.includes(d)) {
      div.classList.add('tiene-cita');
    }
    if (d === 28 && state.mesActual.getMonth() === 5) {
      div.classList.add('seleccionado');
    }
    div.onclick = () => {
      document.querySelectorAll('.cal-dia').forEach(x => x.classList.remove('seleccionado'));
      div.classList.add('seleccionado');
      const M = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
      const f = document.getElementById('fecha-sel');
      if (f) f.textContent = d + ' ' + M[state.mesActual.getMonth()] + ' ' + state.mesActual.getFullYear();
    };
    cont.appendChild(div);
  }
}

export function cambiarMes(dir) {
  state.mesActual = new Date(state.mesActual.getFullYear(), state.mesActual.getMonth() + dir, 1);
  renderCalendario();
}
