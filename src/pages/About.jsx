import { Link } from 'react-router-dom';
import '../styles/About.css';

function About() {
  const techs = [
    { label: 'React 18', version: '18.2.0' },
    { label: 'Firebase', version: '10.7.0' },
    { label: 'Vite', version: '5.0.8' },
    { label: 'React Router', version: '6.20.0' },
  ];

  return (
    <div className="about-page">
      <nav className="about-navbar">
        <div className="nav-container">
          <h2>Palmeras Shop</h2>
          <Link to="/login" className="nav-link">← Volver al Login</Link>
        </div>
      </nav>

      <div className="about-container">
        <header className="about-header">
          <h1>🌴 Palmeras Shop</h1>
          <p className="subtitle">Un sistema simple de gestión de inventario</p>
        </header>

        <main className="about-content">
          <section>
            <h2>¿Qué es esto?</h2>
            <p>
              Palmeras Shop es una aplicación web para gestionar un inventario de plantas.
              Permite crear una cuenta, autenticarse y mantener un registro de palmeras
              incluyendo precio, stock y descripción.
            </p>
          </section>

          <section>
            <h2>Stack Tecnológico</h2>
            <div className="tech-list">
              {techs.map((tech, idx) => (
                <div key={idx} className="tech-badge">
                  <span>{tech.label}</span>
                  <small>v{tech.version}</small>
                </div>
              ))}
            </div>
            <p className="tech-note">
              El proyecto usa Firestore para la base de datos y Firebase Auth para la autenticación.
            </p>
          </section>

          <section>
            <h2>Funcionalidades</h2>
            <ul className="features-list">
              <li>Registro e inicio de sesión</li>
              <li>CRUD completo del inventario</li>
              <li>Gestión de stock en tiempo real</li>
              <li>Interfaz responsive</li>
              <li>Manejo seguro de sesiones</li>
            </ul>
          </section>

          <section>
            <h2>Estructura</h2>
            <p>El proyecto está dividido en:</p>
            <ul>
              <li><strong>src/components/</strong> - Componentes reutilizables</li>
              <li><strong>src/pages/</strong> - Páginas principales (Login, Dashboard)</li>
              <li><strong>src/context/</strong> - Context global para autenticación</li>
              <li><strong>src/styles/</strong> - Archivos CSS</li>
              <li><strong>src/utils/</strong> - Funciones de validación</li>
              <li><strong>src/hooks/</strong> - Custom hooks</li>
            </ul>
          </section>

          <section>
            <h2>Cómo Ejecutar</h2>
            <pre className="code-block">{`npm install
npm run dev`}</pre>
            <p className="note">
              Asegúrate de configurar las variables de entorno de Firebase en un archivo .env
            </p>
          </section>
        </main>

        <footer className="about-footer">
          <p>Palmeras Shop 🌴</p>
        </footer>
      </div>
    </div>
  );
}

export default About;
