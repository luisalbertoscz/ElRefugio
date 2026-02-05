import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth, db } from '../firebase/config';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from 'firebase/firestore';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [palmeras, setPalmeras] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    cantidad: '',
    tipoPalmera: '',
    altura: '',
    imagenUrl: '',
  });

  useEffect(() => {
    loadPalmeras();
  }, []);

  const loadPalmeras = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'palmeras'));
      const data = querySnapshot.docs.map((doc) => {
        const d = doc.data() || {};
        return {
          id: doc.id,
          nombre: d.nombre || '',
          descripcion: d.descripcion || '',
          precio: typeof d.precio === 'number' ? d.precio : (d.precio ? Number(d.precio) : 0),
          cantidad: typeof d.cantidad === 'number' ? d.cantidad : (d.cantidad ? Number(d.cantidad) : 0),
          tipoPalmera: d.tipoPalmera || '',
          altura: d.altura || '',
          imagenUrl: d.imagenUrl || '',
          fechaCreacion: d.fechaCreacion || null,
        };
      });
      setPalmeras(data);
    } catch (err) {
      console.error('Error cargando palmeras:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.precio || !formData.cantidad) {
      alert('Por favor completa los campos requeridos');
      return;
    }

    // Validate numeric fields
    const precioNumCheck = parseFloat(formData.precio);
    const cantidadNumCheck = parseInt(formData.cantidad);
    if (isNaN(precioNumCheck) || precioNumCheck < 0) {
      alert('Ingrese un precio válido mayor o igual a 0');
      return;
    }
    if (isNaN(cantidadNumCheck) || cantidadNumCheck < 0) {
      alert('Ingrese una cantidad válida (0 o más)');
      return;
    }

    setLoading(true);
    try {
      if (editingId) {
        const docRef = doc(db, 'palmeras', editingId);
        // Normalize numeric fields before updating to avoid saving strings
        const payload = {
          ...formData,
          precio: formData.precio !== '' ? parseFloat(formData.precio) : 0,
          cantidad: formData.cantidad !== '' ? parseInt(formData.cantidad) : 0,
        };
        await updateDoc(docRef, payload);
        alert('Palmera actualizada correctamente');
        setEditingId(null);
      } else {
        await addDoc(collection(db, 'palmeras'), {
          ...formData,
          precio: parseFloat(formData.precio),
          cantidad: parseInt(formData.cantidad),
          fechaCreacion: new Date(),
        });
        alert('Palmera agregada correctamente');
      }
      setFormData({
        nombre: '',
        descripcion: '',
        precio: '',
        cantidad: '',
        tipoPalmera: '',
        altura: '',
        imagenUrl: '',
      });
      setShowForm(false);
      loadPalmeras();
    } catch (err) {
      console.error('Error guardando palmera:', err);
      alert('Error al guardar palmera');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (palmera) => {
    setFormData({
      nombre: palmera.nombre,
      descripcion: palmera.descripcion || '',
      precio: palmera.precio.toString(),
      cantidad: palmera.cantidad.toString(),
      tipoPalmera: palmera.tipoPalmera || '',
      altura: palmera.altura || '',
      imagenUrl: palmera.imagenUrl || '',
    });
    setEditingId(palmera.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta palmera?')) {
      setLoading(true);
      try {
        await deleteDoc(doc(db, 'palmeras', id));
        alert('Palmera eliminada correctamente');
        loadPalmeras();
      } catch (err) {
        console.error('Error eliminando palmera:', err);
        alert('Error al eliminar palmera');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      logout();
      navigate('/login');
    } catch (err) {
      console.error('Error cerrando sesión:', err);
    }
  };

  const handleCancel = () => {
    setFormData({
      nombre: '',
      descripcion: '',
      precio: '',
      cantidad: '',
      tipoPalmera: '',
      altura: '',
      imagenUrl: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>🌴 Dashboard - Palmeras Shop</h1>
          <div className="navbar-info">
            <span className="user-name">Hola, {user?.displayName || user?.email}</span>
            <button onClick={handleLogout} className="logout-btn">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Gestión de Palmeras</h2>
          {!showForm && (
            <button onClick={() => setShowForm(true)} className="add-btn">
              + Agregar Nueva Palmera
            </button>
          )}
        </div>

        {showForm && (
          <div className="form-card">
            <h3>{editingId ? 'Editar Palmera' : 'Nueva Palmera'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Nombre *</label>
                <input
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  placeholder="Ej: Palmera Areca"
                />
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  name="descripcion"
                  value={formData.descripcion}
                  onChange={handleInputChange}
                  placeholder="Descripción de la palmera"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Tipo de Palmera</label>
                  <input
                    type="text"
                    name="tipoPalmera"
                    value={formData.tipoPalmera}
                    onChange={handleInputChange}
                    placeholder="Ej: Areca"
                  />
                </div>

                <div className="form-group">
                  <label>Altura</label>
                  <input
                    type="text"
                    name="altura"
                    value={formData.altura}
                    onChange={handleInputChange}
                    placeholder="Ej: 1.5m"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Precio ($) *</label>
                  <input
                    type="number"
                    name="precio"
                    value={formData.precio}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    step="0.01"
                  />
                </div>

                <div className="form-group">
                  <label>Cantidad *</label>
                  <input
                    type="number"
                    name="cantidad"
                    value={formData.cantidad}
                    onChange={handleInputChange}
                    placeholder="0"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>URL de Imagen</label>
                <input
                  type="url"
                  name="imagenUrl"
                  value={formData.imagenUrl}
                  onChange={handleInputChange}
                  placeholder="https://ejemplo.com/imagen.jpg"
                />
                {formData.imagenUrl && (
                  <img
                    src={formData.imagenUrl}
                    alt="Vista previa"
                    className="image-preview"
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                )}
              </div>

              <div className="form-buttons">
                <button type="submit" disabled={loading} className="save-btn">
                  {loading ? 'Guardando...' : editingId ? 'Actualizar' : 'Guardar'}
                </button>
                <button type="button" onClick={handleCancel} className="cancel-btn">
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="palmeras-list">
          <h3>Inventario de Palmeras ({palmeras.length})</h3>
          {loading && <p>Cargando...</p>}
          {palmeras.length === 0 && !loading && (
            <p className="empty-message">No hay palmeras registradas</p>
          )}
          <div className="palmeras-grid">
            {palmeras.map((palmera) => (
              <div key={palmera.id} className="palmera-card">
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
                  <span className="palmera-precio">${Number(palmera.precio ?? 0).toFixed(2)}</span>
                </div>
                {palmera.descripcion && (
                  <p className="palmera-desc">{palmera.descripcion}</p>
                )}
                <div className="palmera-info">
                  {palmera.tipoPalmera && <p><strong>Tipo:</strong> {palmera.tipoPalmera}</p>}
                  {palmera.altura && <p><strong>Altura:</strong> {palmera.altura}</p>}
                  <p>
                    <strong>Stock:</strong>
                    <span className={Number(palmera.cantidad ?? 0) > 0 ? 'stock-ok' : 'stock-low'}>
                      {Number(palmera.cantidad ?? 0)} unidades
                    </span>
                  </p>
                </div>
                <div className="palmera-actions">
                  <button onClick={() => handleEdit(palmera)} className="edit-btn">
                    Editar
                  </button>
                  <button onClick={() => handleDelete(palmera.id)} className="delete-btn">
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
