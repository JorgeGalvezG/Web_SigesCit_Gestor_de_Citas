import { state } from './state.js';
import { 
  mockDB, 
  getProximasCitasVencer, 
  reprogramarCitaMock, 
  cancelarCitaMock, 
  confirmarCitaMock, 
  rechazarCitaMock, 
  toggleEstadoUsuario 
} from './db.js';
import { 
  mostrarToast, 
  showConfirm, 
  filtrarDatos, 
  hoyStr, 
  ahoraStr 
} from './utils.js';
import { irA, irADirecto } from './navigation.js';

export function renderStats(stats) {
  const el = document.getElementById('stats-dashboard');
  if (!el) return;
  el.innerHTML = stats.map(s => {
    const sub = s.chip
      ? `<span class="chip ${s.chip}">${s.chipTxt}</span>`
      : `<span style="color:var(--verde);font-size:11px;">${s.sub}</span>`;
    const icon = s.icon ? `<div class="stat-icono">${s.icon}</div>` : '';
    return `<div class="stat-card ${s.cls}">${icon}<div class="lbl">${s.lbl}</div><div class="num">${s.num}</div><div class="sub">${sub}</div></div>`;
  }).join('');
}

export function renderizarModulo(mod) {
  switch(mod) {
    case 'mis-citas': renderizarCitas(); break;
    case 'historial': renderizarHistorial(); break;
    case 'notificaciones': renderizarNotificaciones(); break;
    case 'eficiencia': renderizarEficiencia(); break;
    case 'pacientes': renderizarPacientes(); break;
    case 'seguridad': renderizarUsuarios(); renderizarLogsAccesos(); break;
    case 'agenda-medico': renderizarAgendaMedico(); break;
    case 'recordatorios': renderizarRecordatorios(); break;
    case 'dashboard': renderizarDashboardCitas(); break;
    case 'agendar': renderizarMedicos(); break;
  }
}

// ── Dashboard: Citas próximas ──
export function renderizarDashboardCitas() {
  const tbody = document.getElementById('dashboard-citas-tbody');
  if (!tbody) return;
  const proximas = getProximasCitasVencer();
  const mostrar = proximas.length > 0 ? proximas : mockDB.appointments.filter(c => c.estado !== 'Cancelada').slice(0, 3);
  if (mostrar.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--texto-sec);padding:20px;">No hay citas próximas</td></tr>';
    return;
  }
  tbody.innerHTML = mostrar.map(c => {
    const chips = { Confirmada:'chip-verde', Pendiente:'chip-amarillo', Programada:'chip-azul', Cancelada:'chip-rojo', Reprogramada:'chip-azul', Rechazada:'chip-rojo' };
    return `<tr><td>${c.fecha}</td><td>${c.hora}</td><td>${c.medico}</td><td>${c.especialidad}</td><td><span class="chip ${chips[c.estado]||'chip-gris'}">${c.estado}</span></td>
      <td>${c.estado==='Cancelada'||c.estado==='Rechazada'?'—':
        `<button class="btn-icon" onclick="showConfirm('✏️ Reprogramar cita','¿Reprogramar cita del ${c.fecha} con ${c.medico}?','<div class=\\\'form-group\\\'><label>Nueva fecha</label><input type=\\\'date\\\' id=\\\'rep-fecha\\\' style=\\\'width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;\\\'></div><div class=\\\'form-group\\\'><label>Nuevo horario</label><select id=\\\'rep-hora\\\' style=\\\'width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;\\\'>\\n<option>08:00</option>\\n<option>08:30</option>\\n<option>09:00</option>\\n<option>09:30</option>\\n<option>10:00</option>\\n<option>10:30</option>\\n<option>11:00</option>\\n<option>11:30</option>\\n<option>14:00</option>\\n<option>14:30</option>\\n<option>15:00</option>\\n<option>15:30</option>\\n<option>16:00</option>\\n<option>16:30</option>\\n</select></div>', () => {\\n  const f=document.getElementById('rep-fecha');\\n  const h=document.getElementById('rep-hora');\\n  if(f&&f.value&&h){\\n    reprogramarCitaMock('${c.id}', f.value.split('-').reverse().join('/'), h.value);\\n    renderizarCitas();\\n    renderizarDashboardCitas();\\n    mostrarToast('✅ Cita reprogramada correctamente');\\n  } else mostrarToast('⚠️ Selecciona fecha y hora');\\n})">✏️</button>
         <button class="btn-icon" onclick="showConfirm('⚠️ Cancelar cita','¿Cancelar cita del ${c.fecha} con ${c.medico}?','<div class=\\\'form-group\\\'><label>Motivo</label><select id=\\\'can-motivo\\\' style=\\\'width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;\\\'>\\n<option>Inconveniente personal</option>\\n<option>Mejoría del paciente</option>\\n<option>Emergencia</option>\\n<option>Cambio de médico</option>\\n<option>Otro</option>\\n</select></div>', () => {\\n  const m=document.getElementById('can-motivo');\\n  cancelarCitaMock('${c.id}', m?m.value:'No especificado');\\n  renderizarCitas();\\n  renderizarDashboardCitas();\\n  mostrarToast('✅ Cita cancelada. Notificación enviada.');\\n})">✕</button>`
      }</td></tr>`;
  }).join('');
}

// ── Mis Citas ──
export function renderizarCitas(filtroTexto) {
  const tbody = document.getElementById('citas-tbody');
  if (!tbody) return;
  let data = [...mockDB.appointments];
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['paciente','medico','motivo','estado']);
  const filtroEstado = document.getElementById('filtro-estado-citas');
  if (filtroEstado && filtroEstado.value !== 'Todos los estados') {
    data = data.filter(c => c.estado === filtroEstado.value);
  }
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--texto-sec);padding:20px;">No se encontraron citas</td></tr>';
    return;
  }
  const chips = { Confirmada:'chip-verde', Pendiente:'chip-amarillo', Programada:'chip-azul', Cancelada:'chip-rojo', Reprogramada:'chip-azul', Rechazada:'chip-rojo' };
  tbody.innerHTML = data.map((c,i) => {
    const num = '#' + String(i+1).padStart(3,'0');
    return `<tr><td>${num}</td><td>${c.fecha}</td><td>${c.hora}</td><td>${c.medico}</td><td>${c.especialidad}</td><td>${c.motivo}</td>
      <td><span class="chip ${chips[c.estado]||'chip-gris'}">${c.estado}</span></td>
      <td>${c.estado==='Cancelada'||c.estado==='Rechazada'?`<button class="btn-icon" onclick="irA('agendar')">🔄</button>`:
        `<button class="btn-icon" onclick="abrirModalReprogramar('${c.id}')">✏️</button>
         <button class="btn-icon" onclick="showConfirm('⚠️ Cancelar cita','¿Cancelar cita del ${c.fecha}?','<div class=\\\'form-group\\\'><label>Motivo</label><select id=\\\'can-motivo\\\' style=\\\'width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;\\\'>\\n<option>Inconveniente personal</option>\\n<option>Mejoría del paciente</option>\\n<option>Emergencia</option>\\n<option>Cambio de médico</option>\\n<option>Otro</option>\\n</select></div>', () => {\\n  const m=document.getElementById('can-motivo');\\n  cancelarCitaMock('${c.id}', m?m.value:'No especificado');\\n  renderizarCitas();\\n  renderizarDashboardCitas();\\n  mostrarToast('✅ Cita cancelada');\\n})">✕</button>`
      }</td></tr>`;
  }).join('');
}

export function abrirModalReprogramar(idCita) {
  const cita = mockDB.appointments.find(c => c.id === idCita);
  if (!cita) return;
  showConfirm('✏️ Reprogramar cita', 'Cita con ' + cita.medico + ' el ' + cita.fecha + ' ' + cita.hora,
    '<div class="form-group"><label>Nueva fecha</label><input type="date" id="rep-fecha" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
    '<div class="form-group"><label>Nuevo horario</label><select id="rep-hora" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;">' +
    '<option>08:00</option><option>08:30</option><option>09:00</option><option>09:30</option><option>10:00</option><option>10:30</option><option>11:00</option><option>11:30</option>' +
    '<option>14:00</option><option>14:30</option><option>15:00</option><option>15:30</option><option>16:00</option><option>16:30</option></select></div>',
    () => {
      const f = document.getElementById('rep-fecha');
      const h = document.getElementById('rep-hora');
      if (f && f.value && h) {
        reprogramarCitaMock(idCita, f.value.split('-').reverse().join('/'), h.value);
        renderizarCitas(); renderizarDashboardCitas();
        mostrarToast('✅ Cita reprogramada correctamente');
      } else mostrarToast('⚠️ Selecciona fecha y hora');
    }
  );
}

// ── Historial ──
export function renderizarHistorial(filtroTexto, filtroEspecialidad) {
  const container = document.getElementById('historial-container');
  if (!container) return;
  let data = [...mockDB.medicalHistory];
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['paciente','medico','diagnostico']);
  if (filtroEspecialidad && filtroEspecialidad !== 'Todas') data = data.filter(h => h.especialidad === filtroEspecialidad);
  if (data.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:var(--texto-sec);padding:30px;">No hay registros en el historial</div>';
    return;
  }
  container.innerHTML = data.map(h => {
    const partes = h.fecha.split(' ');
    const dia = partes[0];
    const mes = (partes[1]||'').substring(0,3).toUpperCase();
    const esInasistencia = h.resultado === 'Inasistencia';
    const bg = esInasistencia ? 'style="background:var(--rojo-claro);"' : '';
    const colorDia = esInasistencia ? 'style="color:var(--rojo);"' : '';
    const colorMes = esInasistencia ? 'style="color:var(--rojo);"' : '';
    const chipCls = esInasistencia ? 'chip-rojo' : 'chip-verde';
    return `<div class="hist-item">
      <div class="hist-fecha" ${bg}><div class="dia" ${colorDia}>${dia}</div><div class="mes" ${colorMes}>${mes}</div></div>
      <div class="hist-info"><div class="hist-titulo">${h.especialidad} — ${h.medico}</div><div class="hist-sub">${h.diagnostico} · ${h.tratamiento}</div></div>
      <span class="chip ${chipCls}">${h.resultado}</span>
      <button class="btn-icon" onclick="mostrarDetalleHistorial('${h.id}')">📄 Ver</button>
    </div>`;
  }).join('');
}

export function mostrarDetalleHistorial(id) {
  const h = mockDB.medicalHistory.find(x => x.id === id);
  if (!h) return;
  showConfirm('📄 Detalle de atención', 'Atención del ' + h.fecha,
    '<div style="text-align:left;font-size:12px;line-height:1.8;">' +
    '<b>Paciente:</b> ' + h.paciente + '<br>' +
    '<b>Médico:</b> ' + h.medico + '<br>' +
    '<b>Especialidad:</b> ' + h.especialidad + '<br>' +
    '<b>Diagnóstico:</b> ' + h.diagnostico + '<br>' +
    '<b>Tratamiento:</b> ' + h.tratamiento + '<br>' +
    '<b>Resultado:</b> ' + h.resultado + '</div>',
    () => { mostrarToast('📄 Descargando resumen...'); }
  );
  const confirmBtn = document.querySelector('#modal-confirmar .btn-rol');
  if (confirmBtn) confirmBtn.textContent = '📄 Descargar resumen';
}

// ── Notificaciones ──
export function actualizarBadgesNotificaciones() {
  const noLeidas = mockDB.notifications.filter(n => n.rol === state.rolActual && !n.leida).length;
  
  // Actualizar topbar badge
  const topBadge = document.querySelector('#btn-noti-top .badge') || document.querySelector('.btn-noti .badge');
  if (topBadge) {
    if (noLeidas > 0) {
      topBadge.textContent = noLeidas;
      topBadge.style.display = 'flex';
    } else {
      topBadge.style.display = 'none';
    }
  }
  
  // Actualizar sidebar badge si existe en el DOM
  const sbBadge = document.getElementById('sb-badge-noti');
  if (sbBadge) {
    if (noLeidas > 0) {
      sbBadge.textContent = noLeidas;
      sbBadge.style.display = 'inline-block';
    } else {
      sbBadge.style.display = 'none';
    }
  }
}

export function renderizarNotificaciones() {
  actualizarBadgesNotificaciones();
  const container = document.getElementById('notificaciones-container');
  if (!container) return;
  const noLeidas = mockDB.notifications.filter(n => n.rol === state.rolActual && !n.leida);
  if (noLeidas.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:var(--texto-sec);padding:30px;">No tienes notificaciones pendientes</div>';
    return;
  }
  container.innerHTML = noLeidas.map(n =>
    `<div class="noti-item no-leida">
      <div class="noti-icono" style="background:var(--${n.tipo==='recordatorio'?'amarillo':n.tipo==='cambio'?'rol':n.tipo==='confirmacion'?'verde':n.tipo==='cancelacion'?'rojo':'gris'}-claro);">${n.icono}</div>
      <div style="flex:1;"><div class="noti-titulo">${n.titulo}</div><div class="noti-desc">${n.descripcion}</div><div class="noti-tiempo">${n.tiempo}</div></div>
      <span class="chip ${n.chipCls}">${n.chip}</span>
    </div>`
  ).join('');
}

export function marcarTodasLeidas() {
  mockDB.notifications.forEach(n => {
    if (n.rol === state.rolActual) {
      n.leida = true;
    }
  });
  renderizarNotificaciones();
  mostrarToast('✅ Todas las notificaciones marcadas como leídas');
}

// ── Eficiencia Médica ──
export function renderizarEficiencia(filtroTexto) {
  const tbody = document.getElementById('eficiencia-tbody');
  if (!tbody) return;
  const medicos = mockDB.users.filter(u => u.rol === 'Médico');
  let data = medicos.map(m => {
    const citasMedico = mockDB.appointments.filter(c => c.medico.includes(m.nombre.split(' ')[0]));
    const total = citasMedico.length || Math.floor(Math.random() * 20) + 30;
    const cumplidos = Math.floor(total * (0.85 + Math.random() * 0.12));
    const tardanzas = Math.floor(Math.random() * 5);
    const inasistencias = Math.floor(Math.random() * 3);
    const puntualidad = Math.round((cumplidos / total) * 100);
    let estado = 'Excelente', chipCls = 'chip-verde';
    if (puntualidad < 85) { estado = 'Regular'; chipCls = 'chip-amarillo'; }
    else if (puntualidad < 92) { estado = 'Bueno'; chipCls = 'chip-azul'; }
    let barColor = 'var(--verde)';
    if (puntualidad < 85) barColor = 'var(--amarillo)';
    else if (puntualidad < 92) barColor = 'var(--rol-color)';
    return { nombre:m.nombre, especialidad:'Medicina', total, cumplidos, tardanzas, inasistencias, puntualidad, estado, chipCls, barColor };
  });
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['nombre','especialidad','estado']);
  tbody.innerHTML = data.map(d =>
    `<tr><td><strong>${d.nombre}</strong></td><td>${d.especialidad}</td><td>${d.total}</td><td>${d.cumplidos}</td><td>${d.tardanzas}</td><td>${d.inasistencias}</td>
      <td><div style="display:flex;align-items:center;gap:8px;"><div class="prog-bar" style="width:80px;"><div class="prog-fill" style="width:${d.puntualidad}%;background:${d.barColor};"></div></div><span style="font-size:11px;font-weight:700;color:${d.barColor};">${d.puntualidad}%</span></div></td>
      <td><span class="chip ${d.chipCls}">${d.estado}</span></td></tr>`
  ).join('');
  
  // Update stat cards
  const totalPunt = data.length ? Math.round(data.reduce((s,d) => s + d.puntualidad, 0) / data.length) : 0;
  const totalCump = data.reduce((s,d) => s + d.cumplidos, 0);
  const totalProg = data.reduce((s,d) => s + d.total, 0);
  const totalTard = data.reduce((s,d) => s + d.tardanzas, 0);
  const totalInas = data.reduce((s,d) => s + d.inasistencias, 0);
  const stats = document.querySelectorAll('#mod-eficiencia .stat-card .num');
  if (stats.length >= 4) {
    stats[0].textContent = totalPunt + '%';
    stats[1].textContent = totalCump;
    stats[2].textContent = totalTard;
    stats[3].textContent = totalInas;
  }
  const subs = document.querySelectorAll('#mod-eficiencia .stat-card .sub');
  if (subs.length >= 4) {
    subs[0].innerHTML = '↑ Calculado sobre ' + data.length + ' médico(s)';
    subs[1].innerHTML = '<span class="chip chip-azul">de ' + totalProg + ' programados</span>';
    subs[3].innerHTML = '<span class="chip chip-rojo">Justificadas: ' + Math.floor(totalInas/2) + '</span>';
  }
}

// ── Pacientes ──
export function renderizarPacientes(filtroTexto) {
  const tbody = document.getElementById('pacientes-tbody');
  if (!tbody) return;
  let data = [...mockDB.patients];
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['nombre','dni','medicoTratante','estado']);
  if (data.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--texto-sec);padding:20px;">No se encontraron pacientes</td></tr>';
    return;
  }
  const chips = { 'Activo':'chip-verde', 'Sin cita':'chip-amarillo', 'Inactivo':'chip-rojo' };
  tbody.innerHTML = data.map(p =>
    `<tr><td>${p.id}</td><td><strong>${p.nombre}</strong></td><td>${p.dni}</td><td>${p.ultimaConsulta}</td><td>${p.proximaCita}</td><td>${p.medicoTratante}</td>
      <td><span class="chip ${chips[p.estado]||'chip-gris'}">${p.estado}</span></td>
      <td><button class="btn-icon" onclick="mostrarFichaPaciente('${p.id}')">📋 Ver</button><button class="btn-icon" onclick="irA('agendar')">📅 Cita</button></td></tr>`
  ).join('');
}

export function mostrarFichaPaciente(idPaciente) {
  const p = mockDB.patients.find(x => x.id === idPaciente);
  if (!p) return;
  const historial = mockDB.medicalHistory.filter(h => h.paciente === p.nombre);
  const historialHtml = historial.length > 0
    ? historial.map(h => `<div style="padding:6px 0;border-bottom:1px solid var(--gris-borde);font-size:11px;"><b>${h.fecha}</b> — ${h.especialidad}: ${h.diagnostico}</div>`).join('')
    : '<div style="font-size:11px;color:var(--texto-sec);">Sin atenciones registradas</div>';
  showConfirm('📋 Ficha: ' + p.nombre, 'DNI: ' + p.dni + ' | Tel: ' + p.telefono + ' | Email: ' + p.email,
    '<div style="text-align:left;margin-top:10px;"><div style="font-size:12px;font-weight:700;margin-bottom:6px;">📜 Historial clínico</div>' + historialHtml + '</div>',
    () => { mostrarToast('👤 Ficha de paciente cerrada'); }
  );
  const confirmBtn = document.querySelector('#modal-confirmar .btn-rol');
  if (confirmBtn) confirmBtn.textContent = 'Cerrar ficha';
}

// ── Usuarios ──
export function renderizarUsuarios(filtroTexto) {
  const tbody = document.getElementById('usuarios-tbody');
  if (!tbody) return;
  let data = [...mockDB.users];
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['nombre','email','rol','estado']);
  const chips = { 'Médico':'chip-verde', 'Paciente':'chip-azul', 'Administrativo':'chip' };
  const estChips = { 'Activo':'chip-verde', 'Inactivo':'chip-rojo' };
  tbody.innerHTML = data.map(u =>
    `<tr><td><strong>${u.nombre}</strong></td><td>${u.email}</td><td><span class="chip ${chips[u.rol]||'chip-gris'}">${u.rol}</span></td><td>${u.ultimoAcceso}</td>
      <td><span class="chip ${estChips[u.estado]||'chip-gris'}">${u.estado}</span></td>
      <td>${u.rol==='Administrativo'?'<button class="btn-icon" style="opacity:.3;cursor:not-allowed;">🔒</button>':
        `<button class="btn-icon" onclick="showConfirm('🔐 Cambiar estado','¿${u.estado==='Activo'?'Suspender':'Reactivar'} a ${u.nombre}?','',()=>{toggleEstadoUsuario('${u.id}');renderizarUsuarios();mostrarToast('✅ Usuario ${u.estado==='Activo'?'suspendido':'reactivado'}')})">${u.estado==='Activo'?'🔒':'🔓'}</button>`
      }</td></tr>`
  ).join('');
}

export function renderizarLogsAccesos() {
  const container = document.getElementById('logs-accesos-container');
  if (!container) return;
  const logs = mockDB.accessLogs.slice(-10).reverse();
  container.innerHTML = logs.length === 0
    ? '<div style="font-size:11px;color:var(--texto-sec);padding:10px;">Sin registros de acceso</div>'
    : logs.map(l =>
      '<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--gris-borde);font-size:11px;">' +
      '<span>' + l.usuario + '</span><span>' + (l.exito ? '✅ Exitoso' : '❌ ' + (l.motivo||'Fallido')) + '</span>' +
      '<span style="color:var(--texto-sec);">' + (l.fecha ? new Date(l.fecha).toLocaleString('es-PE') : '—') + '</span></div>'
    ).join('');
}

// ── Agenda Médico ──
export function renderizarAgendaMedico() {
  const tbody = document.getElementById('agenda-tbody');
  if (!tbody) return;
  const hoy = '28 Jun 2025';
  const citasHoy = mockDB.appointments.filter(c => c.fecha === hoy);
  if (citasHoy.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;color:var(--texto-sec);padding:20px;">No hay citas para hoy</td></tr>';
    return;
  }
  const stats = { total: citasHoy.length, confirmadas:0, pendientes:0, canceladas:0 };
  const chips = { Pendiente:'chip-amarillo', Confirmada:'chip-verde', Programada:'chip-azul', Cancelada:'chip-rojo' };
  tbody.innerHTML = citasHoy.sort((a,b) => a.hora.localeCompare(b.hora)).map(c => {
    if (c.estado === 'Confirmada') stats.confirmadas++;
    else if (c.estado === 'Pendiente' || c.estado === 'Programada') stats.pendientes++;
    else if (c.estado === 'Cancelada') stats.canceladas++;
    const puedeAtender = c.estado === 'Confirmada' || c.estado === 'Programada';
    const estaPendiente = c.estado === 'Pendiente' || c.estado === 'Programada';
    return `<tr><td>${c.hora}</td><td><strong>${c.paciente}</strong></td><td>${c.dni}</td><td>${c.motivo}</td>
      <td><span class="chip ${chips[c.estado]||'chip-gris'}">${c.estado}</span></td>
      <td>
        <button class="btn-icon" onclick="mostrarToast('👤 Abriendo ficha de paciente...')">📋 Ficha</button>
        ${estaPendiente ? `<button class="btn-icon" onclick="showConfirm('✔ Confirmar cita','¿Confirmar cita de ${c.paciente} a las ${c.hora}?','',()=>{confirmarCitaMock('${c.id}');renderizarAgendaMedico();mostrarToast('✅ Cita confirmada')})">✔</button>
          <button class="btn-icon" onclick="showConfirm('✕ Rechazar cita','¿Rechazar cita de ${c.paciente} a las ${c.hora}?','<div class=\\\'form-group\\\'><label>Motivo</label><input type=\\\'text\\\' id=\\\'rech-motivo\\\' placeholder=\\\'Indica el motivo...\\\' style=\\\'width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;\\\'></div>\',()=>{const motivoEl=document.getElementById(\\\'rech-motivo\\\');rechazarCitaMock(\\\'${c.id}\\\');renderizarAgendaMedico();mostrarToast(\\\'❌ Cita rechazada\\\')})">✕</button>` : ''}
        ${puedeAtender ? `<button class="btn-icon" onclick="irA('diagnostico')">🩺 Atender</button>` : ''}
      </td></tr>`;
  }).join('');
  
  // Update stats
  const el = (id, val) => { const e = document.getElementById(id); if (e) e.textContent = val; };
  el('agenda-total', stats.total);
  el('agenda-confirmadas', stats.confirmadas);
  el('agenda-pendientes', stats.pendientes);
  el('agenda-canceladas', stats.canceladas);
}

// ── Médicos (Agendar) ──
export function renderizarMedicos(filtroTexto) {
  const container = document.getElementById('medicos-container');
  if (!container) return;
  const medicos = mockDB.users.filter(u => u.rol === 'Médico');
  let data = medicos.map(m => {
    const apellido = m.nombre.split(' ').slice(1).join(' ');
    const iniciales = (m.nombre.split(' ')[0][0] || '') + (apellido ? apellido[0] : '');
    const esp = ['Medicina General','Cardiología','Dermatología','Pediatría'];
    const especialidad = esp[medicos.indexOf(m) % esp.length];
    const dias = ['Lun-Vie','Mar-Sáb','Lun-Jue','Lun-Vie'];
    const disponibilidad = mockDB.appointments.filter(c => c.medico.includes(m.nombre.split(' ')[0]) && c.estado !== 'Cancelada' && c.estado !== 'Rechazada').length < 15 ? 'Disponible' : 'Parcial';
    const chipCls = disponibilidad === 'Disponible' ? 'chip-verde' : 'chip-amarillo';
    const colores = ['var(--rol-claro)','#e6f5ee','#fef4e8','#fdecea'];
    const coloresTxt = ['var(--rol-color)','#1a8a5a','#e67e22','#c0392b'];
    const idx = medicos.indexOf(m) % colores.length;
    return { nombre:m.nombre, iniciales, especialidad, dias:dias[idx], disponibilidad, chipCls, color:colores[idx], colorTxt:coloresTxt[idx], id:m.id };
  });
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['nombre','especialidad','disponibilidad']);
  container.innerHTML = data.length === 0
    ? '<div style="text-align:center;color:var(--texto-sec);padding:20px;">No se encontraron médicos</div>'
    : data.map(d =>
      `<div class="medico-card" onclick="selMedico(this)" data-id="${d.id}">
        <div class="m-av" style="background:${d.color};color:${d.colorTxt};">${d.iniciales}</div>
        <div><div class="m-nombre">${d.nombre}</div><div class="m-esp">${d.especialidad} · ${d.dias}</div></div>
        <span class="chip ${d.chipCls}" style="margin-left:auto;">${d.disponibilidad}</span>
      </div>`
    ).join('');
  
  // Re-select first if none selected
  if (!document.querySelector('.medico-card.activo') && data.length > 0) {
    const first = document.querySelector('.medico-card');
    if (first) first.classList.add('activo');
  }
}

// ── Recordatorios ──
export function renderizarRecordatorios(filtroTexto) {
  const tbody = document.getElementById('recordatorios-tbody');
  if (!tbody) return;
  let data = [...mockDB.reminders];
  if (filtroTexto) data = filtrarDatos(data, filtroTexto, ['paciente','canal','estado']);
  const canalChip = { 'SMS':'chip-azul', 'Correo':'chip-azul' };
  const estChips = { 'Entregado':'chip-verde', 'Fallido':'chip-rojo', 'Pendiente':'chip-amarillo' };
  tbody.innerHTML = data.map(r =>
    `<tr><td>${r.fechaEnvio}</td><td>${r.paciente}</td><td>${r.cita}</td>
      <td><span class="chip ${canalChip[r.canal]||'chip-gris'}">${r.canal}</span></td>
      <td><span class="chip ${estChips[r.estado]||'chip-gris'}">${r.estado}</span></td>
      <td><button class="btn-icon" onclick="mostrarToast('📄 Detalle del recordatorio')">👁️</button></td></tr>`
  ).join('');
}
