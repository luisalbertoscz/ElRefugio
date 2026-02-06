/**
 * Validation utilities for form inputs
 */

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (pwd) => {
  return pwd && pwd.length >= 6;
};

export const validatePasswordMatch = (pwd, confirmPwd) => {
  return pwd === confirmPwd && validatePassword(pwd);
};

export const validateFormFields = (...fields) => {
  return fields.every(field => field && field.trim() !== '');
};

/**
 * Maps Firebase auth error codes to user-friendly messages
 */
export const getAuthErrorMessage = (errorCode) => {
  const errorMap = {
    'auth/user-not-found': 'Usuario no encontrado',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/invalid-email': 'Email inválido',
    'auth/email-already-in-use': 'Este email ya está registrado',
    'auth/weak-password': 'La contraseña es demasiado débil',
    'auth/network-request-failed': 'Error de conexión. Intenta nuevamente',
    'auth/invalid-credential': 'Credenciales inválidas',
  };
  return errorMap[errorCode] || 'Ha ocurrido un error. Intenta más tarde.';
};
