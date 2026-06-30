// ====================================================================
// ══ APP CONFIGURATION (ROLES & PERMISSIONS) ══
// ====================================================================
export const CONFIG_ROLES = {
  'Paciente': {
    clase: '',
    nav: [
      { label: 'Principal', items: [
        { id:'dashboard',      icon:'⊞', texto:'Dashboard' },
      ]},
      { label: 'Mis citas', items: [
        { id:'agendar',        icon:'📅', texto:'Agendar cita' },
        { id:'mis-citas',      icon:'📋', texto:'Mis citas' },
        { id:'historial',      icon:'🕐', texto:'Historial' },
      ]},
      { label: 'Sistema', items: [
        { id:'notificaciones', icon:'🔔', texto:'Notificaciones', badge:'3' },
      ]},
    ],
    stats: [
      { lbl:'Citas este mes', num:'24', sub:'↑ 3 más que antes', cls:'c-rol', icon:'📅' },
      { lbl:'Confirmadas',    num:'18', chip:'chip-verde', chipTxt:'75%', cls:'c-verde', icon:'✅' },
      { lbl:'Pendientes',     num:'4',  chip:'chip-amarillo', chipTxt:'En espera', cls:'c-amarillo', icon:'⏳' },
      { lbl:'Canceladas',     num:'2',  chip:'chip-rojo',  chipTxt:'Este mes', cls:'c-rojo', icon:'❌' },
    ]
  },
  'Médico': {
    clase: 'rol-medico',
    nav: [
      { label: 'Principal', items: [
        { id:'dashboard',   icon:'⊞', texto:'Dashboard' },
      ]},
      { label: 'Mi agenda', items: [
        { id:'agenda-medico', icon:'📋', texto:'Agenda del día' },
        { id:'diagnostico',   icon:'🩺', texto:'Registrar diagnóstico' },
        { id:'historial',     icon:'🕐', texto:'Historial pacientes' },
      ]},
      { label: 'Sistema', items: [
        { id:'notificaciones', icon:'🔔', texto:'Notificaciones', badge:'2' },
      ]},
    ],
    stats: [
      { lbl:'Citas hoy',       num:'12', sub:'3 pendientes de inicio', cls:'c-rol', icon:'🩺' },
      { lbl:'Pacientes atend.',num:'8',  chip:'chip-verde', chipTxt:'Esta mañana', cls:'c-verde', icon:'👤' },
      { lbl:'En espera',       num:'4',  chip:'chip-amarillo', chipTxt:'Sala A', cls:'c-amarillo', icon:'⏰' },
      { lbl:'Canceladas hoy',  num:'0',  chip:'chip-gris', chipTxt:'Ninguna', cls:'c-rojo', icon:'✅' },
    ]
  },
  'Administrativo': {
    clase: 'rol-administrativo',
    nav: [
      { label: 'Principal', items: [
        { id:'dashboard',   icon:'⊞', texto:'Dashboard general' },
      ]},
      { label: 'Gestión', items: [
        { id:'pacientes',   icon:'👥', texto:'Gestión de pacientes' },
        { id:'mis-citas',   icon:'📋', texto:'Programación de citas' },
        { id:'historial',   icon:'🕐', texto:'Historial de atenciones' },
      ]},
      { label: 'Supervisión', items: [
        { id:'recordatorios', icon:'⏰', texto:'Recordatorios' },
        { id:'notificaciones', icon:'🔔', texto:'Notificaciones', badge:'5' },
      ]},
    ],
    stats: [
      { lbl:'Citas totales hoy', num:'56', sub:'↑ +8 vs ayer', cls:'c-rol', icon:'📊' },
      { lbl:'Pacientes activos', num:'1284', chip:'chip-verde', chipTxt:'Registrados', cls:'c-verde', icon:'👥' },
      { lbl:'Médicos en turno',  num:'4', chip:'chip-azul', chipTxt:'De 5 asignados', cls:'c-amarillo', icon:'🩺' },
      { lbl:'Incidencias hoy',   num:'1', chip:'chip-rojo', chipTxt:'Tardanza', cls:'c-rojo', icon:'⚠️' },
    ]
  },
  'Gerente': {
    clase: 'rol-administrativo',
    nav: [
      { label: 'Principal', items: [
        { id:'dashboard',   icon:'⊞', texto:'Dashboard general' },
      ]},
      { label: 'Gestión', items: [
        { id:'pacientes',   icon:'👥', texto:'Gestión de pacientes' },
        { id:'mis-citas',   icon:'📋', texto:'Programación de citas' },
        { id:'historial',   icon:'🕐', texto:'Historial de atenciones' },
      ]},
      { label: 'Supervisión', items: [
        { id:'eficiencia',    icon:'📊', texto:'Eficiencia médica' },
        { id:'seguridad',     icon:'🔐', texto:'Roles y seguridad' },
        { id:'recordatorios', icon:'⏰', texto:'Recordatorios' },
        { id:'notificaciones', icon:'🔔', texto:'Notificaciones', badge:'5' },
      ]},
    ],
    stats: [
      { lbl:'Citas totales hoy', num:'56', sub:'↑ +8 vs ayer', cls:'c-rol', icon:'📊' },
      { lbl:'Pacientes activos', num:'1284', chip:'chip-verde', chipTxt:'Registrados', cls:'c-verde', icon:'👥' },
      { lbl:'Médicos en turno',  num:'4', chip:'chip-azul', chipTxt:'De 5 asignados', cls:'c-amarillo', icon:'🩺' },
      { lbl:'Incidencias hoy',   num:'1', chip:'chip-rojo', chipTxt:'Tardanza', cls:'c-rojo', icon:'⚠️' },
    ]
  }
};

export const TITULOS = {
  login: 'Iniciar sesión',
  registro: 'Registro',
  dashboard: 'Dashboard',
  agendar: 'Agendar cita',
  'mis-citas': 'Citas',
  historial: 'Historial',
  notificaciones: 'Notificaciones',
  eficiencia: 'Eficiencia médica',
  pacientes: 'Gestión de pacientes',
  seguridad: 'Roles y seguridad',
  'agenda-medico': 'Agenda del médico',
  diagnostico: 'Registrar diagnóstico',
  recordatorios: 'Gestión de recordatorios'
};

export const ACCESO_MODULOS = {
  dashboard: ['Paciente', 'Médico', 'Administrativo', 'Gerente'],
  agendar: ['Paciente', 'Administrativo', 'Gerente'],
  'mis-citas': ['Paciente', 'Administrativo', 'Gerente'],
  historial: ['Paciente', 'Médico', 'Administrativo', 'Gerente'],
  notificaciones: ['Paciente', 'Médico', 'Administrativo', 'Gerente'],
  'agenda-medico': ['Médico'],
  diagnostico: ['Médico'],
  pacientes: ['Administrativo', 'Gerente'],
  eficiencia: ['Gerente'],
  seguridad: ['Gerente'],
  recordatorios: ['Administrativo', 'Gerente']
};
