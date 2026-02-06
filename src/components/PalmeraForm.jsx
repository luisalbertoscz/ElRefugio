import { useState, useEffect } from 'react';

const INITIAL_FORM_STATE = {
  nombre: '',
  descripcion: '',
  precio: '',
  cantidad: '',
  tipoPalmera: '',
  altura: '',
  imagenUrl: '',
};

export default function PalmeraForm({ 
  palmera, 
  isSubmitting, 
  onSubmit, 
  onCancel 
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [imageLoadError, setImageLoadError] = useState(false);

  useEffect(() => {
    if (palmera) {
      setFormData({
        nombre: palmera.nombre,
        descripcion: palmera.descripcion || '',
        precio: palmera.precio.toString(),
        cantidad: palmera.cantidad.toString(),
        tipoPalmera: palmera.tipoPalmera || '',
        altura: palmera.altura || '',
        imagenUrl: palmera.imagenUrl || '',
      });
    } else {
      setFormData(INITIAL_FORM_STATE);
    }
    setImageLoadError(false);
  }, [palmera]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.nombre.trim()) {
      alert('El nombre es obligatorio');
      return;
    }

    const precio = parseFloat(formData.precio);
    if (isNaN(precio) || precio < 0) {
      alert('Ingrese un precio válido');
      return;
    }

    const cantidad = parseInt(formData.cantidad);
    if (isNaN(cantidad) || cantidad < 0) {
      alert('Ingrese una cantidad válida');
      return;
    }

    onSubmit({
      ...formData,
      precio,
      cantidad,
    });
  };

  const isEditing = !!palmera;

  return (
    <div className="form-card">
      <h3>{isEditing ? 'Editar Palmera' : 'Nueva Palmera'}</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            id="nombre"
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            placeholder="Ej: Palmera Areca"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            placeholder="Descripción de la palmera"
            disabled={isSubmitting}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="tipoPalmera">Tipo</label>
            <input
              id="tipoPalmera"
              type="text"
              name="tipoPalmera"
              value={formData.tipoPalmera}
              onChange={handleChange}
              placeholder="Ej: Areca"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="altura">Altura</label>
            <input
              id="altura"
              type="text"
              name="altura"
              value={formData.altura}
              onChange={handleChange}
              placeholder="Ej: 1.5m"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="precio">Precio ($) *</label>
            <input
              id="precio"
              type="number"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              disabled={isSubmitting}
            />
          </div>

          <div className="form-group">
            <label htmlFor="cantidad">Cantidad *</label>
            <input
              id="cantidad"
              type="number"
              name="cantidad"
              value={formData.cantidad}
              onChange={handleChange}
              placeholder="0"
              disabled={isSubmitting}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="imagenUrl">URL de Imagen</label>
          <input
            id="imagenUrl"
            type="url"
            name="imagenUrl"
            value={formData.imagenUrl}
            onChange={handleChange}
            placeholder="https://ejemplo.com/imagen.jpg"
            disabled={isSubmitting}
          />
          {formData.imagenUrl && !imageLoadError && (
            <img
              src={formData.imagenUrl}
              alt="Vista previa"
              className="image-preview"
              onError={() => setImageLoadError(true)}
            />
          )}
        </div>

        <div className="form-buttons">
          <button type="submit" disabled={isSubmitting} className="save-btn">
            {isSubmitting ? 'Guardando...' : isEditing ? 'Actualizar' : 'Guardar'}
          </button>
          <button 
            type="button" 
            onClick={onCancel} 
            className="cancel-btn"
            disabled={isSubmitting}
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
}
