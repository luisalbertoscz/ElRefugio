# Palmeras Shop

Aplicacion simple para gestionar un inventario de palmeras. Construida con React y Firebase.

## Que contiene?

- Autenticacion de usuarios con Firebase
- Crear, leer, actualizar y eliminar palmeras en tu inventario
- Sincronizacion de datos en tiempo real
- Diseno responsivo

## Tecnologias Utilizadas

### Frontend
- React 18.2.0 - Libreria de interfaz de usuario
- React Router DOM 6.20 - Enrutamiento de paginas
- Vite - Build tool rapido y moderno
- CSS3 Nativo - Estilos responsivos sin librerias externas

### Backend y Base de Datos
- Firebase 10.7.0 - Plataforma backend como servicio
- Firebase Authentication - Gestion segura de usuarios
- Firestore - Base de datos NoSQL en tiempo real

### Herramientas
- Context API - Gestion de estado global (AuthContext)
- Git & GitHub - Control de versiones
- Visual Studio Code - Editor de codigo

## Estructura del Proyecto

proyecto/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx      # Componente para proteger rutas privadas
│   ├── pages/
│   │   ├── Login.jsx               # Pagina de inicio de sesion
│   │   ├── Register.jsx            # Pagina de registro
│   │   ├── Dashboard.jsx           # Panel principal con CRUD
│   │   └── About.jsx               # Informacion del proyecto
│   ├── context/
│   │   └── AuthContext.jsx         # Contexto global de autenticacion
│   ├── firebase/
│   │   └── config.js               # Configuracion de Firebase
│   ├── styles/
│   │   ├── App.css                 # Estilos globales
│   │   ├── Auth.css                # Estilos Login/Register
│   │   ├── Dashboard.css           # Estilos Dashboard
│   │   └── About.css               # Estilos pagina About
│   ├── App.jsx                     # Componente principal con rutas
│   └── main.jsx                    # Punto de entrada
├── index.html                      # HTML principal
├── package.json                    # Dependencias y scripts
├── vite.config.js                  # Configuracion de Vite
├── .env.example                    # Template de variables de entorno
└── README.md                       # Este archivo

## Instalacion y Ejecucion

Requisitos Previos
- Node.js (v14 o superior)
- npm o yarn
- Cuenta en Firebase

Pasos de Instalacion

1. Clonar el repositorio
```
git clone https://github.com/tu-usuario/palmeras-shop.git
cd proyecto
```

2. Instalar dependencias
```
npm install
```

3. Configurar variables de entorno

Crear un archivo .env en la raiz del proyecto con tus credenciales de Firebase:

```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

4. Ejecutar en modo desarrollo
```
npm run dev
```

La aplicacion se abrira en http://localhost:5173

5. Compilar para produccion
```
npm run build
```

## Caracteristicas Principales

Autenticacion
- Registro de nuevos usuarios con validacion de contrasena
- Inicio de sesion con email y contrasena
- Manejo seguro de credenciales con Firebase
- Persistencia de sesion automatica
- Cierre de sesion seguro

Dashboard
- Panel principal solo accesible despues de autenticarse
- Interfaz intuitiva para gestionar inventario
- formulario dinamico para agregar/editar palmeras

CRUD de Palmeras
- Create: Agregar nuevas palmeras con detalles (nombre, tipo, altura, precio, stock)
- Read: Ver lista completa de palmeras en tiempo real
- Update: Editar informacion de palmeras existentes
- Delete: Eliminar palmeras del inventario con confirmacion

Navegacion
- Rutas publicas: Login, Registro, About
- Rutas privadas: Dashboard (protegidas por AuthContext)
- Redireccion automatica a login si no hay sesion
- Link a pagina de informacion desde cualquier parte

Implementacion del AuthContext

El AuthContext es el corazon de la gestion de autenticacion.

Caracteristicas del Context:
- Escucha cambios de autenticacion con onAuthStateChanged
- Distribuye estado de forma global sin prop drilling
- Hook personalizado useAuth() para acceso facil
- Validacion automatica de sesion al cargar la app

Estilos CSS

El proyecto utiliza CSS3 nativo con:
- Flexbox y CSS Grid para layouts responsivos
- Gradientes lineales para efectos modernos
- Transiciones y animaciones suaves
- Media queries para diseno responsive
- Paleta de colores coherente

Decisiones Tecnicas

Por que Vite en lugar de Create React App?
- Inicializacion mas rapida en desarrollo
- Build mas rapido para produccion
- Menor tamano de bundle final
- Mejor experiencia de desarrollo

Por que Firestore en lugar de Realtime Database?
- Mejor escalabilidad para aplicaciones medianas
- Sintaxis mas moderna y intuitiva
- Indices automaticos y busquedas mas eficientes
- Estructura de datos mas flexible

Por que Context API en lugar de Redux?
- Para este proyecto, la complejidad de estado es baja
- Context API es suficiente para manejar la autenticacion
- Reduce dependencias del proyecto

Consideraciones Generales

Variables de Entorno
- NUNCA commites .env al repositorio
- Usa .env.example para documentar variables necesarias

Seguridad
- Las credenciales de Firebase van en variables de entorno
- Las contrasenas se validan localmente y se envian de forma segura

Dificultades Encontradas y Soluciones

Sincronizacion de Estado
Problema: Componentes sin acceso al estado de autenticacion
Solucion: Crear AuthContext y usar el hook useAuth() en componentes

Proteccion de Rutas
Problema: Usuarios no autenticados podian acceder al Dashboard
Solucion: Componente ProtectedRoute que valida sesion antes de renderizar

Validacion de Formularios
Problema: Errores confusos de Firebase sin procesar
Solucion: Mapear codigos de error a mensajes claros

Scripts Disponibles
```
npm run dev
npm run build
npm run preview
```

Deployment (Opcional)

Vercel (Recomendado)
```
npm install -g vercel
vercel
```

Netlify
```
npm run build
# Arrastra la carpeta 'dist' a Netlify
```

Recursos Utiles
- Documentacion de React: https://react.dev
- Firebase Documentation: https://firebase.google.com/docs
- React Router Documentation: https://reactrouter.com
- Vite Documentation: https://vitejs.dev
- MDN - CSS: https://developer.mozilla.org/en-US/docs/Web/CSS

Autor

Nombre del Estudiante - Trabajo Final Integrador - Curso React JS

Licencia

Este proyecto es parte de un trabajo educativo.

---

Ultima actualizacion: Febrero 2024

Para mas informacion o dudas, revisa la pagina About dentro de la aplicacion.
