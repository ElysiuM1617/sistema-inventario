import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import OrderForm from '../components/OrderForm';
import '../styles/Pedidos.css';

const Pedidos = () => {
  const { orders, cancelOrder } = useInventory();
  const [filter, setFilter] = useState('all');

  const getFilteredOrders = () => {
    if (filter === 'all') return orders;
    return orders.filter(order => order.estado === filter);
  };

  const handleCancelOrder = (orderId) => {
    if (window.confirm('¿Está seguro de cancelar este pedido? El stock será restaurado.')) {
      cancelOrder(orderId);
    }
  };

  const filteredOrders = getFilteredOrders();

  return (
    <div className="pedidos-page">
      <div className="page-header">
        <h1>Gestión de Pedidos</h1>
      </div>

      <div className="pedidos-content">
        <div className="order-form-section">
          <OrderForm />
        </div>

        <div className="orders-history-section">
          <div className="history-header">
            <h2>Historial de Pedidos</h2>
            <div className="filter-buttons">
              <button
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                Todos ({orders.length})
              </button>
              <button
                className={`filter-btn ${filter === 'Completado' ? 'active' : ''}`}
                onClick={() => setFilter('Completado')}
              >
                Completados ({orders.filter(o => o.estado === 'Completado').length})
              </button>
              <button
                className={`filter-btn ${filter === 'Cancelado' ? 'active' : ''}`}
                onClick={() => setFilter('Cancelado')}
              >
                Cancelados ({orders.filter(o => o.estado === 'Cancelado').length})
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <div className="no-orders">
              <p>No hay pedidos registrados</p>
            </div>
          ) : (
            <div className="orders-list">
              {filteredOrders.map(order => (
                <div key={order.id} className={`order-card ${order.estado.toLowerCase()}`}>
                  <div className="order-header">
                    <div className="order-info">
                      <h3>Pedido #{order.id}</h3>
                      <span className={`order-status ${order.estado.toLowerCase()}`}>
                        {order.estado}
                      </span>
                    </div>
                    <div className="order-date">
                      {new Date(order.fecha).toLocaleString('es-ES')}
                    </div>
                  </div>

                  <div className="order-body">
                    <div className="order-client">
                      <strong>Cliente:</strong> {order.cliente}
                    </div>
                    
                    {order.observaciones && (
                      <div className="order-notes">
                        <strong>Observaciones:</strong> {order.observaciones}
                      </div>
                    )}

                    <div className="order-items">
                      <h4>Productos:</h4>
                      <table className="order-items-table">
                        <thead>
                          <tr>
                            <th>Producto</th>
                            <th>Cantidad</th>
                            <th>Precio Unit.</th>
                            <th>Subtotal</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items.map((item, index) => (
                            <tr key={index}>
                              <td>{item.nombre}</td>
                              <td>{item.quantity}</td>
                              <td>${item.precioUnitario.toFixed(2)}</td>
                              <td>${item.subtotal.toFixed(2)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="order-total">
                      <strong>Total:</strong> ${order.total.toFixed(2)}
                    </div>
                  </div>

                  {order.estado === 'Completado' && (
                    <div className="order-actions">
                      <button
                        className="btn-cancel-order"
                        onClick={() => handleCancelOrder(order.id)}
                      >
                        Cancelar Pedido
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Pedidos;
