import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { products, orders, getInventoryStats } = useInventory();
  
  const stats = getInventoryStats();
  
  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products
    .filter(p => p.stock > 0 && p.stock <= p.stockMinimo)
    .slice(0, 5);
  const outOfStockProducts = products.filter(p => p.stock === 0);

  const totalRevenue = orders
    .filter(o => o.estado === 'Completado')
    .reduce((sum, order) => sum + order.total, 0);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Panel de Control - TechSolutions</h1>
        <p className="subtitle">Sistema de Gestión de Inventario en Tiempo Real</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card primary">
          <div className="stat-icon">📦</div>
          <div className="stat-content">
            <h3>Total Productos</h3>
            <p className="stat-value">{stats.totalProducts}</p>
            <Link to="/inventario" className="stat-link">Ver inventario →</Link>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Valor Inventario</h3>
            <p className="stat-value">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <h3>Total Pedidos</h3>
            <p className="stat-value">{orders.length}</p>
            <Link to="/pedidos" className="stat-link">Ver pedidos →</Link>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">💵</div>
          <div className="stat-content">
            <h3>Ingresos Totales</h3>
            <p className="stat-value">${totalRevenue.toFixed(2)}</p>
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
            <h3>Productos Agotados</h3>
            <p className="stat-value">{stats.outOfStockProducts}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>⚠️ Alertas de Stock</h2>
          </div>
          
          {outOfStockProducts.length > 0 && (
            <div className="alert-box danger">
              <h3>Productos Agotados</h3>
              <ul>
                {outOfStockProducts.map(product => (
                  <li key={product.id}>
                    <strong>{product.nombre}</strong> - {product.categoria}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {lowStockProducts.length > 0 && (
            <div className="alert-box warning">
              <h3>Stock Crítico</h3>
              <ul>
                {lowStockProducts.map(product => (
                  <li key={product.id}>
                    <strong>{product.nombre}</strong> - Stock: {product.stock} / Mínimo: {product.stockMinimo}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {outOfStockProducts.length === 0 && lowStockProducts.length === 0 && (
            <div className="alert-box success">
              <p>✓ Todos los productos tienen stock adecuado</p>
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>📋 Pedidos Recientes</h2>
            <Link to="/pedidos" className="section-link">Ver todos →</Link>
          </div>
          
          {recentOrders.length > 0 ? (
            <div className="recent-orders">
              {recentOrders.map(order => (
                <div key={order.id} className={`order-item ${order.estado.toLowerCase()}`}>
                  <div className="order-header">
                    <span className="order-id">Pedido #{order.id}</span>
                    <span className={`order-status ${order.estado.toLowerCase()}`}>
                      {order.estado}
                    </span>
                  </div>
                  <div className="order-details">
                    <p><strong>Cliente:</strong> {order.cliente}</p>
                    <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>
                    <p><strong>Productos:</strong> {order.items.length}</p>
                    <p className="order-date">
                      {new Date(order.fecha).toLocaleString('es-ES')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-data">No hay pedidos registrados</p>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>📊 Categorías de Productos</h2>
          </div>
          
          <div className="categories-grid">
            {Array.from(new Set(products.map(p => p.categoria))).map(categoria => {
              const categoryProducts = products.filter(p => p.categoria === categoria);
              const categoryStock = categoryProducts.reduce((sum, p) => sum + p.stock, 0);
              const categoryValue = categoryProducts.reduce((sum, p) => sum + (p.precio * p.stock), 0);
              
              return (
                <div key={categoria} className="category-card">
                  <h3>{categoria}</h3>
                  <p><strong>Productos:</strong> {categoryProducts.length}</p>
                  <p><strong>Stock Total:</strong> {categoryStock} unidades</p>
                  <p><strong>Valor:</strong> ${categoryValue.toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
