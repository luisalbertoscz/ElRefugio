import { useState } from 'react';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';
import { auth } from '../firebase/config';
import {
  validateEmail,
  validatePassword,
  validatePasswordMatch,
  validateFormFields,
  getAuthErrorMessage,
} from '../utils/validators';
import '../styles/Auth.css';

function Register() {
  const [regData, setRegData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setRegData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errorMsg) setErrorMsg('');
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      if (!validateFormFields(regData.fullName, regData.email, regData.password, regData.confirmPassword)) {
        throw new Error('Por favor completa todos los campos');
      }

      if (!validateEmail(regData.email)) {
        throw new Error('Email inválido');
      }

      if (!validatePassword(regData.password)) {
        throw new Error('La contraseña debe tener al menos 6 caracteres');
      }

      if (!validatePasswordMatch(regData.password, regData.confirmPassword)) {
        throw new Error('Las contraseñas no coinciden');
      }

      const userCredential = await createUserWithEmailAndPassword(
        auth,
        regData.email,
        regData.password
      );

      await updateProfile(userCredential.user, {
        displayName: regData.fullName,
      });

      navigate('/dashboard');
    } catch (err) {
      const message = getAuthErrorMessage(err.code) || err.message;
      setErrorMsg(message);
      console.error('Register error:', err.code);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🌴 Palmeras Shop</h1>
          <p>Crea tu cuenta</p>
        </div>

        <form onSubmit={handleRegisterSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="fullName">Nombre Completo</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={regData.fullName}
              onChange={handleInputChange}
              placeholder="Tu nombre"
              disabled={isLoading}
              autoComplete="name"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={regData.email}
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
              value={regData.password}
              onChange={handleInputChange}
              placeholder="Mínimo 6 caracteres"
              disabled={isLoading}
              autoComplete="new-password"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={regData.confirmPassword}
              onChange={handleInputChange}
              placeholder="Confirma tu contraseña"
              disabled={isLoading}
              autoComplete="new-password"
            />
          </div>

          {errorMsg && <div className="error-message">{errorMsg}</div>}

          <button
            type="submit"
            disabled={isLoading}
            className="submit-btn"
          >
            {isLoading ? 'Registrando...' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;
