import { state } from './state.js';
import { CONFIG_ROLES, TITULOS, ACCESO_MODULOS } from './config.js';
import { mostrarToast } from './utils.js';
import { renderStats, renderizarModulo } from './renderers.js';
import { renderCalendario } from './calendar.js';
import { mockDB } from './db.js';

export function irA(mod) {
  // Access control
  if (mod !== 'login' && mod !== 'registro' && state.rolActual && ACCESO_MODULOS[mod] && !ACCESO_MODULOS[mod].includes(state.rolActual)) {
    mostrarToast('🔒 No tienes permiso para acceder a este módulo');
    return;
  }
  if (state.moduloActual !== mod && state.moduloActual !== 'login' && state.moduloActual !== 'registro') {
    state.navHistory.push(state.moduloActual);
  }
  document.querySelectorAll('.modulo').forEach(m => m.classList.remove('visible'));
  const el = document.getElementById('mod-' + mod);
  if (el) el.classList.add('visible');
  
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('activo', n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + mod + "'"));
  });
  
  const titleEl = document.getElementById('topbar-titulo');
  if (titleEl) titleEl.textContent = TITULOS[mod] || mod;
  
  state.moduloActual = mod;
  
  const sb = document.getElementById('sidebar');
  const mn = document.getElementById('main');
  const notiBtn = document.querySelector('.btn-noti');
  
  if (mod === 'login' || mod === 'registro') {
    if (sb) sb.style.display = 'none';
    if (mn) mn.style.marginLeft = '0';
    if (notiBtn) notiBtn.style.display = 'none';
  } else {
    if (sb) sb.style.display = 'flex';
    if (mn) mn.style.marginLeft = window.innerWidth > 900 ? '250px' : '0';
    if (notiBtn) notiBtn.style.display = '';
    setTimeout(() => {
      renderizarModulo(mod);
    }, 50);
  }
  actualizarBotonAtras();
  renderCalendario();
}

export function volverAtras() {
  if (state.navHistory.length > 0) {
    irADirecto(state.navHistory.pop());
  }
}

export function irADirecto(mod) {
  document.querySelectorAll('.modulo').forEach(m => m.classList.remove('visible'));
  const el = document.getElementById('mod-' + mod);
  if (el) el.classList.add('visible');
  
  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('activo', n.getAttribute('onclick') && n.getAttribute('onclick').includes("'" + mod + "'"));
  });
  
  const titleEl = document.getElementById('topbar-titulo');
  if (titleEl) titleEl.textContent = TITULOS[mod] || mod;
  
  state.moduloActual = mod;
  
  const sb = document.getElementById('sidebar');
  const mn = document.getElementById('main');
  const notiBtn = document.querySelector('.btn-noti');
  
  if (mod === 'login' || mod === 'registro') {
    if (sb) sb.style.display = 'none';
    if (mn) mn.style.marginLeft = '0';
    if (notiBtn) notiBtn.style.display = 'none';
  } else {
    if (sb) sb.style.display = 'flex';
    if (mn) mn.style.marginLeft = window.innerWidth > 900 ? '250px' : '0';
    if (notiBtn) notiBtn.style.display = '';
    setTimeout(() => {
      renderizarModulo(mod);
    }, 50);
  }
  actualizarBotonAtras();
  renderCalendario();
}

export function actualizarBotonAtras() {
  document.querySelectorAll('.btn-atras').forEach(b => {
    b.style.display = state.navHistory.length > 0 && state.moduloActual !== 'login' && state.moduloActual !== 'registro' ? 'flex' : 'none';
  });
}

export function aplicarRol(rol, nombreCompleto) {
  state.rolActual = rol;
  const cfg = CONFIG_ROLES[rol];
  const mapa = { 'Paciente': '', 'Médico': 'rol-medico', 'Administrativo': 'rol-administrativo', 'Gerente': 'rol-administrativo' };
  document.body.className = mapa[rol] || '';

  const inis = { 'Paciente': 'PA', 'Médico': 'DR', 'Administrativo': 'AD', 'Gerente': 'GE' };
  const nombres = { 
    'Paciente': (nombreCompleto || 'Paciente Demo'), 
    'Médico': (nombreCompleto || 'Dr. Demo García'), 
    'Administrativo': (nombreCompleto || 'Admin Demo'),
    'Gerente': (nombreCompleto || 'Gerente General')
  };

  // Sidebar elements updates
  const sbAvatar = document.getElementById('sb-avatar');
  const sbNombre = document.getElementById('sb-nombre');
  const sbRol = document.getElementById('sb-rol');
  const topAvatar = document.getElementById('top-avatar');
  const rolPill = document.getElementById('rol-pill');

  if (sbAvatar) sbAvatar.textContent = inis[rol];
  if (sbNombre) sbNombre.textContent = nombres[rol];
  if (sbRol) sbRol.textContent = rol === 'Gerente' ? 'Gerente' : rol;
  if (topAvatar) topAvatar.textContent = inis[rol];
  if (rolPill) rolPill.textContent = rol === 'Gerente' ? 'Gerente' : rol;

  // Welcome banner elements updates
  const h = new Date().getHours();
  let saludo = 'Buenos días';
  if (h >= 12 && h < 18) saludo = 'Buenas tardes';
  else if (h >= 18) saludo = 'Buenas noches';
  
  const wEl = document.getElementById('welcome-saludo');
  if (wEl) wEl.innerHTML = `¡${saludo}! <span id="welcome-nombre">${nombres[rol]}</span>`;
  
  const wSub = document.getElementById('welcome-sub');
  if (wSub) wSub.innerHTML = `Has iniciado sesión como <strong id="welcome-rol-txt">${rol === 'Gerente' ? 'Gerente' : rol}</strong> — Tema de color adaptado automáticamente.`;
  
  const wAv = document.getElementById('welcome-avatar');
  if (wAv) wAv.textContent = inis[rol];

  // Generar nav menu items
  const nav = document.getElementById('nav-menu');
  if (nav) {
    let html = '';
    cfg.nav.forEach(sec => {
      html += `<div class="nav-label">${sec.label}</div>`;
      sec.items.forEach(item => {
        let badge = '';
        if (item.id === 'notificaciones') {
          const noLeidas = mockDB.notifications.filter(n => !n.leida).length;
          badge = noLeidas > 0 ? `<span class="nav-badge" id="sb-badge-noti">${noLeidas}</span>` : '';
        } else {
          badge = item.badge ? `<span class="nav-badge">${item.badge}</span>` : '';
        }
        html += `<div class="nav-item" onclick="irA('${item.id}')">${item.icon} ${item.texto}${badge}</div>`;
      });
    });
    html += `<div class="nav-item" onclick="irA('login')" style="margin-top:8px;">🚪 Cerrar sesión</div>`;
    nav.innerHTML = html;
  }

  renderStats(cfg.stats);
}

export function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  if (sb) sb.classList.toggle('abierto');
}

export function checkResponsive() {
  const btn = document.getElementById('btn-menu');
  if (!btn) return;
  if (window.innerWidth <= 900) {
    btn.style.display = 'block';
    if (state.moduloActual !== 'login' && state.moduloActual !== 'registro') {
      const mn = document.getElementById('main');
      if (mn) mn.style.marginLeft = '0';
    }
  } else {
    btn.style.display = 'none';
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('abierto');
    if (state.moduloActual !== 'login' && state.moduloActual !== 'registro') {
      const mn = document.getElementById('main');
      if (mn) mn.style.marginLeft = '250px';
    }
  }
}
