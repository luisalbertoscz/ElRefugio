# Guía de Contribuciones

## Estructura de Commits

Este proyecto utiliza commits descriptivos y progresivos para documentar el desarrollo. Aquí se detalla cómo hacer commit correctamente:

### Formato de Mensajes de Commit

```
<tipo>: <descripción breve>

<descripción detallada opcional>

<referencias opcionales>
```

### Tipos de Commits

- **feat**: Nueva característica o feature
- **fix**: Corrección de bugs
- **refactor**: Cambios en la estructura del código sin alterar funcionalidad
- **style**: Cambios en estilos CSS
- **docs**: Cambios en documentación
- **chore**: Cambios en configuración o herramientas

### Ejemplos de Commits Buenos

```bash
# Feature de autenticación
git commit -m "feat: Implementar AuthContext para gestión global de sesión"

# Corrección en validación
git commit -m "fix: Validar email antes de enviar a Firebase"

# Estilos
git commit -m "style: Agregar gradiente a botón de login"

# Documentación
git commit -m "docs: Actualizar README con instrucciones de instalación"

# CRUD de palmeras
git commit -m "feat: Implementar operaciones CRUD completas en Dashboard

- Agregar formulario para crear palmeras
- Implementar edición de palmeras existentes
- Agregar funcionalidad de eliminación
- Sincronizar cambios con Firestore"
```

## Workflow de Desarrollo

1. **Crear rama** para tu feature
```bash
git checkout -b feature/nombre-feature
```

2. **Hacer cambios** y commits pequeños y descriptivos
```bash
git add .
git commit -m "feat: Descripción del cambio"
```

3. **Mergear** a master cuando esté completada
```bash
git checkout master
git merge feature/nombre-feature
```

## Estructura de Carpetas para Nuevas Características

### Si agregas un nuevo componente:
```
src/components/MiComponente.jsx
src/styles/MiComponente.css
```

### Si agregas una nueva página:
```
src/pages/MiPagina.jsx
src/styles/MiPagina.css
```

### Si agregas utilidades:
```
src/utils/miUtil.js
```

## Principios de Este Proyecto

- ✅ Commits pequeños y enfocados
- ✅ Mensajes claros en español
- ✅ Componentes reutilizables
- ✅ Estilos organizados por sección
- ✅ Documentación actualizada
- ✅ Sin archivos binarios o node_modules en commits

## Antes de Hacer Push

1. Verifica que el código esté limpio
2. Prueba que la aplicación funcione correctamente (`npm run dev`)
3. Asegúrate de que no haya archivos sin committed
4. Revisa tu mensaje de commit para claridad
