import React, { useState, useEffect } from 'react';
import { useInventory } from '../context/InventoryContext';
import { validateProduct } from '../services/api';
import '../styles/ProductForm.css';

const ProductForm = ({ productToEdit, onClose }) => {
  const { addProduct, updateProduct } = useInventory();
  
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    stock: '',
    categoria: '',
    stockMinimo: '5'
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (productToEdit) {
      setFormData({
        nombre: productToEdit.nombre,
        precio: productToEdit.precio.toString(),
        stock: productToEdit.stock.toString(),
        categoria: productToEdit.categoria,
        stockMinimo: productToEdit.stockMinimo.toString()
      });
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const productData = {
      nombre: formData.nombre.trim(),
      precio: parseFloat(formData.precio),
      stock: parseInt(formData.stock),
      categoria: formData.categoria.trim(),
      stockMinimo: parseInt(formData.stockMinimo)
    };

    const validation = validateProduct(productData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    if (productToEdit) {
      updateProduct(productToEdit.id, productData);
    } else {
      addProduct(productData);
    }

    handleReset();
    if (onClose) onClose();
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      precio: '',
      stock: '',
      categoria: '',
      stockMinimo: '5'
    });
    setErrors({});
  };

  const categorias = ['Laptops', 'Monitores', 'Accesorios', 'Audio', 'Componentes', 'Tablets', 'Smartphones'];

  return (
    <div className="product-form-container">
      <div className="form-header">
        <h2>{productToEdit ? 'Editar Producto' : 'Agregar Nuevo Producto'}</h2>
        {onClose && (
          <button className="close-btn" onClick={onClose}>×</button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-group">
          <label htmlFor="nombre">Nombre del Producto *</label>
          <input
            type="text"
            id="nombre"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className={errors.nombre ? 'error' : ''}
            placeholder="Ej: Laptop Lenovo ThinkPad"
          />
          {errors.nombre && <span className="error-message">{errors.nombre}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="precio">Precio ($) *</label>
            <input
              type="number"
              id="precio"
              name="precio"
              value={formData.precio}
              onChange={handleChange}
              className={errors.precio ? 'error' : ''}
              placeholder="0.00"
              step="0.01"
              min="0"
            />
            {errors.precio && <span className="error-message">{errors.precio}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="stock">Stock Inicial *</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className={errors.stock ? 'error' : ''}
              placeholder="0"
              min="0"
            />
            {errors.stock && <span className="error-message">{errors.stock}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="categoria">Categoría *</label>
            <select
              id="categoria"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className={errors.categoria ? 'error' : ''}
            >
              <option value="">Seleccione una categoría</option>
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {errors.categoria && <span className="error-message">{errors.categoria}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="stockMinimo">Stock Mínimo *</label>
            <input
              type="number"
              id="stockMinimo"
              name="stockMinimo"
              value={formData.stockMinimo}
              onChange={handleChange}
              placeholder="5"
              min="1"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-submit">
            {productToEdit ? 'Actualizar Producto' : 'Agregar Producto'}
          </button>
          <button type="button" className="btn-cancel" onClick={onClose || handleReset}>
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
