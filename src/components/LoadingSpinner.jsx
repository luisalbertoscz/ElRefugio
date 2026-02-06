import '../styles/loading.css';

export default function LoadingSpinner({ message = 'Cargando...' }) {
  return (
    <div className="spinner-container">
      <div className="spinner-ring"></div>
      <p>{message}</p>
    </div>
  );
}
