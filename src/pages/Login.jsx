import { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebase/config';
import { validateEmail, getAuthErrorMessage } from '../utils/validators';
import '../styles/Auth.css';

function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errorMsg) setErrorMsg('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      if (!credentials.email || !credentials.password) {
        throw new Error('Por favor completa todos los campos');
      }

      if (!validateEmail(credentials.email)) {
        throw new Error('Email inválido');
      }

      await signInWithEmailAndPassword(auth, credentials.email, credentials.password);
      navigate('/dashboard');
    } catch (err) {
      const message = getAuthErrorMessage(err.code) || err.message;
      setErrorMsg(message);
      console.error('Login error:', err.code);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🌴 Palmeras Shop</h1>
          <p>Inicia sesión en tu cuenta</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={credentials.email}
              onChange={handleInputChange}
              placeholder="tu@email.com"
              disabled={isLoading}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleInputChange}
              placeholder="Tu contraseña"
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>

          {errorMsg && <div className="error-message">{errorMsg}</div>}

          <button
            type="submit"
            disabled={isLoading}
            className="submit-btn"
          >
            {isLoading ? 'Ingresando...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            ¿No tienes cuenta? <Link to="/register">Crea una aquí</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
