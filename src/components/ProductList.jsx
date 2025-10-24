import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import '../styles/ProductList.css';

const ProductList = ({ onEdit }) => {
  const { products, deleteProduct, updateStock } = useInventory();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getFilteredProducts = () => {
    let filtered = products;

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.categoria.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrar por estado de stock
    switch (filter) {
      case 'outOfStock':
        return filtered.filter(p => p.stock === 0);
      case 'lowStock':
        return filtered.filter(p => p.stock > 0 && p.stock <= p.stockMinimo);
      case 'inStock':
        return filtered.filter(p => p.stock > p.stockMinimo);
      default:
        return filtered;
    }
  };

  const getStockStatus = (product) => {
    if (product.stock === 0) return 'out-of-stock';
    if (product.stock <= product.stockMinimo) return 'low-stock';
    return 'in-stock';
  };

  const getStockLabel = (product) => {
    if (product.stock === 0) return 'Agotado';
    if (product.stock <= product.stockMinimo) return 'Stock Bajo';
    return 'Disponible';
  };

  const handleDelete = (product) => {
    if (window.confirm(`¿Está seguro de eliminar "${product.nombre}"?`)) {
      deleteProduct(product.id);
    }
  };

  const handleStockAdjustment = (productId, adjustment) => {
    updateStock(productId, adjustment);
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="product-list-container">
      <div className="product-list-header">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-buttons">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            Todos ({products.length})
          </button>
          <button
            className={`filter-btn ${filter === 'inStock' ? 'active' : ''}`}
            onClick={() => setFilter('inStock')}
          >
            Disponibles ({products.filter(p => p.stock > p.stockMinimo).length})
          </button>
          <button
            className={`filter-btn ${filter === 'lowStock' ? 'active' : ''}`}
            onClick={() => setFilter('lowStock')}
          >
            Stock Bajo ({products.filter(p => p.stock > 0 && p.stock <= p.stockMinimo).length})
          </button>
          <button
            className={`filter-btn ${filter === 'outOfStock' ? 'active' : ''}`}
            onClick={() => setFilter('outOfStock')}
          >
            Agotados ({products.filter(p => p.stock === 0).length})
          </button>
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No se encontraron productos</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-header">
                <h3 className="product-name">{product.nombre}</h3>
                <span className={`stock-badge ${getStockStatus(product)}`}>
                  {getStockLabel(product)}
                </span>
              </div>

              <div className="product-details">
                <div className="product-info">
                  <span className="info-label">Categoría:</span>
                  <span className="info-value">{product.categoria}</span>
                </div>
                
                <div className="product-info">
                  <span className="info-label">Precio:</span>
                  <span className="info-value price">${product.precio.toFixed(2)}</span>
                </div>
                
                <div className="product-info">
                  <span className="info-label">Stock:</span>
                  <span className={`info-value stock ${getStockStatus(product)}`}>
                    {product.stock} unidades
                  </span>
                </div>
                
                <div className="product-info">
                  <span className="info-label">Stock Mínimo:</span>
                  <span className="info-value">{product.stockMinimo}</span>
                </div>

                <div className="product-info">
                  <span className="info-label">Valor Total:</span>
                  <span className="info-value">${(product.precio * product.stock).toFixed(2)}</span>
                </div>
              </div>

              <div className="stock-adjustment">
                <button
                  className="stock-btn decrease"
                  onClick={() => handleStockAdjustment(product.id, -1)}
                  disabled={product.stock === 0}
                >
                  -
                </button>
                <span className="stock-display">{product.stock}</span>
                <button
                  className="stock-btn increase"
                  onClick={() => handleStockAdjustment(product.id, 1)}
                >
                  +
                </button>
              </div>

              <div className="product-actions">
                <button
                  className="btn-edit"
                  onClick={() => onEdit(product)}
                >
                  Editar
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDelete(product)}
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;
