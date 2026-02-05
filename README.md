# 🌴 Palmeras Shop

Aplicación web de gestión y venta de palmeras desarrollada con React JS. Un proyecto final integrador que aplica los conceptos fundamentales de React, autenticación, enrutamiento y gestión de datos.

## 📋 Descripción del Proyecto

Palmeras Shop es una plataforma completa que permite a los usuarios:
- **Registrarse** y crear una cuenta personal
- **Autenticarse** mediante Firebase Authentication
- **Acceder a un Dashboard** protegido para gestionar inventario
- **Realizar operaciones CRUD** completas sobre un catálogo de palmeras
- **Mantener sesión** de forma persistente

La aplicación integra tecnologías modernas como React Router DOM, Firebase, Context API y CSS3 nativo, demostrando todos los conceptos trabajados durante el curso.

## 🛠️ Tecnologías Utilizadas

### Frontend
- **React 18.2.0** - Librería de interfaz de usuario
- **React Router DOM 6.20** - Enrutamiento de páginas
- **Vite** - Build tool rápido y moderno
- **CSS3 Nativo** - Estilos responsivos sin librerías externas

### Backend y Base de Datos
- **Firebase 10.7.0** - Plataforma backend como servicio
- **Firebase Authentication** - Gestión segura de usuarios
- **Firestore** - Base de datos NoSQL en tiempo real

### Herramientas
- **Context API** - Gestión de estado global (AuthContext)
- **Git & GitHub** - Control de versiones
- **Visual Studio Code** - Editor de código

## 📁 Estructura del Proyecto

```
proyecto/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx      # Componente para proteger rutas privadas
│   ├── pages/
│   │   ├── Login.jsx               # Página de inicio de sesión
│   │   ├── Register.jsx            # Página de registro
│   │   ├── Dashboard.jsx           # Panel principal con CRUD
│   │   └── About.jsx               # Información del proyecto
│   ├── context/
│   │   └── AuthContext.jsx         # Contexto global de autenticación
│   ├── firebase/
│   │   └── config.js               # Configuración de Firebase
│   ├── styles/
│   │   ├── App.css                 # Estilos globales
│   │   ├── Auth.css                # Estilos Login/Register
│   │   ├── Dashboard.css           # Estilos Dashboard
│   │   └── About.css               # Estilos página About
│   ├── App.jsx                     # Componente principal con rutas
│   └── main.jsx                    # Punto de entrada
├── index.html                      # HTML principal
├── package.json                    # Dependencias y scripts
├── vite.config.js                  # Configuración de Vite
├── .env.example                    # Template de variables de entorno
└── README.md                       # Este archivo
```

## 🚀 Instalación y Ejecución

### Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- Cuenta en Firebase

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/tu-usuario/palmeras-shop.git
cd proyecto
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto con tus credenciales de Firebase:

```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

Puedes obtener estas credenciales desde la consola de Firebase:
- Ve a [Firebase Console](https://console.firebase.google.com/)
- Selecciona o crea un proyecto
- Ve a Project Settings
- Copia las credenciales en la sección de configuración

4. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

5. **Compilar para producción**
```bash
npm run build
```

## 📱 Características Principales

### 🔐 Autenticación
- Registro de nuevos usuarios con validación de contraseña
- Inicio de sesión con email y contraseña
- Manejo seguro de credenciales con Firebase
- Persistencia de sesión automática
- Cierre de sesión seguro

### 📊 Dashboard
- Panel principal solo accesible después de autenticarse
- Interfaz intuitiva para gestionar inventario
- formulario dinámico para agregar/editar palmeras

### 🎋 CRUD de Palmeras
- **Create**: Agregar nuevas palmeras con detalles (nombre, tipo, altura, precio, stock)
- **Read**: Ver lista completa de palmeras en tiempo real
- **Update**: Editar información de palmeras existentes
- **Delete**: Eliminar palmeras del inventario con confirmación

### 🧭 Navegación
- Rutas públicas: Login, Registro, About
- Rutas privadas: Dashboard (protegidas por AuthContext)
- Redirección automática a login si no hay sesión
- Link a página de información desde cualquier parte

## 🔐 Implementación del AuthContext

El AuthContext es el corazón de la gestión de autenticación:

```jsx
import { useAuth } from './context/AuthContext';

// En cualquier componente:
const { user, loading, error, logout } = useAuth();

// user: objeto del usuario autenticado o null
// loading: booleano que indica si se está validando sesión
// error: mensaje de error si alguno ocurre
// logout: función para cerrar sesión
```

### Características del Context:
- Escucha cambios de autenticación con `onAuthStateChanged`
- Distribuye estado de forma global sin prop drilling
- Hook personalizado `useAuth()` para acceso fácil
- Validación automática de sesión al cargar la app

## 🎨 Estilos CSS

El proyecto utiliza **CSS3 nativo** con:
- **Flexbox y CSS Grid** para layouts responsivos
- **Gradientes lineales** para efectos modernos
- **Transiciones y animaciones** suaves
- **Media queries** para diseño responsive
- **Paleta de colores coherente** (púrpura, azul, verde)
- **Componentes visuales consistentes** (botones, tarjetas, formularios)

## ⚙️ Decisiones Técnicas

### ¿Por qué Vite en lugar de Create React App?
- Inicialización más rápida en desarrollo
- Build más rápido para producción
- Menor tamaño de bundle final
- Mejor experiencia de desarrollo

### ¿Por qué Firestore en lugar de Realtime Database?
- Mejor escalabilidad para aplicaciones medianas
- Sintaxis más moderna y intuitiva
- Índices automáticos y búsquedas más eficientes
- Estructura de datos más flexible (colecciones y documentos)

### ¿Por qué Context API en lugar de Redux?
- Para este proyecto, la complejidad de estado es baja
- Context API es suficiente para manejar la autenticación
- Reduce dependencias del proyecto
- Curva de aprendizaje más suave

### ¿Por qué CSS nativo?
- Cumple el requisito del trabajo
- Total control sobre el styling
- Sin dependencias de librerías CSS
- Mejor rendimiento

## 📌 Consideraciones Generales

### Variables de Entorno
- **NUNCA** commits `.env` al repositorio
- Usa `.env.example` para documentar variables necesarias
- En producción, configura variables en la plataforma de hosting

### Seguridad
- Las credenciales de Firebase van en variables de entorno
- Las contraseñas se validan localmente y se envían de forma segura
- Los tokens de autenticación los maneja Firebase

### Rendimiento
- El estado se carga una sola vez en la inicialización
- Los cambios en Firestore se sincronizan automáticamente
- Componentes optimizados sin renders innecesarios

## 🐛 Dificultades Encontradas y Soluciones

### Sincronización de Estado
**Problema**: Componentes sin acceso al estado de autenticación
**Solución**: Crear AuthContext y usar el hook `useAuth()` en componentes

### Protección de Rutas
**Problema**: Usuarios no autenticados podían acceder al Dashboard
**Solución**: Componente `ProtectedRoute` que valida sesión antes de renderizar

### Validación de Formularios
**Problema**: Errores confusos de Firebase sin procesar
**Solución**: Mapear códigos de error a mensajes en español claros

### Actualización en Tiempo Real
**Problema**: Datos no se actualizaban después de cambios en Firestore
**Solución**: Recargar datos después de cada operación CRUD

## 📦 Scripts Disponibles

```bash
npm run dev      # Ejecutar servidor de desarrollo
npm run build    # Compilar para producción
npm run preview  # Vista previa del build
```

## 🚀 Deployment (Opcional)

La aplicación puede desplegarse en:

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arrastra la carpeta 'dist' a Netlify
```

## 📚 Recursos Útiles

- [Documentación de React](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Router Documentation](https://reactrouter.com)
- [Vite Documentation](https://vitejs.dev)
- [MDN - CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)

## 👨‍💻 Autor

Nombre del Estudiante - Trabajo Final Integrador - Curso React JS

## 📄 Licencia

Este proyecto es parte de un trabajo educativo. 

---

**Última actualización**: Febrero 2024

Para más información o dudas, revisa la página [About](/about) dentro de la aplicación.
