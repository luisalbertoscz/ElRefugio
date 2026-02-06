# Notas de Desarrollo

## Decisiones de Arquitectura

### Gestion de Estado
- Se utilizo Context API para estado de autenticacion en lugar de Redux ya que la aplicacion tiene estado global minimo
- Cada pagina gestiona su propio estado local para formularios
- El hook personalizado `useFormState` ayuda a reducir boilerplate en formularios

### Estructura de Componentes
- Se separaron PalmeraForm y PalmeraCard para evitar archivos de componentes masivos
- LoadingSpinner extraido para reutilizacion
- Rutas protegidas como un componente personalizado en lugar de un componente de orden superior

### Validacion
- Logica de validacion centralizada en `utils/validators.js`
- Codigos de error de Firebase mapeados a mensajes amigables en espanol
- Validacion del lado del cliente antes de enviar a Firebase

### Flujo de Datos
- El Dashboard obtiene todas las palmeras al montar con `useEffect`
- El envio de formulario desencadena una carga de datos fresca para mantener la interfaz sincronizada
- Sin listeners en tiempo real aun - el enfoque simple de refetch funciona para la escala necesaria

## Limitaciones Conocidas

1. Sin paginacion - carga todas las palmeras a la vez
2. Sin funcionalidad de busqueda/filtro aun
3. Validacion de imagen basica (solo intenta cargar y oculta en error)
4. Sin soporte offline
5. Sin estrategia de cache

## Mejoras Futuras

- Agregar paginacion a la lista de palmeras
- Implementar listeners en tiempo real con Firestore en lugar de refetch
- Agregar capacidades de busqueda/filtro
- Mejorar carga de imagen en lugar de solo URL
- Agregar pagina de perfil de usuario
- Implementar calificaciones/comentarios de productos
- Agregar funcionalidad de carrito

## Notas de Rendimiento

- React.StrictMode ayuda a detectar errores durante el desarrollo
- No se esperan problemas de rendimiento importantes dada la escala de datos
- Considere implementar desplazamiento virtual si la lista de palmeras crece significativamente

## Pruebas

- Las pruebas manuales cubren los flujos principales del usuario
- Se beneficiaria de pruebas unitarias en validadores
- Se necesitan pruebas E2E para flujos de autenticacion

## Configuracion de Firebase

Asegurate de que tu Firestore tenga:
- Coleccion: `palmeras`
  - Campos: nombre, descripcion, precio, cantidad, tipoPalmera, altura, imagenUrl, fechaCreacion
- Autenticacion habilitada para email/contraseña
