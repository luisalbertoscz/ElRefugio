export default function PalmeraCard({ palmera, onEdit, onDelete, isLoading }) {
  const handleDelete = () => {
    const confirmed = window.confirm(
      `¿Eliminar "${palmera.nombre}"? Esta acción no se puede deshacer.`
    );
    if (confirmed) {
      onDelete(palmera.id);
    }
  };

  const stockStatus = Number(palmera.cantidad ?? 0) > 0 ? 'stock-ok' : 'stock-low';
  const stockLabel = Number(palmera.cantidad ?? 0) > 0 ? 'Disponible' : 'Agotado';

  return (
    <div className="palmera-card">
      {palmera.imagenUrl && (
        <div className="palmera-image">
          <img
            src={palmera.imagenUrl}
            alt={palmera.nombre}
            onError={(e) => (e.target.style.display = 'none')}
          />
        </div>
      )}
      <div className="palmera-header">
        <h4>{palmera.nombre}</h4>
        <span className="palmera-precio">
          ${Number(palmera.precio ?? 0).toFixed(2)}
        </span>
      </div>

      {palmera.descripcion && (
        <p className="palmera-desc">{palmera.descripcion}</p>
      )}

      <div className="palmera-info">
        {palmera.tipoPalmera && (
          <p>
            <strong>Tipo:</strong> {palmera.tipoPalmera}
          </p>
        )}
        {palmera.altura && (
          <p>
            <strong>Altura:</strong> {palmera.altura}
          </p>
        )}
        <p>
          <strong>Stock:</strong>
          <span className={`stock-badge ${stockStatus}`}>
            {Number(palmera.cantidad ?? 0)} {stockLabel}
          </span>
        </p>
      </div>

      <div className="palmera-actions">
        <button
          onClick={() => onEdit(palmera)}
          className="edit-btn"
          disabled={isLoading}
        >
          Editar
        </button>
        <button
          onClick={handleDelete}
          className="delete-btn"
          disabled={isLoading}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
}
