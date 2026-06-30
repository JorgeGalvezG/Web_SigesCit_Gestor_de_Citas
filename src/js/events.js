import { state } from './state.js';
import { 
  mockDB, 
  confirmarCitaMock, 
  cancelarCitaMock, 
  reprogramarCitaMock, 
  rechazarCitaMock, 
  agregarCitaMock, 
  agregarPacienteMock, 
  guardarDiagnosticoMock 
} from './db.js';
import { 
  mostrarToast, 
  showConfirm, 
  cerrarModalConfirm, 
  hoyStr, 
  ahoraStr, 
  filtrarDatos 
} from './utils.js';
import { irA, irADirecto, aplicarRol } from './navigation.js';
import { 
  renderizarCitas, 
  renderizarDashboardCitas, 
  renderizarRecordatorios, 
  renderizarAgendaMedico, 
  renderizarPacientes, 
  renderizarUsuarios, 
  renderizarLogsAccesos, 
  renderizarMedicos, 
  renderizarHistorial 
} from './renderers.js';
import { cambiarMes } from './calendar.js';

export function iniciarSesion() {
  const rolSelect = document.getElementById('select-rol');
  const rol = rolSelect ? rolSelect.value : 'Paciente';
  
  const emailInput = document.getElementById('login-email') || document.querySelector('#mod-login input[type="email"]');
  const passInput = document.getElementById('login-pass') || document.querySelector('#mod-login input[type="password"]');
  
  const email = emailInput ? emailInput.value : '';
  const password = passInput ? passInput.value : '';

  if (!email || !password) {
    mostrarToast('⚠️ Ingresa correo y contraseña');
    return;
  }

  const usuario = mockDB.users.find(u => u.email === email && u.rol === rol);
  if (!usuario) {
    mockDB.accessLogs.push({ usuario: email, fecha: new Date().toISOString(), exito: false, motivo: 'Credenciales inválidas' });
    mostrarToast('❌ Credenciales incorrectas o usuario no registrado');
    return;
  }
  if (usuario.password !== password) {
    mockDB.accessLogs.push({ usuario: email, fecha: new Date().toISOString(), exito: false, motivo: 'Contraseña incorrecta' });
    mostrarToast('❌ Contraseña incorrecta');
    return;
  }
  if (usuario.estado === 'Inactivo') {
    mockDB.accessLogs.push({ usuario: email, fecha: new Date().toISOString(), exito: false, motivo: 'Cuenta inactiva' });
    mostrarToast('❌ Tu cuenta está inactiva. Contacta al administrador.');
    return;
  }

  mockDB.accessLogs.push({ usuario: email, fecha: new Date().toISOString(), exito: true });
  renderizarLogsAccesos();

  // Store user for 2FA
  state.pendingLogin = { 
    rol: usuario.esGerente ? 'Gerente' : rol, 
    nombre: usuario.nombre, 
    email: usuario.email 
  };
  const targetEmailSpan = document.getElementById('codigo-email-destino');
  if (targetEmailSpan) targetEmailSpan.textContent = '✉️ ' + email;
  
  const codeInput = document.getElementById('codigo-input');
  if (codeInput) codeInput.value = '';
  
  const modal2Fa = document.getElementById('modal-2fa');
  if (modal2Fa) modal2Fa.classList.add('visible');
  
  setTimeout(() => { 
    const inp = document.getElementById('codigo-input'); 
    if (inp) {
      inp.focus(); 
      inp.select(); 
    }
  }, 100);
}

export function validar2FA() {
  const codeEl = document.getElementById('codigo-input');
  const codigo = codeEl ? codeEl.value.trim() : '';
  if (codigo !== '123456') {
    mostrarToast('❌ Código de verificación incorrecto');
    if (codeEl) {
      codeEl.value = '';
      codeEl.focus();
    }
    return;
  }
  const modal2Fa = document.getElementById('modal-2fa');
  if (modal2Fa) modal2Fa.classList.remove('visible');
  
  if (!state.pendingLogin) return;
  const { rol, nombre, email } = state.pendingLogin;
  state.pendingLogin = null;

  aplicarRol(rol, nombre);
  const modLogin = document.getElementById('mod-login');
  if (modLogin) modLogin.classList.remove('visible');

  const bRol = document.getElementById('bienvenida-rol');
  const bUser = document.getElementById('bienvenida-usuario');
  const bDate = document.getElementById('bienvenida-fecha');
  const bIcon = document.getElementById('bienvenida-icono');
  const bTitle = document.getElementById('bienvenida-titulo');

  if (bRol) bRol.textContent = rol === 'Gerente' ? 'Gerente' : rol;
  if (bUser) bUser.textContent = nombre;
  if (bDate) bDate.textContent = new Date().toLocaleDateString('es-PE', { weekday:'long', day:'numeric', month:'long', year:'numeric' });

  const iconos = { 'Paciente':'👋', 'Médico':'🩺', 'Administrativo':'🛡️', 'Gerente':'💼' };
  if (bIcon) bIcon.textContent = iconos[rol] || '👋';
  if (bTitle) bTitle.textContent = `¡Bienvenido/a, ${nombre}!`;

  const modalBienvenida = document.getElementById('modal-bienvenida');
  if (modalBienvenida) modalBienvenida.classList.add('visible');
}

export function cancelar2FA() {
  const modal2Fa = document.getElementById('modal-2fa');
  if (modal2Fa) modal2Fa.classList.remove('visible');
  state.pendingLogin = null;
  mostrarToast('🔒 Verificación cancelada');
}

export function cerrarBienvenida() {
  const modalBienvenida = document.getElementById('modal-bienvenida');
  if (modalBienvenida) modalBienvenida.classList.remove('visible');
  state.navHistory = [];
  if (state.rolActual === 'Gerente') {
    irADirecto('seguridad');
  } else {
    irADirecto('dashboard');
  }
}

export function registrarCuenta() {
  const inputs = document.querySelectorAll('#mod-registro input, #mod-registro select');
  if (inputs.length < 9) return;
  
  const data = {
    nombre: inputs[0].value.trim(),
    apellido: inputs[1].value.trim(),
    dni: inputs[2].value.trim(),
    fechaNac: inputs[3].value,
    email: inputs[4].value.trim(),
    telefono: inputs[5].value.trim(),
    rol: inputs[6].value,
    password: inputs[7].value,
    password2: inputs[8].value
  };

  if (!data.nombre || !data.apellido || !data.dni || !data.email || !data.password) {
    mostrarToast('⚠️ Completa todos los campos obligatorios');
    return;
  }
  if (data.password.length < 8) {
    mostrarToast('⚠️ La contraseña debe tener al menos 8 caracteres');
    return;
  }
  if (data.password !== data.password2) {
    mostrarToast('⚠️ Las contraseñas no coinciden');
    return;
  }
  if (mockDB.users.some(u => u.email === data.email)) {
    mostrarToast('⚠️ El correo ya está registrado');
    return;
  }

  const nuevo = {
    id: 'U-' + String(mockDB.nextId.user++).padStart(3, '0'),
    nombre: data.nombre + ' ' + data.apellido,
    email: data.email,
    dni: data.dni,
    telefono: data.telefono,
    rol: data.rol,
    password: data.password,
    ultimoAcceso: '—',
    estado: 'Activo'
  };
  mockDB.users.push(nuevo);
  renderizarUsuarios();

  const modRegistro = document.getElementById('mod-registro');
  if (modRegistro) modRegistro.classList.remove('visible');
  
  // Go to 2FA verification after registration too
  state.pendingLogin = { rol: data.rol, nombre: data.nombre + ' ' + data.apellido, email: data.email };
  const targetEmailSpan = document.getElementById('codigo-email-destino');
  if (targetEmailSpan) targetEmailSpan.textContent = '✉️ ' + data.email;
  
  const codeInput = document.getElementById('codigo-input');
  if (codeInput) codeInput.value = '';
  
  const modal2Fa = document.getElementById('modal-2fa');
  if (modal2Fa) modal2Fa.classList.add('visible');
  
  setTimeout(() => {
    const inp = document.getElementById('codigo-input');
    if (inp) inp.focus();
  }, 100);
}

export function selHorario(el) {
  if (el.classList.contains('ocupado')) return;
  document.querySelectorAll('.horario-btn').forEach(b => b.classList.remove('activo'));
  el.classList.add('activo');
}

export function selMedico(el) {
  document.querySelectorAll('.medico-card').forEach(c => c.classList.remove('activo'));
  el.classList.add('activo');
}

// ── Simular Envío de Recordatorios ──
export function simularEnvioRecordatorios() {
  showConfirm('⏰ Enviar recordatorios', '¿Enviar recordatorios automáticos a todos los pacientes con citas próximas?',
    '<div style="font-size:12px;color:var(--texto-sec);">Se enviarán por ' + mockDB.configReminders.canales + ' con ' + mockDB.configReminders.antelacion + ' de antelación.</div>',
    () => {
      const pendientes = mockDB.appointments.filter(c => c.estado !== 'Cancelada' && c.estado !== 'Rechazada');
      let enviados = 0, fallidos = 0;
      pendientes.forEach(c => {
        const canales = mockDB.configReminders.canales === 'SMS y correo' ? ['SMS','Correo'] : [mockDB.configReminders.canales];
        canales.forEach(canal => {
          const r = { id:'R-' + String(mockDB.nextId.reminder++).padStart(3,'0'), fechaEnvio:ahoraStr(), paciente:c.paciente, cita:c.fecha+' '+c.hora, canal, estado:'Entregado' };
          if (Math.random() > 0.05) { mockDB.reminders.push(r); enviados++; }
          else { r.estado = 'Fallido'; mockDB.reminders.push(r); fallidos++; }
        });
      });
      renderizarRecordatorios();
      mostrarToast('✅ ' + enviados + ' recordatorios enviados' + (fallidos > 0 ? ', ' + fallidos + ' fallidos' : ''));
    }
  );
}

// ── Simular Liberar Espacios ──
export function simularLiberarEspacios() {
  const vencidas = mockDB.appointments.filter(c =>
    c.estado === 'Confirmada' && c.fecha === '28 Jun 2025' &&
    parseInt(c.hora) < 8
  );
  if (vencidas.length === 0) {
    mostrarToast('⏰ No hay citas vencidas por tolerancia');
    return;
  }
  showConfirm('⏰ Liberar espacios por tolerancia', vencidas.length + ' cita(s) han excedido el tiempo de tolerancia. ¿Liberar espacios?', '', () => {
    vencidas.forEach(c => { c.estado = 'Cancelada'; c.registro = 'Tolerancia vencida'; });
    renderizarAgendaMedico();
    renderizarCitas();
    mostrarToast('✅ ' + vencidas.length + ' espacio(s) liberado(s)');
  });
}

// ── Simular Alertar Médicos por Cancelaciones ──
export function simularAlertarMedicosCancelaciones() {
  const canceladas = mockDB.appointments.filter(c => c.estado === 'Cancelada' && c.registro !== 'Tolerancia vencida');
  if (canceladas.length === 0) {
    mostrarToast('📢 No hay cancelaciones recientes para reportar');
    return;
  }
  const afectados = [...new Set(canceladas.map(c => c.medico))];
  showConfirm('📢 Alertar médicos', 'Se notificará a ' + afectados.length + ' médico(s) sobre ' + canceladas.length + ' cancelación(es). ¿Deseas continuar?',
    '<div style="font-size:12px;max-height:120px;overflow-y:auto;">' + canceladas.map(c =>
      '<div style="padding:4px 0;border-bottom:1px solid var(--gris-borde);">❌ ' + c.fecha + ' ' + c.hora + ' — ' + c.paciente + ' (' + c.medico + ')</div>'
    ).join('') + '</div>',
    () => {
      afectados.forEach(m => {
        const n = {
          id:'N-' + String(mockDB.nextId.notification++).padStart(3,'0'),
          rol:'Médico',
          tipo:'alerta', titulo:'Cancelación reportada', descripcion:'Se ha notificado a ' + m + ' sobre cancelaciones en su agenda.', tiempo:'Hace unos segundos',
          leida:false, icono:'📢', chip:'Alerta', chipCls:'chip-rojo'
        };
        mockDB.notifications.unshift(n);
      });
      renderizarNotificaciones();
      mostrarToast('✅ ' + afectados.length + ' médico(s) notificado(s)');
    }
  );
}

// ── Médico: Guardar Atención Clínica ──
export function guardarAtencionMedica() {
  const diagInput = document.getElementById('diag-diagnostico');
  const tratInput = document.getElementById('diag-tratamiento');
  const medInput = document.getElementById('diag-medicamento');
  const dosisInput = document.getElementById('diag-dosis');
  const duracionInput = document.getElementById('diag-duracion');
  const indInput = document.getElementById('diag-indicaciones');
  const notasInput = document.getElementById('diag-notas');

  const diagnostico = diagInput ? diagInput.value.trim() : '';
  const tratamiento = tratInput ? tratInput.value.trim() : '';
  const medicamento = medInput ? medInput.value.trim() : '';
  const dosis = dosisInput ? dosisInput.value.trim() : '';
  const duracion = duracionInput ? duracionInput.value.trim() : '';
  const indicaciones = indInput ? indInput.value.trim() : '';
  const notas = notasInput ? notasInput.value.trim() : '';

  if (!diagnostico || !tratamiento) {
    mostrarToast('⚠️ Diagnóstico y Tratamiento son requeridos.');
    return;
  }

  const paciente = 'María García López';
  const medico = mockDB.users.find(u => u.rol === 'Médico')?.nombre || 'Dr. Mendoza';
  const fecha = '28 Jun 2025';

  guardarDiagnosticoMock(paciente, medico, fecha, diagnostico, tratamiento, medicamento, dosis, duracion, indicaciones, notas);
  
  mostrarToast('✅ Atención registrada correctamente');
  
  // Clear fields
  if (diagInput) diagInput.value = '';
  if (tratInput) tratInput.value = '';
  if (medInput) medInput.value = '';
  if (dosisInput) dosisInput.value = '';
  if (duracionInput) duracionInput.value = '';
  if (indInput) indInput.value = '';
  if (notasInput) notasInput.value = '';

  volverAtras();
}

// ====================================================================
// ══ EVENT LISTENERS SETUP ══
// ====================================================================
export function inicializarEventos() {
  // Search inputs
  document.querySelectorAll('.buscador').forEach(input => {
    input.addEventListener('input', function() {
      const q = this.value;
      const id = this.id;
      if (id === 'buscar-medicos') { renderizarMedicos(q); return; }
      
      const parent = this.closest('.tabla-card') || this.closest('.sec-header') || this.closest('div');
      if (parent && parent.querySelector('#citas-tbody')) renderizarCitas(q);
      else if (parent && parent.querySelector('#historial-container')) renderizarHistorial(q);
      else if (parent && parent.querySelector('#eficiencia-tbody')) renderizarEficiencia(q);
      else if (parent && parent.querySelector('#pacientes-tbody')) renderizarPacientes(q);
      else if (parent && parent.querySelector('#usuarios-tbody')) renderizarUsuarios(q);
      else if (parent && parent.querySelector('#agenda-tbody')) renderizarAgendaMedico();
      else if (parent && parent.querySelector('#recordatorios-tbody')) renderizarRecordatorios(q);
    });
  });

  // Filter selects
  const filtroEstado = document.getElementById('filtro-estado-citas');
  if (filtroEstado) filtroEstado.addEventListener('change', () => renderizarCitas());

  // Especialidad filter for historial
  const filtroEsp = document.getElementById('filtro-especialidad-historial');
  if (filtroEsp) {
    filtroEsp.addEventListener('change', function() {
      renderizarHistorial('', this.value);
    });
  }

  // Confirm appointment flow in agendar
  const btnConfirmarCita = document.querySelector('#mod-agendar .btn-primary');
  if (btnConfirmarCita) {
    // Clone to remove previous listener and apply standard Vite model
    const newBtn = btnConfirmarCita.cloneNode(true);
    if (btnConfirmarCita.parentNode) {
      btnConfirmarCita.parentNode.replaceChild(newBtn, btnConfirmarCita);
    }
    newBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const selectedMedico = document.querySelector('.medico-card.activo .m-nombre');
      const selectedHorario = document.querySelector('.horario-btn.activo');
      const motivoSelect = document.querySelector('#mod-agendar select');
      const fechaSpan = document.getElementById('fecha-sel');
      if (!selectedMedico || !selectedHorario) {
        mostrarToast('⚠️ Selecciona un médico y un horario');
        return;
      }
      const medico = selectedMedico.textContent;
      const hora = selectedHorario.textContent;
      const fecha = fechaSpan ? fechaSpan.textContent : hoyStr();
      const motivo = motivoSelect ? motivoSelect.value : 'Consulta general';
      const especialidad = document.querySelector('.medico-card.activo .m-esp')?.textContent?.split('·')[0]?.trim() || 'Medicina General';
      const pacienteActual = mockDB.users.find(u => u.rol === 'Paciente')?.nombre || 'Paciente Demo';
      
      showConfirm('📅 Confirmar cita', '¿Agendar cita con ' + medico + ' el ' + fecha + ' a las ' + hora + '?',
        '<div style="font-size:12px;"><b>Motivo:</b> ' + motivo + '<br><b>Especialidad:</b> ' + especialidad + '</div>',
        () => {
          agregarCitaMock(pacienteActual, medico, especialidad, fecha, hora, motivo);
          renderizarCitas();
          renderizarDashboardCitas();
          mostrarToast('✅ Cita agendada para el ' + fecha + ' a las ' + hora);
          setTimeout(() => irA('mis-citas'), 500);
        }
      );
    });
  }

  // Nuevo paciente
  const btnNuevoPaciente = document.querySelector('#mod-pacientes .btn-rol');
  if (btnNuevoPaciente) {
    const newBtn = btnNuevoPaciente.cloneNode(true);
    if (btnNuevoPaciente.parentNode) {
      btnNuevoPaciente.parentNode.replaceChild(newBtn, btnNuevoPaciente);
    }
    newBtn.addEventListener('click', function() {
      showConfirm('➕ Nuevo paciente', 'Ingresa los datos del paciente',
        '<div class="form-group"><label>Nombre completo</label><input type="text" id="np-nombre" placeholder="Ej: Juan Pérez" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>DNI</label><input type="text" id="np-dni" placeholder="12345678" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>Teléfono</label><input type="text" id="np-tel" placeholder="999 888 777" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>Email</label><input type="email" id="np-email" placeholder="correo@ejemplo.com" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>Médico tratante</label><select id="np-medico" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;">' +
          mockDB.users.filter(u => u.rol === 'Médico').map(m => '<option>' + m.nombre + '</option>').join('') +
        '</select></div>',
        () => {
          const nom = document.getElementById('np-nombre')?.value?.trim();
          const dni = document.getElementById('np-dni')?.value?.trim();
          const tel = document.getElementById('np-tel')?.value?.trim();
          const email = document.getElementById('np-email')?.value?.trim();
          const med = document.getElementById('np-medico')?.value;
          if (!nom || !dni) { mostrarToast('⚠️ Nombre y DNI son obligatorios'); return; }
          const p = agregarPacienteMock(nom, dni, tel, email, med);
          if (p) { renderizarPacientes(); mostrarToast('✅ Paciente ' + nom + ' registrado'); }
        }
      );
    });
  }

  // Nuevo usuario
  const btnNuevoUsuario = document.querySelector('#mod-seguridad .btn-rol');
  if (btnNuevoUsuario) {
    const newBtn = btnNuevoUsuario.cloneNode(true);
    if (btnNuevoUsuario.parentNode) {
      btnNuevoUsuario.parentNode.replaceChild(newBtn, btnNuevoUsuario);
    }
    newBtn.addEventListener('click', function() {
      showConfirm('🔑 Nuevo usuario', 'Ingresa los datos del nuevo usuario',
        '<div class="form-group"><label>Nombre completo</label><input type="text" id="nu-nombre" placeholder="Nombre completo" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>Email</label><input type="email" id="nu-email" placeholder="correo@clinica.pe" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>DNI</label><input type="text" id="nu-dni" placeholder="12345678" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>' +
        '<div class="form-group"><label>Rol</label><select id="nu-rol" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"><option>Médico</option><option>Paciente</option><option>Administrativo</option></select></div>' +
        '<div class="form-group"><label>Contraseña</label><input type="password" id="nu-pass" placeholder="Mínimo 8 caracteres" style="width:100%;padding:9px;border-radius:8px;border:1px solid var(--gris-borde);font-size:13px;"></div>',
        () => {
          const nom = document.getElementById('nu-nombre')?.value?.trim();
          const email = document.getElementById('nu-email')?.value?.trim();
          const dni = document.getElementById('nu-dni')?.value?.trim();
          const rol = document.getElementById('nu-rol')?.value;
          const pass = document.getElementById('nu-pass')?.value;
          if (!nom || !email || !pass || pass.length < 8) { mostrarToast('⚠️ Completa todos los campos. Contraseña mínimo 8 caracteres.'); return; }
          if (mockDB.users.some(u => u.email === email)) { mostrarToast('⚠️ El email ya existe'); return; }
          mockDB.users.push({ id:'U-'+String(mockDB.nextId.user++).padStart(3,'0'), nombre:nom, email, dni, telefono:'—', rol, password:pass, ultimoAcceso:'—', estado:'Activo' });
          renderizarUsuarios();
          mostrarToast('✅ Usuario ' + nom + ' creado');
        }
      );
    });
  }

  // Bindeo del formulario de Login
  const btnLoginSubmit = document.getElementById('btn-login-submit');
  if (btnLoginSubmit) {
    const newBtn = btnLoginSubmit.cloneNode(true);
    if (btnLoginSubmit.parentNode) {
      btnLoginSubmit.parentNode.replaceChild(newBtn, btnLoginSubmit);
    }
    newBtn.addEventListener('click', function(e) {
      e.preventDefault();
      iniciarSesion();
    });
  }

  const linkIrRegistro = document.getElementById('link-ir-registro');
  if (linkIrRegistro) {
    const newLink = linkIrRegistro.cloneNode(true);
    if (linkIrRegistro.parentNode) {
      linkIrRegistro.parentNode.replaceChild(newLink, linkIrRegistro);
    }
    newLink.addEventListener('click', function(e) {
      e.preventDefault();
      irA('registro');
    });
  }

  const selectRol = document.getElementById('select-rol');
  if (selectRol) {
    selectRol.addEventListener('change', previewRol);
  }
}

export function cerrarModalRegistro() {
  const modal = document.getElementById('modal-registro-exito');
  if (modal) modal.classList.remove('visible');
}

export function cerrarModal() {
  document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('visible'));
}

export function abrirModal(t) {
  const modal = document.getElementById('modal-' + t);
  if (modal) modal.classList.add('visible');
}

export function previewRol() {
  const selectRol = document.getElementById('select-rol');
  const r = selectRol ? selectRol.value : 'Paciente';
  const mapa = { 'Paciente': '', 'Médico': 'rol-medico', 'Administrativo': 'rol-administrativo' };
  document.body.className = mapa[r] || '';

  const emailInput = document.getElementById('login-email');
  const passInput = document.getElementById('login-pass');
  if (emailInput && passInput) {
    if (r === 'Paciente') {
      emailInput.value = 'm.garcia@gmail.com';
      passInput.value = '12345678';
    } else if (r === 'Médico') {
      emailInput.value = 'c.mendoza@clinica.pe';
      passInput.value = '12345678';
    } else if (r === 'Administrativo') {
      emailInput.value = 'admin@clinica.pe';
      passInput.value = '12345678';
    }
  }
}

