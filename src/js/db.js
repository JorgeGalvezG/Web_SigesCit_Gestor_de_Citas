// ====================================================================
// ══ MOCK DATA STORE ══
// ====================================================================
export const mockDB = {
  users: [
    { id:'U-001', nombre:'Carlos Mendoza', email:'c.mendoza@clinica.pe', dni:'40123456', telefono:'999111222', rol:'Médico', password:'12345678', ultimoAcceso:'Hoy 08:30', estado:'Activo' },
    { id:'U-002', nombre:'Ana Torres', email:'a.torres@clinica.pe', dni:'41234567', telefono:'999333444', rol:'Médico', password:'12345678', ultimoAcceso:'Hoy 07:45', estado:'Activo' },
    { id:'U-003', nombre:'María García López', email:'m.garcia@gmail.com', dni:'45231890', telefono:'999555666', rol:'Paciente', password:'12345678', ultimoAcceso:'Ayer 16:20', estado:'Activo' },
    { id:'U-004', nombre:'Admin Demo', email:'admin@clinica.pe', dni:'12345678', telefono:'999777888', rol:'Administrativo', password:'12345678', ultimoAcceso:'Ahora', estado:'Activo' },
    { id:'U-005', nombre:'Luis Torres Vega', email:'l.torres@gmail.com', dni:'29883400', telefono:'999999000', rol:'Paciente', password:'12345678', ultimoAcceso:'Hace 5 días', estado:'Inactivo' },
    { id:'U-006', nombre:'Juan Pérez Ramos', email:'j.perez@gmail.com', dni:'38120045', telefono:'999000111', rol:'Paciente', password:'12345678', ultimoAcceso:'Hace 2 días', estado:'Activo' },
    { id:'U-007', nombre:'Ana Huanca Flores', email:'a.huanca@gmail.com', dni:'52007813', telefono:'999111333', rol:'Paciente', password:'12345678', ultimoAcceso:'Hace 1 semana', estado:'Activo' },
    { id:'U-008', nombre:'Carmen Solis Díaz', email:'c.solis@gmail.com', dni:'61450022', telefono:'999222444', rol:'Paciente', password:'12345678', ultimoAcceso:'Hoy 10:15', estado:'Activo' },
    { id:'U-009', nombre:'Luis Paredes', email:'l.paredes@clinica.pe', dni:'43456789', telefono:'999555777', rol:'Médico', password:'12345678', ultimoAcceso:'Ayer 14:00', estado:'Activo' },
    { id:'U-010', nombre:'María Ríos', email:'m.rios@clinica.pe', dni:'44567890', telefono:'999666888', rol:'Médico', password:'12345678', ultimoAcceso:'Hoy 06:50', estado:'Activo' },
    { id:'U-011', nombre:'Gerente General', email:'gerente@clinica.pe', dni:'87654321', telefono:'999444555', rol:'Administrativo', password:'12345678', ultimoAcceso:'Hoy 09:00', estado:'Activo', esGerente: true }
  ],
  patients: [
    { id:'P-001', nombre:'María García López', dni:'45231890', telefono:'999555666', email:'m.garcia@gmail.com', ultimaConsulta:'12 May 2025', proximaCita:'28 Jun 2025', medicoTratante:'Dr. Mendoza', estado:'Activo',  fechaReg:'10 Ene 2024' },
    { id:'P-002', nombre:'Juan Pérez Ramos', dni:'38120045', telefono:'999000111', email:'j.perez@gmail.com', ultimaConsulta:'03 Abr 2025', proximaCita:'02 Jul 2025', medicoTratante:'Dra. Torres', estado:'Activo',  fechaReg:'15 Mar 2024' },
    { id:'P-003', nombre:'Ana Huanca Flores', dni:'52007813', telefono:'999111333', email:'a.huanca@gmail.com', ultimaConsulta:'18 Feb 2025', proximaCita:'—', medicoTratante:'Dr. Paredes', estado:'Sin cita', fechaReg:'22 Jun 2024' },
    { id:'P-004', nombre:'Luis Torres Vega', dni:'29883400', telefono:'999999000', email:'l.torres@gmail.com', ultimaConsulta:'10 Ene 2025', proximaCita:'—', medicoTratante:'Dra. Ríos', estado:'Inactivo', fechaReg:'05 Feb 2024' },
    { id:'P-005', nombre:'Carmen Solis Díaz', dni:'61450022', telefono:'999222444', email:'c.solis@gmail.com', ultimaConsulta:'20 May 2025', proximaCita:'10 Jul 2025', medicoTratante:'Dr. Mendoza', estado:'Activo',  fechaReg:'03 Sep 2024' }
  ],
  appointments: [
    { id:'C-001', fecha:'28 Jun 2025', hora:'08:00', paciente:'María García López', dni:'45231890', medico:'Dr. Carlos Mendoza', especialidad:'Med. General', motivo:'Consulta general', estado:'Confirmada', registro:'Pendiente' },
    { id:'C-002', fecha:'02 Jul 2025', hora:'11:30', paciente:'Juan Pérez Ramos', dni:'38120045', medico:'Dra. Ana Torres', especialidad:'Cardiología', motivo:'Control de rutina', estado:'Pendiente', registro:'—' },
    { id:'C-003', fecha:'10 Jul 2025', hora:'15:00', paciente:'Carmen Solis Díaz', dni:'61450022', medico:'Dr. Luis Paredes', especialidad:'Dermatología', motivo:'Seguimiento', estado:'Programada', registro:'—' },
    { id:'C-004', fecha:'05 Jun 2025', hora:'09:00', paciente:'Luis Torres Vega', dni:'29883400', medico:'Dra. María Ríos', especialidad:'Pediatría', motivo:'Vacunación', estado:'Cancelada', registro:'Inconveniente personal' },
    { id:'C-005', fecha:'28 Jun 2025', hora:'09:00', paciente:'Juan Pérez Ramos', dni:'38120045', medico:'Dr. Carlos Mendoza', especialidad:'Med. General', motivo:'Control', estado:'Confirmada', registro:'Pendiente' },
    { id:'C-006', fecha:'28 Jun 2025', hora:'10:00', paciente:'Ana Huanca Flores', dni:'52007813', medico:'Dr. Carlos Mendoza', especialidad:'Med. General', motivo:'Seguimiento', estado:'Confirmada', registro:'Pendiente' },
    { id:'C-007', fecha:'28 Jun 2025', hora:'11:00', paciente:'Luis Torres Vega', dni:'29883400', medico:'Dra. María Ríos', especialidad:'Pediatría', motivo:'Vacunación', estado:'Confirmada', registro:'Pendiente' }
  ],
  diagnoses: [
    { id:'D-001', idCita:'—', paciente:'María García López', medico:'Dr. Carlos Mendoza', fecha:'12 May 2025', diagnostico:'Infección respiratoria leve', tratamiento:'Reposo y antibiótico', medicamento:'Amoxicilina 500mg', dosis:'Cada 8 horas', duracion:'7 días', indicaciones:'Tomar después de comidas', notas:'Paciente responde bien al tratamiento' },
    { id:'D-002', idCita:'—', paciente:'Juan Pérez Ramos', medico:'Dra. Ana Torres', fecha:'03 Abr 2025', diagnostico:'Control presión arterial normal', tratamiento:'Continuar medicación actual', medicamento:'Enalapril 10mg', dosis:'Cada 12 horas', duracion:'30 días', indicaciones:'Controlar presión semanalmente', notas:'EKG normal' },
    { id:'D-003', idCita:'—', paciente:'Ana Huanca Flores', medico:'Dr. Luis Paredes', fecha:'18 Feb 2025', diagnostico:'Dermatitis seborreica leve', tratamiento:'Crema tópica y shampoo medicado', medicamento:'Clotrimazol crema 1%', dosis:'Aplicar 2 veces al día', duracion:'14 días', indicaciones:'Evitar exposición solar prolongada', notas:'Requiere control en 1 mes' }
  ],
  medicalHistory: [
    { id:'H-001', paciente:'María García López', fecha:'12 May 2025', medico:'Dr. Carlos Mendoza', especialidad:'Medicina General', diagnostico:'Infección respiratoria leve', tratamiento:'Amoxicilina 500mg', resultado:'Atendida' },
    { id:'H-002', paciente:'Juan Pérez Ramos', fecha:'03 Abr 2025', medico:'Dra. Ana Torres', especialidad:'Cardiología', diagnostico:'Control presión arterial · EKG normal', tratamiento:'Enalapril 10mg', resultado:'Atendida' },
    { id:'H-003', paciente:'Ana Huanca Flores', fecha:'18 Feb 2025', medico:'Dr. Luis Paredes', especialidad:'Dermatología', diagnostico:'Dermatitis seborreica · Crema tópica', tratamiento:'Clotrimazol crema 1%', resultado:'Atendida' },
    { id:'H-004', paciente:'Luis Torres Vega', fecha:'10 Ene 2025', medico:'Dr. Carlos Mendoza', especialidad:'Medicina General', diagnostico:'Paciente no asistió a la cita programada', tratamiento:'—', resultado:'Inasistencia' }
  ],
  notifications: [
    // Pacientes
    { id:'N-001', rol:'Paciente', tipo:'recordatorio', titulo:'Recordatorio de cita mañana', descripcion:'Cita con Dr. Carlos Mendoza mañana 28 de junio 08:00 AM. Llega 10 min antes.', tiempo:'Hace 2 horas', leida:false, icono:'⏰', chip:'Nueva', chipCls:'chip-amarillo' },
    { id:'N-002', rol:'Paciente', tipo:'cambio', titulo:'Cita reprogramada', descripcion:'Tu cita con Dra. Ana Torres fue movida al 02 de julio 11:30 AM.', tiempo:'Hace 1 día', leida:false, icono:'🔄', chip:'Cambio', chipCls:'chip-azul' },
    { id:'N-003', rol:'Paciente', tipo:'confirmacion', titulo:'Cita confirmada', descripcion:'Tu cita del 10 de julio con Dr. Luis Paredes ha sido confirmada.', tiempo:'Hace 2 días', leida:false, icono:'✅', chip:'Info', chipCls:'chip-verde' },
    { id:'N-004', rol:'Paciente', tipo:'cancelacion', titulo:'Cita cancelada', descripcion:'La cita del 05 de junio con Dra. María Ríos fue cancelada.', tiempo:'Hace 3 semanas', leida:true, icono:'✕', chip:'Cancelada', chipCls:'chip-rojo' },
    { id:'N-005', rol:'Paciente', tipo:'disponible', titulo:'Resumen de consulta disponible', descripcion:'El resumen del 12 de mayo con Dr. Mendoza está listo para descargar.', tiempo:'Hace 1 mes', leida:true, icono:'📋', chip:'Archivo', chipCls:'chip-gris' },
    
    // Médicos
    { id:'N-006', rol:'Médico', tipo:'cambio', titulo:'Cita cancelada por paciente', descripcion:'El paciente Juan Pérez canceló su cita de mañana a las 09:00 AM.', tiempo:'Hace 1 hora', leida:false, icono:'❌', chip:'Alerta', chipCls:'chip-rojo' },
    { id:'N-007', rol:'Médico', tipo:'recordatorio', titulo:'Nueva cita programada', descripcion:'Se agendó una cita de consulta general para el paciente Luis Torres el 05 de Julio a las 11:00 AM.', tiempo:'Hace 3 horas', leida:false, icono:'📅', chip:'Nuevo', chipCls:'chip-azul' },
    { id:'N-008', rol:'Médico', tipo:'disponible', titulo:'Ficha clínica actualizada', descripcion:'La historia clínica de María García fue actualizada con el último informe.', tiempo:'Hace 1 día', leida:true, icono:'📋', chip:'Ficha', chipCls:'chip-gris' },

    // Administrativos
    { id:'N-009', rol:'Administrativo', tipo:'alerta', titulo:'Incidencia de puntualidad', descripcion:'Se registró una tardanza del Dr. Carlos Mendoza de 15 minutos en el turno mañana.', tiempo:'Hace 15 min', leida:false, icono:'⚠️', chip:'Incidencia', chipCls:'chip-rojo' },
    { id:'N-010', rol:'Administrativo', tipo:'confirmacion', titulo:'Campaña de recordatorios completada', descripcion:'Se enviaron 45 recordatorios automáticos por SMS y Correo con éxito.', tiempo:'Hace 2 horas', leida:false, icono:'✅', chip:'Sistema', chipCls:'chip-verde' },
    { id:'N-011', rol:'Administrativo', tipo:'recordatorio', titulo:'Respaldo de base de datos exitoso', descripcion:'El respaldo diario programado de la base de datos se completó correctamente.', tiempo:'Hace 6 horas', leida:true, icono:'💾', chip:'Backup', chipCls:'chip-gris' },

    // Gerente
    { id:'N-012', rol:'Gerente', tipo:'alerta', titulo:'Cambio de rol de usuario', descripcion:'Se modificó el rol de Ana Torres a Administrativo por el Gerente.', tiempo:'Hace 10 min', leida:false, icono:'🔐', chip:'Seguridad', chipCls:'chip-rojo' },
    { id:'N-013', rol:'Gerente', tipo:'disponible', titulo:'Reporte mensual de eficiencia', descripcion:'El reporte de puntualidad y cumplimiento médico del mes está listo para revisión.', tiempo:'Hace 1 hora', leida:false, icono:'📊', chip:'Reporte', chipCls:'chip-azul' },
    { id:'N-014', rol:'Gerente', tipo:'confirmacion', titulo:'Auditoría de accesos', descripcion:'Se detectaron 3 intentos fallidos de acceso desde una IP no registrada.', tiempo:'Hace 4 horas', leida:true, icono:'🛡️', chip:'Auditoría', chipCls:'chip-gris' }
  ],
  reminders: [
    { id:'R-001', fechaEnvio:'27 Jun 2025 08:00', paciente:'María García López', cita:'28 Jun 08:00', canal:'SMS', estado:'Entregado' },
    { id:'R-002', fechaEnvio:'27 Jun 2025 08:00', paciente:'María García López', cita:'28 Jun 08:00', canal:'Correo', estado:'Entregado' },
    { id:'R-003', fechaEnvio:'26 Jun 2025 08:00', paciente:'Juan Pérez Ramos', cita:'02 Jul 11:30', canal:'SMS', estado:'Entregado' },
    { id:'R-004', fechaEnvio:'26 Jun 2025 08:00', paciente:'Juan Pérez Ramos', cita:'02 Jul 11:30', canal:'Correo', estado:'Fallido' },
    { id:'R-005', fechaEnvio:'25 Jun 2025 08:00', paciente:'Ana Huanca Flores', cita:'10 Jul 15:00', canal:'SMS', estado:'Entregado' }
  ],
  accessLogs: [],
  configReminders: { antelacion:'24 horas antes', canales:'SMS y correo', reprogActivado:true, cancelActivado:true },
  nextId: { user:12, patient:6, appointment:8, diagnosis:4, history:5, notification:15, reminder:6 }
};

import { hoyStr } from './utils.js';

export function agregarNotificacion(rol, tipo, titulo, desc, icono, chip, chipCls) {
  const n = {
    id: 'N-' + String(mockDB.nextId.notification++).padStart(3, '0'),
    rol, tipo, titulo, descripcion: desc, tiempo: 'Hace unos segundos',
    leida: false, icono: icono || '📢', chip: chip || 'Nueva', chipCls: chipCls || 'chip-amarillo'
  };
  mockDB.notifications.unshift(n);
}

// ====================================================================
// ══ CRUD FUNCTIONS ══
// ====================================================================
export function agregarCitaMock(paciente, medico, especialidad, fecha, hora, motivo) {
  const cita = {
    id: 'C-' + String(mockDB.nextId.appointment++).padStart(3, '0'),
    fecha, hora, paciente, dni: '—',
    medico, especialidad, motivo,
    estado: 'Pendiente', registro: '—'
  };
  mockDB.appointments.push(cita);
  agregarNotificacion('Paciente', 'pendiente', 'Cita registrada', 'Tu cita con ' + medico + ' el ' + fecha + ' a las ' + hora + ' está pendiente de confirmación.', '📅', 'Pendiente', 'chip-amarillo');
  return cita;
}

export function cancelarCitaMock(idCita, motivo) {
  const cita = mockDB.appointments.find(c => c.id === idCita);
  if (!cita) return false;
  cita.estado = 'Cancelada';
  cita.registro = motivo;
  agregarNotificacion('Paciente', 'cancelacion', 'Cita cancelada', 'La cita del ' + cita.fecha + ' con ' + cita.medico + ' fue cancelada. Motivo: ' + motivo, '✕', 'Cancelada', 'chip-rojo');
  return true;
}

export function reprogramarCitaMock(idCita, nuevaFecha, nuevaHora) {
  const cita = mockDB.appointments.find(c => c.id === idCita);
  if (!cita) return false;
  cita.fecha = nuevaFecha;
  cita.hora = nuevaHora;
  cita.estado = 'Reprogramada';
  agregarNotificacion('Paciente', 'cambio', 'Cita reprogramada', 'Tu cita con ' + cita.medico + ' fue movida al ' + nuevaFecha + ' ' + nuevaHora + '.', '🔄', 'Cambio', 'chip-azul');
  return true;
}

export function confirmarCitaMock(idCita) {
  const cita = mockDB.appointments.find(c => c.id === idCita);
  if (!cita) return false;
  cita.estado = 'Confirmada';
  agregarNotificacion('Paciente', 'confirmacion', 'Cita confirmada', 'Tu cita del ' + cita.fecha + ' con ' + cita.medico + ' ha sido confirmada.', '✅', 'Confirmada', 'chip-verde');
  return true;
}

export function rechazarCitaMock(idCita) {
  const cita = mockDB.appointments.find(c => c.id === idCita);
  if (!cita) return false;
  cita.estado = 'Rechazada';
  cita.registro = 'Rechazada por el médico';
  agregarNotificacion('Paciente', 'cancelacion', 'Cita rechazada', 'La cita del ' + cita.fecha + ' con ' + cita.medico + ' fue rechazada. Contacta al médico para más detalles.', '✕', 'Rechazada', 'chip-rojo');
  return true;
}

export function getProximasCitasVencer() {
  const hoy = new Date();
  return mockDB.appointments.filter(c => {
    if (c.estado === 'Cancelada' || c.estado === 'Rechazada') return false;
    const partes = c.fecha.split(' ');
    const meses = { Ene: 0, Feb: 1, Mar: 2, Abr: 3, May: 4, Jun: 5, Jul: 6, Ago: 7, Sep: 8, Oct: 9, Nov: 10, Dic: 11 };
    const dia = parseInt(partes[0]);
    const mes = meses[partes[1]] || 0;
    const anio = parseInt(partes[2]) || 2025;
    const fechaCita = new Date(anio, mes, dia);
    const diff = (fechaCita - hoy) / (1000 * 60 * 60 * 24);
    return diff >= 0 && diff <= 3;
  });
}

export function guardarDiagnosticoMock(paciente, medico, fecha, diagnostico, tratamiento, medicamento, dosis, duracion, indicaciones, notas) {
  const d = {
    id: 'D-' + String(mockDB.nextId.diagnosis++).padStart(3, '0'),
    idCita: '—', paciente, medico, fecha,
    diagnostico, tratamiento, medicamento, dosis, duracion, indicaciones, notas
  };
  mockDB.diagnoses.push(d);
  mockDB.medicalHistory.push({
    id: 'H-' + String(mockDB.nextId.history++).padStart(3, '0'),
    paciente, fecha, medico, especialidad: '—',
    diagnostico, tratamiento, resultado: 'Atendida'
  });
  agregarNotificacion('Paciente', 'disponible', 'Atención registrada', 'El diagnóstico de ' + paciente + ' ha sido registrado correctamente.', '🩺', 'Completado', 'chip-verde');
  return d;
}

export function agregarPacienteMock(nombre, dni, telefono, email, medico) {
  if (mockDB.patients.some(p => p.dni === dni)) {
    return null;
  }
  const p = {
    id: 'P-' + String(mockDB.nextId.patient++).padStart(3, '0'),
    nombre, dni, telefono, email,
    ultimaConsulta: '—', proximaCita: '—',
    medicoTratante: medico, estado: 'Activo',
    fechaReg: hoyStr()
  };
  mockDB.patients.push(p);
  return p;
}

export function toggleEstadoUsuario(id) {
  const u = mockDB.users.find(user => user.id === id);
  if (!u) return;
  u.estado = u.estado === 'Activo' ? 'Inactivo' : 'Activo';
}
