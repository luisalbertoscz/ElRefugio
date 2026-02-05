import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/About.css';

const About = () => {
  return (
    <div className="about-page">
      <nav className="about-navbar">
        <Link to="/login" className="nav-link">Volver a Login</Link>
      </nav>

      <div className="about-container">
        <header className="about-header">
          <h1>🌴 Palmeras Shop</h1>
          <p className="subtitle">Plataforma de Gestión y Venta de Palmeras</p>
        </header>

        <main className="about-content">
          <section>
            <h2>Descripción General del Proyecto</h2>
            <p>
              Palmeras Shop es una aplicación web desarrollada en React JS que permite
              a los usuarios registrarse, autenticarse y gestionar un inventario de palmeras
              para la venta. La aplicación integra autenticación de usuarios, gestión de datos
              en tiempo real con Firebase, y una interfaz intuitiva para el manejo del inventario.
            </p>
          </section>

          <section>
            <h2>Tecnologías Utilizadas</h2>
            <div className="tech-grid">
              <div className="tech-item">
                <h3>Frontend</h3>
                <ul>
                  <li><strong>React 18.2.0</strong> - Librería UI</li>
                  <li><strong>React Router DOM 6.20</strong> - Enrutamiento</li>
                  <li><strong>Vite</strong> - Build tool</li>
                  <li><strong>CSS3 Nativo</strong> - Estilos</li>
                </ul>
              </div>
              <div className="tech-item">
                <h3>Backend & Base de Datos</h3>
                <ul>
                  <li><strong>Firebase 10.7.0</strong> - Backend as a Service</li>
                  <li><strong>Firebase Authentication</strong> - Gestión de usuarios</li>
                  <li><strong>Firestore</strong> - Base de datos NoSQL</li>
                </ul>
              </div>
              <div className="tech-item">
                <h3>Herramientas</h3>
                <ul>
                  <li><strong>Git & GitHub</strong> - Control de versiones</li>
                  <li><strong>Visual Studio Code</strong> - Editor</li>
                  <li><strong>Context API</strong> - Gestión de estado global</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2>Estructura del Proyecto</h2>
            <pre className="code-block">{`proyecto/
├── src/
│   ├── components/          # Componentes reutilizables
│   ├── pages/              # Páginas principales
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   └── About.jsx
│   ├── context/            # Contexto global
│   │   └── AuthContext.jsx
│   ├── firebase/           # Configuración Firebase
│   │   └── config.js
│   ├── styles/             # Archivos CSS
│   │   ├── App.css
│   │   ├── Auth.css
│   │   ├── Dashboard.css
│   │   └── About.css
│   ├── App.jsx             # Componente principal
│   └── main.jsx            # Punto de entrada
├── index.html
├── package.json
└── vite.config.js`}</pre>
          </section>

          <section>
            <h2>Implementación del AuthContext</h2>
            <p>
              El AuthContext es un proveedor global de contexto que gestiona el estado
              de autenticación de la aplicación. Proporciona:
            </p>
            <ul>
              <li><strong>user</strong> - Objeto del usuario autenticado o null</li>
              <li><strong>loading</strong> - Estado de carga durante la autenticación</li>
              <li><strong>error</strong> - Mensaje de error si alguno ocurre</li>
              <li><strong>logout()</strong> - Función para cerrar sesión</li>
            </ul>
            <p>
              Se utiliza el hook `useAuth()` en los componentes para acceder a esta información
              de forma global sin necesidad de pasar props múltiples niveles.
            </p>
          </section>

          <section>
            <h2>Manejo de Sesión</h2>
            <p>
              La sesión del usuario se maneja a través de:
            </p>
            <ul>
              <li><strong>Firebase Authentication</strong> - Almacena credenciales de forma segura</li>
              <li><strong>onAuthStateChanged</strong> - Listener que detecta cambios en la autenticación</li>
              <li><strong>AuthContext</strong> - Distribuye el estado de autenticación a toda la app</li>
              <li><strong>Protected Routes</strong> - Componentes que validan sesión antes de renderizar</li>
            </ul>
          </section>

          <section>
            <h2>Operaciones CRUD de Palmeras</h2>
            <p>
              El Dashboard permite realizar las siguientes operaciones sobre el inventario:
            </p>
            <ul>
              <li><strong>Create (C):</strong> Agregar nuevas palmeras con formulario</li>
              <li><strong>Read (R):</strong> Ver lista actualizada de palmeras en tiempo real</li>
              <li><strong>Update (U):</strong> Editar información de palmeras existentes</li>
              <li><strong>Delete (D):</strong> Eliminar palmeras del inventario</li>
            </ul>
            <p>
              Todos los datos se almacenan en Firestore y se mantienen sincronizados
              con la interfaz en tiempo real.
            </p>
          </section>

          <section>
            <h2>Decisiones Técnicas Relevantes</h2>
            <ul>
              <li>
                <strong>Vite vs Create React App:</strong> Se eligió Vite por su mayor velocidad
                en desarrollo y build más rápido.
              </li>
              <li>
                <strong>Firestore vs Realtime Database:</strong> Se utilizó Firestore por su
                mejor escalabilidad y sintaxis más moderna.
              </li>
              <li>
                <strong>Context API:</strong> Se usó Context API en lugar de Redux por la
                simplicidad del estado global requerido.
              </li>
              <li>
                <strong>CSS Nativo:</strong> Se implementó CSS puro para mantener el proyecto
                sin dependencias innecesarias y total control del styling.
              </li>
              <li>
                <strong>Variables de Entorno:</strong> Se utilizan variables VITE_ para
                las credenciales de Firebase de forma segura.
              </li>
            </ul>
          </section>

          <section>
            <h2>Dificultades Encontradas y Soluciones</h2>
            <ul>
              <li>
                <strong>Dificultad:</strong> Sincronización de estado entre componentes
                <br />
                <strong>Solución:</strong> Implementar AuthContext para estado global
              </li>
              <li>
                <strong>Dificultad:</strong> Protección de rutas privadas
                <br />
                <strong>Solución:</strong> Crear componente ProtectedRoute que valida
                si el usuario está autenticado
              </li>
              <li>
                <strong>Dificultad:</strong> Manejo de errores en formularios
                <br />
                <strong>Solución:</strong> Validaciones cliente antes de enviar a Firebase
                y manejo de código de errores específicos
              </li>
              <li>
                <strong>Dificultad:</strong> Refrescar datos en tiempo real
                <br />
                <strong>Solución:</strong> Usar listeners de Firestore en useEffect
              </li>
            </ul>
          </section>

          <section>
            <h2>Instalación y Ejecución</h2>
            <p>Instrucciones para ejecutar el proyecto localmente:</p>
            <pre className="code-block">{`# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>
cd proyecto

# Instalar dependencias
npm install

# Crear archivo .env con las credenciales de Firebase
VITE_FIREBASE_API_KEY=<tu_api_key>
VITE_FIREBASE_AUTH_DOMAIN=<tu_auth_domain>
VITE_FIREBASE_PROJECT_ID=<tu_project_id>
VITE_FIREBASE_STORAGE_BUCKET=<tu_storage_bucket>
VITE_FIREBASE_MESSAGING_SENDER_ID=<tu_messaging_sender_id>
VITE_FIREBASE_APP_ID=<tu_app_id>

# Ejecutar en modo desarrollo
npm run dev

# Compilar para producción
npm run build`}</pre>
          </section>

          <section className="features">
            <h2>Características Principales</h2>
            <ul>
              <li>✅ Autenticación segura con Firebase</li>
              <li>✅ Registro e inicio de sesión de usuarios</li>
              <li>✅ Dashboard con CRUD completo de palmeras</li>
              <li>✅ Gestión de inventario en tiempo real</li>
              <li>✅ Interfaz responsive y intuitiva</li>
              <li>✅ Estilos CSS modernos con Flexbox/Grid</li>
              <li>✅ Manejo robusto de errores</li>
              <li>✅ Sesión persistente de usuarios</li>
            </ul>
          </section>
        </main>

        <footer className="about-footer">
          <p>Palmeras Shop &copy; 2024 - Trabajo Final Integrador React JS</p>
        </footer>
      </div>
    </div>
  );
};

export default About;
