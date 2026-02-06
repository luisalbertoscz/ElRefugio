# Historial de Cambios

## [2.1.0] - 15 de Enero de 2024

### Cambios
- Refactorizacion del componente Dashboard para separar responsabilidades
- Extraccion de PalmeraForm y PalmeraCard en componentes separados
- Mejora en la gestion de estado de formularios con custom hook
- Mejor manejo de errores con banner de errores
- Documentacion de la pagina About simplificada

### Agregado
- Hook personalizado `useFormState` para manejo de formularios
- Utilidad `validators.js` para validacion de entrada
- Componente LoadingSpinner para estados de carga reutilizables
- Mensajes de error con mapeo adecuado de errores de Firebase
- Archivo .env.example con variables requeridas

### Corregido
- Mensajes de error inconsistente en formularios
- Experiencia pobre del estado de carga en rutas protegidas
- Logica duplicada de reinicio de formulario

## [2.0.0] - 10 de Enero de 2024

### Agregado
- Autenticacion de usuarios con Firebase
- Rutas protegidas con verificacion de rol
- Operaciones CRUD para inventario de palmeras
- Sincronizacion de datos en tiempo real con Firestore
- Dashboard con gestion de inventario
- Diseno de interfaz responsivo

### Cambios
- Migracion a patrones modernos de React (solo hooks)
- Actualizacion de estilos para mejor UX
- Mejora en la logica de validacion de formularios

## [1.0.0] - 5 de Enero de 2024

### Agregado
- Configuracion inicial del proyecto
- Flujo basico de autenticacion
- Estructura del Dashboard
- Estructura de estilos central
