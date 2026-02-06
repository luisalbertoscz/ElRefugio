import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { auth, db } from '../firebase/config';
import PalmeraForm from '../components/PalmeraForm';
import PalmeraCard from '../components/PalmeraCard';
import LoadingSpinner from '../components/LoadingSpinner';
import '../styles/Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // State management
  const [palmeras, setPalmeras] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingPalmera, setEditingPalmera] = useState(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);

  // Load palmeras on mount
  useEffect(() => {
    loadPalmerasFromDB();
  }, []);

  // Fetch all palmeras from Firestore
  const loadPalmerasFromDB = async () => {
    setIsLoadingData(true);
    setErrorMsg(null);
    try {
      const q = query(collection(db, 'palmeras'), orderBy('nombre', 'asc'));
      const querySnapshot = await getDocs(q);
      const data = querySnapshot.docs.map(docSnapshot => ({
        id: docSnapshot.id,
        ...parseDocumentData(docSnapshot.data()),
      }));
      setPalmeras(data);
    } catch (err) {
      console.error('Error loading palmeras:', err);
      setErrorMsg('Error al cargar las palmeras');
    } finally {
      setIsLoadingData(false);
    }
  };

  // Parse Firestore document data with type safety
  const parseDocumentData = (doc) => ({
    nombre: doc.nombre || '',
    descripcion: doc.descripcion || '',
    precio: typeof doc.precio === 'number' ? doc.precio : parseFloat(doc.precio) || 0,
    cantidad: typeof doc.cantidad === 'number' ? doc.cantidad : parseInt(doc.cantidad) || 0,
    tipoPalmera: doc.tipoPalmera || '',
    altura: doc.altura || '',
    imagenUrl: doc.imagenUrl || '',
    fechaCreacion: doc.fechaCreacion || null,
  });

  // Handle form submission (create or update)
  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    try {
      if (editingPalmera) {
        // Update existing palmera
        const docRef = doc(db, 'palmeras', editingPalmera.id);
        await updateDoc(docRef, formData);
      } else {
        // Create new palmera
        await addDoc(collection(db, 'palmeras'), {
          ...formData,
          fechaCreacion: new Date(),
        });
      }
      setShowFormModal(false);
      setEditingPalmera(null);
      await loadPalmerasFromDB();
    } catch (err) {
      console.error('Error saving palmera:', err);
      setErrorMsg('Error al guardar la palmera');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle edit button click
  const handleEditClick = (palmera) => {
    setEditingPalmera(palmera);
    setShowFormModal(true);
  };

  // Handle delete button click
  const handleDeleteClick = async (palmeraId) => {
    setIsSubmitting(true);
    try {
      await deleteDoc(doc(db, 'palmeras', palmeraId));
      await loadPalmerasFromDB();
    } catch (err) {
      console.error('Error deleting palmera:', err);
      setErrorMsg('Error al eliminar la palmera');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle close form modal
  const handleCloseForm = () => {
    setShowFormModal(false);
    setEditingPalmera(null);
  };

  // Handle logout
  const handleLogoutClick = async () => {
    try {
      await signOut(auth);
      logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
      setErrorMsg('Error al cerrar sesión');
    }
  };

  const userName = user?.displayName || user?.email || 'Usuario';
  const palmCount = palmeras.length;

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>🌴 Dashboard</h1>
          <div className="navbar-info">
            <span className="user-name">Hola, {userName}</span>
            <button onClick={handleLogoutClick} className="logout-btn">
              Cerrar Sesión
            </button>
          </div>
        </div>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <div>
            <h2>Gestión de Palmeras</h2>
            <p className="subtitle">Total: {palmCount} palmera{palmCount !== 1 ? 's' : ''}</p>
          </div>
          {!showFormModal && (
            <button
              onClick={() => setShowFormModal(true)}
              className="add-btn"
            >
              + Agregar Palmera
            </button>
          )}
        </div>

        {errorMsg && (
          <div className="error-banner">
            <p>{errorMsg}</p>
            <button onClick={() => setErrorMsg(null)} className="close-btn">×</button>
          </div>
        )}

        {showFormModal && (
          <PalmeraForm
            palmera={editingPalmera}
            isSubmitting={isSubmitting}
            onSubmit={handleFormSubmit}
            onCancel={handleCloseForm}
          />
        )}

        <div className="palmeras-section">
          {isLoadingData ? (
            <LoadingSpinner message="Cargando inventario..." />
          ) : (
            <>
              {palmeras.length === 0 ? (
                <div className="empty-state">
                  <p>No hay palmeras registradas</p>
                  <p className="empty-hint">Comienza agregando tu primera palmera</p>
                </div>
              ) : (
                <div className="palmeras-grid">
                  {palmeras.map(palmera => (
                    <PalmeraCard
                      key={palmera.id}
                      palmera={palmera}
                      onEdit={handleEditClick}
                      onDelete={handleDeleteClick}
                      isLoading={isSubmitting}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
