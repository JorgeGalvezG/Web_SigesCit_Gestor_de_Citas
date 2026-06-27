# 🏥 SIGESCIT - Sistema de Gestión de Citas Médicas

**SIGESCIT** es una aplicación web interactiva y modular diseñada para optimizar el proceso de reserva, atención y administración de citas médicas. El sistema adapta dinámicamente su diseño visual (paleta de colores y menús de navegación) según el rol de usuario que inicia sesión: **Paciente**, **Médico** o **Administrativo**.

Este proyecto está construido como una SPA (Single Page Application) estática y moderna utilizando **Vite** para la gestión de dependencias y la recarga en caliente durante el desarrollo.

---

## 🚀 Guía de Ejecución y Desarrollo

### Requisitos Previos
Asegúrate de tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior).

### 1. Instalar Dependencias
Para descargar e instalar Vite y las herramientas de desarrollo, abre una terminal en la raíz del proyecto y ejecuta:
```bash
npm install
```

### 2. Iniciar el Servidor de Desarrollo
Para levantar el servidor local con recarga instantánea en caliente (HMR):
```bash
npm run dev
```
* La terminal te proporcionará una URL local (normalmente `http://localhost:5173`). Ábrela en tu navegador.
* Cualquier cambio que realices en el código HTML, CSS o JS se actualizará automáticamente en pantalla sin perder el estado del sistema.

### 3. Compilar para Producción
Para empaquetar y optimizar la aplicación para su despliegue final:
```bash
npm run build
```
* Generará una carpeta llamada `dist/` en la raíz del proyecto.
* El contenido de esta carpeta es 100% estático (HTML, CSS y JS unificados y minificados) y puede subirse directamente a plataformas como GitHub Pages, Netlify, Vercel o servidores Apache/Nginx.

---

## 🛠️ Control de Versiones con Git (Cómo subir cambios)

Para guardar y subir cada modificación que realices en el proyecto al repositorio remoto (GitHub, GitLab, etc.), sigue estos pasos:

### 1. Comprobar el estado de los archivos
Antes de guardar tus cambios, verifica qué archivos han sido modificados o agregados:
```bash
git status
```

### 2. Preparar los archivos (Stage)
Añade los archivos modificados al área de preparación. 
* Para preparar **todos** los cambios:
  ```bash
  git add .
  ```
* Para preparar un archivo específico (por ejemplo, solo la vista de agendar):
  ```bash
  git add src/modules/agendar.html
  ```

### 3. Confirmar los cambios (Commit)
Registra los cambios en tu historial local con un mensaje descriptivo y conciso:
```bash
git commit -m "feat: modularización de vistas y estilos con Vite"
```
* *Recomendación:* Usa prefijos semánticos en tus commits (`feat:` para nuevas características, `fix:` para corregir errores, `style:` para cambios estéticos en CSS, `docs:` para cambios en el README o documentación).

### 4. Subir los cambios (Push)
Envía tus confirmaciones locales al servidor remoto (reemplaza `main` por el nombre de tu rama si estás en otra diferente):
```bash
git push origin main
```

---

## 🧠 Lógica de Negocio e Información General

El sistema opera bajo un flujo de simulación de datos locales (`In-Memory Data Store`) ubicado en `src/js/db.js`. Esto emula el comportamiento de una base de datos real a través de operaciones síncronas sobre arreglos de JavaScript.

### Roles del Sistema y su Comportamiento:
1. **Paciente (Azul)**:
   * Puede ver sus próximas citas agendadas.
   * Agendar nuevas citas seleccionando especialidad, médico, fecha y rangos de horario.
   * Reprogramar citas seleccionando nuevos turnos o cancelarlas especificando el motivo.
   * Consultar su historial de atenciones médicas y descargar resúmenes en formato de texto.
2. **Médico (Verde)**:
   * Administra la agenda diaria (visualiza las citas programadas para el día de hoy).
   * Confirma o rechaza citas pendientes del día.
   * Realiza la consulta médica de pacientes ("Atender") registrando el diagnóstico, tratamiento, indicaciones y recetas asociadas.
   * Consulta el historial clínico completo de los pacientes atendidos.
3. **Administrativo (Morado)**:
   * Monitorea la eficiencia del cuerpo médico (tasas de puntualidad, asistencias y tardanzas acumuladas).
   * Administra el padrón de pacientes registrados en el sistema.
   * Gestiona y simula el envío masivo de recordatorios automatizados de citas.
   * Configura las políticas globales de seguridad de la base de datos y la matriz de permisos de usuarios.

---

## 📋 Especificación de Requerimientos

### Requerimientos Funcionales (RF)
* **RF-01: Autenticación Multi-Rol**: El sistema debe validar las credenciales de los usuarios en el login y adaptar dinámicamente el sidebar, colores institucionales y accesos según el rol de la cuenta.
* **RF-02: Verificación de Doble Factor (2FA)**: Tras ingresar el correo y la contraseña, el sistema debe solicitar un código de verificación de 6 dígitos (código demo `123456`) enviado al correo electrónico simulado del usuario.
* **RF-03: Registro de Cuentas**: Los nuevos usuarios deben poder crear cuentas completando sus datos personales (nombre, DNI, D.N., teléfono, correo, rol y contraseña). El sistema debe validar que el correo no esté duplicado y que la contraseña sea mayor a 8 caracteres.
* **RF-04: Agendamiento de Citas**: El paciente o administrador debe poder buscar médicos por nombre o especialidad, seleccionar una fecha en un calendario interactivo y elegir un horario disponible en turnos de mañana o tarde.
* **RF-05: Reprogramación y Cancelación**: Los usuarios autorizados deben poder cambiar la fecha/hora de sus citas programadas o cancelarlas del todo, solicitando un motivo de cancelación obligatorio para registrarlo en la auditoría.
* **RF-06: Diagnóstico y Receta**: El rol Médico debe poder registrar la ficha clínica de atención con campos de diagnóstico, descripción de tratamiento, medicamentos recomendados, dosis, duración y notas privadas.
* **RF-07: Centro de Notificaciones**: Los usuarios deben tener un buzón de alertas del sistema que registre eventos clave como citas reprogramadas, confirmadas, cancelaciones y resúmenes médicos listos.
* **RF-08: Gestión de Usuarios (Admin)**: El administrador debe poder suspender (bloquear) o reactivar cuentas de usuarios. Las cuentas inactivas no deben poder superar el proceso de login.
* **RF-09: Reporte de Eficiencia Médica (Admin)**: El sistema debe calcular porcentajes de puntualidad individuales y globales del cuerpo médico basándose en las horas de programación y finalización de citas.
* **RF-10: Auditoría de Accesos**: El sistema debe registrar un historial detallado de logs con los últimos intentos de login (exitosos o fallidos con su respectivo motivo) para control del administrador.
* **RF-11: Simulador de Recordatorios**: El sistema debe permitir al administrador simular el envío masivo de recordatorios (vía SMS o correo electrónico) y la liberación automática de turnos en base a tolerancia de retraso de los pacientes.

### Requerimientos No Funcionales (RNF)
* **RNF-01: Rendimiento**: La aplicación debe cargar en menos de 1.5 segundos en redes estándar gracias al pre-empaquetado optimizado de Vite.
* **RNF-02: UX / UI Premium**: La interfaz debe proveer transiciones dinámicas al cambiar entre módulos, efectos visuales tipo Glassmorphism en tarjetas de estadísticas y banners, alertas visuales no bloqueantes (Toasts) y animaciones de rebote (CSS Keyframes) al iniciar sesión.
* **RNF-03: Diseño Adaptable (Responsive)**: La interfaz gráfica debe adaptarse perfectamente a resoluciones móviles y desktops (hasta 320px de ancho mínimo), reestructurando el sidebar flotante interactivo y convirtiendo rejillas multidimensionales a listas verticales simples mediante Media Queries CSS.
* **RNF-04: Seguridad y Control de Acceso**: La navegación debe estar resguardada por una matriz de permisos que bloquee mediante software el acceso directo a módulos no permitidos para el rol del usuario autenticado (ej: Pacientes no pueden entrar a "Seguridad" ni "Eficiencia Médica").
* **RNF-05: Mantenimiento y Modularidad**: El proyecto debe separar rígidamente su estructura: layouts en plantillas HTML (`src/modules/`), estilos encapsulados en hojas CSS dedicadas (`src/css/`) y lógicas operativas aisladas en scripts JS (`src/js/`).
* **RNF-06: Compatibilidad de Navegadores**: La aplicación web debe ser compatible con las últimas versiones estables de Google Chrome, Mozilla Firefox, Microsoft Edge y Safari utilizando estándares HTML5, CSS3 y ES Modules nativos.

---

## 📂 Sitemap de la Estructura de Carpetas

```
D:\Proyectos_Personales\App_Gestor_Citas\
├── index.html                  # Plantilla HTML y cascarón principal (Shell)
├── package.json                # Dependencias de npm y scripts de ejecución
├── README.md                   # Documentación técnica (Este archivo)
├── .gitignore                  # Reglas de omisión de Git
├── src/
│   ├── main.js                 # Inicializador de la app, inyector de HTML y estilos
│   ├── css/                    # Estilos CSS segmentados
│   │   ├── base.css            # Reset, variables HSL, fuentes y transiciones globales
│   │   ├── sidebar.css         # Estilos y estados del menú de navegación lateral
│   │   ├── topbar.css          # Estilos del encabezado superior e indicador de rol
│   │   ├── cards.css           # Grid de estadísticas, hover effects y welcome banner
│   │   ├── tables.css          # Tablas de datos, chips e inputs buscadores
│   │   ├── calendar.css        # Cuadrícula mensual y selectores de horas
│   │   ├── modules.css         # Estilos específicos (notificaciones, logs, permisos)
│   │   └── modals.css          # Superposiciones modales y notificaciones Toast
│   ├── js/                     # Lógica en módulos Javascript
│   │   ├── db.js               # Mock Database y métodos CRUD del negocio
│   │   ├── config.js           # Configuraciones fijas de menús, títulos y control de accesos
│   │   ├── state.js            # Gestión de variables de estado global
│   │   ├── utils.js            # Manejo de modales genéricos, toasts y fechas
│   │   ├── navigation.js       # Router e intercambio dinámico de vistas y roles
│   │   ├── calendar.js         # Generación matemática del calendario interactivo
│   │   └── events.js           # Suscripción de eventos del DOM y flujos de simulación
│   └── modules/                # Componentes HTML individuales (Views)
│       ├── login.html          ├── registro.html      ├── dashboard.html
│       ├── agendar.html        ├── mis-citas.html     ├── historial.html
│       ├── notificaciones.html ├── eficiencia.html    ├── pacientes.html
│       ├── seguridad.html      ├── agenda-medico.html ├── diagnostico.html
│       ├── recordatorios.html  └── modals.html
```
