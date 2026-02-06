// App configuration constants
export const APP_NAME = 'Palmeras Shop';
export const APP_EMOJI = '🌴';

// Firebase collections
export const COLLECTIONS = {
  PALMERAS: 'palmeras',
};

// Default form states
export const EMPTY_PALMERA = {
  nombre: '',
  descripcion: '',
  precio: '',
  cantidad: '',
  tipoPalmera: '',
  altura: '',
  imagenUrl: '',
};

// Validation rules
export const VALIDATION_RULES = {
  MIN_PASSWORD_LENGTH: 6,
  MAX_NAME_LENGTH: 100,
  MIN_PRICE: 0,
  MIN_QUANTITY: 0,
};

// Routes
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  ABOUT: '/about',
};

// Storage keys for localStorage
export const STORAGE_KEYS = {
  USER_PREFERENCE_THEME: 'app_theme_preference',
};
