import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { validateOrder } from '../services/api';
import '../styles/OrderForm.css';

const OrderForm = () => {
  const { products, createOrder } = useInventory();
  
  const [formData, setFormData] = useState({
    cliente: '',
    observaciones: ''
  });

  const [orderItems, setOrderItems] = useState([]);
  const [currentItem, setCurrentItem] = useState({
    productId: '',
    quantity: 1
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleItemChange = (e) => {
    const { name, value } = e.target;
    setCurrentItem(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value
    }));
  };

  const addItem = () => {
    if (!currentItem.productId) {
      alert('Por favor seleccione un producto');
      return;
    }

    const product = products.find(p => p.id === parseInt(currentItem.productId));
    
    if (!product) {
      alert('Producto no encontrado');
      return;
    }

    if (product.stock < currentItem.quantity) {
      alert(`Stock insuficiente. Disponible: ${product.stock} unidades`);
      return;
    }

    // Verificar si el producto ya está en el pedido
    const existingItemIndex = orderItems.findIndex(
      item => item.productId === parseInt(currentItem.productId)
    );

    if (existingItemIndex !== -1) {
      // Actualizar cantidad del item existente
      const newQuantity = orderItems[existingItemIndex].quantity + currentItem.quantity;
      
      if (product.stock < newQuantity) {
        alert(`Stock insuficiente. Disponible: ${product.stock} unidades`);
        return;
      }

      const updatedItems = [...orderItems];
      updatedItems[existingItemIndex].quantity = newQuantity;
      setOrderItems(updatedItems);
    } else {
      // Agregar nuevo item
      setOrderItems(prev => [...prev, {
        productId: parseInt(currentItem.productId),
        quantity: currentItem.quantity,
        nombre: product.nombre,
        precio: product.precio
      }]);
    }

    setCurrentItem({ productId: '', quantity: 1 });
  };

  const removeItem = (productId) => {
    setOrderItems(prev => prev.filter(item => item.productId !== productId));
  };

  const updateItemQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;

    const product = products.find(p => p.id === productId);
    if (product.stock < newQuantity) {
      alert(`Stock insuficiente. Disponible: ${product.stock} unidades`);
      return;
    }

    setOrderItems(prev => prev.map(item =>
      item.productId === productId ? { ...item, quantity: newQuantity } : item
    ));
  };

  const calculateTotal = () => {
    return orderItems.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      cliente: formData.cliente,
      observaciones: formData.observaciones,
      items: orderItems.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      }))
    };

    const validation = validateOrder(orderData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const result = createOrder(orderData);
    
    if (result) {
      // Limpiar formulario
      setFormData({ cliente: '', observaciones: '' });
      setOrderItems([]);
      setErrors({});
    }
  };

  const availableProducts = products.filter(p => p.stock > 0);

  return (
    <div className="order-form-container">
      <h2>Crear Nuevo Pedido</h2>

      <form onSubmit={handleSubmit} className="order-form">
        <div className="form-section">
          <h3>Información del Cliente</h3>
          
          <div className="form-group">
            <label htmlFor="cliente">Nombre del Cliente *</label>
            <input
              type="text"
              id="cliente"
              name="cliente"
              value={formData.cliente}
              onChange={handleChange}
              className={errors.cliente ? 'error' : ''}
              placeholder="Nombre completo del cliente"
            />
            {errors.cliente && <span className="error-message">{errors.cliente}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="observaciones">Observaciones</label>
            <textarea
              id="observaciones"
              name="observaciones"
              value={formData.observaciones}
              onChange={handleChange}
              placeholder="Notas adicionales sobre el pedido..."
              rows="3"
            />
          </div>
        </div>

        <div className="form-section">
          <h3>Productos del Pedido</h3>
          
          <div className="add-item-section">
            <div className="form-row">
              <div className="form-group flex-grow">
                <label htmlFor="productId">Producto</label>
                <select
                  id="productId"
                  name="productId"
                  value={currentItem.productId}
                  onChange={handleItemChange}
                >
                  <option value="">Seleccione un producto</option>
                  {availableProducts.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.nombre} - ${product.precio.toFixed(2)} (Stock: {product.stock})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Cantidad</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={currentItem.quantity}
                  onChange={handleItemChange}
                  min="1"
                />
              </div>

              <button
                type="button"
                className="btn-add-item"
                onClick={addItem}
              >
                Agregar
              </button>
            </div>
          </div>

          {errors.items && <span className="error-message">{errors.items}</span>}

          {orderItems.length > 0 ? (
            <div className="order-items-list">
              <table className="items-table">
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {orderItems.map(item => (
                    <tr key={item.productId}>
                      <td>{item.nombre}</td>
                      <td>${item.precio.toFixed(2)}</td>
                      <td>
                        <div className="quantity-controls">
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.productId, item.quantity - 1)}
                            className="qty-btn"
                          >
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateItemQuantity(item.productId, item.quantity + 1)}
                            className="qty-btn"
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td>${(item.precio * item.quantity).toFixed(2)}</td>
                      <td>
                        <button
                          type="button"
                          className="btn-remove"
                          onClick={() => removeItem(item.productId)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="order-total">
                <strong>Total: ${calculateTotal().toFixed(2)}</strong>
              </div>
            </div>
          ) : (
            <p className="no-items">No hay productos en el pedido</p>
          )}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-submit"
            disabled={orderItems.length === 0}
          >
            Crear Pedido
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderForm;
