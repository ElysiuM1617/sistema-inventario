import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import ProductList from '../components/ProductList';
import ProductForm from '../components/ProductForm';
import '../styles/Inventario.css';

const Inventario = () => {
  const { getInventoryStats } = useInventory();
  const [showForm, setShowForm] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const stats = getInventoryStats();

  const handleEdit = (product) => {
    setProductToEdit(product);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setProductToEdit(null);
  };

  return (
    <div className="inventario-page">
      <div className="page-header">
        <h1>Gestión de Inventario</h1>
        <button
          className="btn-primary"
          onClick={() => {
            setProductToEdit(null);
            setShowForm(true);
          }}
        >
          + Agregar Producto
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Productos</h3>
            <p className="stat-value">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Valor Total</h3>
            <p className="stat-value">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">⚠️</div>
          <div className="stat-content">
            <h3>Stock Bajo</h3>
            <p className="stat-value">{stats.lowStockProducts}</p>
          </div>
        </div>

        <div className="stat-card danger">
          <div className="stat-icon">❌</div>
          <div className="stat-content">
            <h3>Agotados</h3>
            <p className="stat-value">{stats.outOfStockProducts}</p>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={handleCloseForm}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ProductForm
              productToEdit={productToEdit}
              onClose={handleCloseForm}
            />
          </div>
        </div>
      )}

      <ProductList onEdit={handleEdit} />
    </div>
  );
};

export default Inventario;
