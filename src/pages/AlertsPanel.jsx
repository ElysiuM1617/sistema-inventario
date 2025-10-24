import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import '../styles/AlertsPanel.css';

const AlertsPanel = () => {
  const { alerts, removeAlert, clearAllAlerts } = useInventory();
  const [filter, setFilter] = useState('all');

  const getFilteredAlerts = () => {
    if (filter === 'all') return alerts;
    return alerts.filter(alert => alert.type === filter);
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success':
        return '✓';
      case 'danger':
        return '✕';
      case 'warning':
        return '⚠';
      case 'info':
        return 'ℹ';
      default:
        return 'ℹ';
    }
  };

  const getAlertTypeLabel = (type) => {
    switch (type) {
      case 'success':
        return 'Éxito';
      case 'danger':
        return 'Peligro';
      case 'warning':
        return 'Advertencia';
      case 'info':
        return 'Información';
      default:
        return 'Información';
    }
  };

  const filteredAlerts = getFilteredAlerts();

  const alertCounts = {
    all: alerts.length,
    success: alerts.filter(a => a.type === 'success').length,
    warning: alerts.filter(a => a.type === 'warning').length,
    danger: alerts.filter(a => a.type === 'danger').length,
    info: alerts.filter(a => a.type === 'info').length,
  };

  return (
    <div className="alerts-panel-page">
      <div className="page-header">
        <div>
          <h1>Panel de Alertas</h1>
          <p className="subtitle">Gestiona todas las notificaciones del sistema</p>
        </div>
        {alerts.length > 0 && (
          <button 
            className="btn-clear-all"
            onClick={clearAllAlerts}
          >
            🗑️ Limpiar Todas
          </button>
        )}
      </div>

      <div className="alerts-stats">
        <div className="stat-card">
          <span className="stat-number">{alertCounts.all}</span>
          <span className="stat-label">Total</span>
        </div>
        <div className="stat-card success">
          <span className="stat-number">{alertCounts.success}</span>
          <span className="stat-label">Éxitos</span>
        </div>
        <div className="stat-card warning">
          <span className="stat-number">{alertCounts.warning}</span>
          <span className="stat-label">Advertencias</span>
        </div>
        <div className="stat-card danger">
          <span className="stat-number">{alertCounts.danger}</span>
          <span className="stat-label">Peligros</span>
        </div>
        <div className="stat-card info">
          <span className="stat-number">{alertCounts.info}</span>
          <span className="stat-label">Información</span>
        </div>
      </div>

      <div className="alerts-filter">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          Todas ({alertCounts.all})
        </button>
        <button
          className={`filter-btn success ${filter === 'success' ? 'active' : ''}`}
          onClick={() => setFilter('success')}
        >
          ✓ Éxito ({alertCounts.success})
        </button>
        <button
          className={`filter-btn warning ${filter === 'warning' ? 'active' : ''}`}
          onClick={() => setFilter('warning')}
        >
          ⚠ Advertencias ({alertCounts.warning})
        </button>
        <button
          className={`filter-btn danger ${filter === 'danger' ? 'active' : ''}`}
          onClick={() => setFilter('danger')}
        >
          ✕ Peligros ({alertCounts.danger})
        </button>
        <button
          className={`filter-btn info ${filter === 'info' ? 'active' : ''}`}
          onClick={() => setFilter('info')}
        >
          ℹ Info ({alertCounts.info})
        </button>
      </div>

      <div className="alerts-list-container">
        {filteredAlerts.length === 0 ? (
          <div className="no-alerts">
            <div className="no-alerts-icon">🔔</div>
            <h3>No hay alertas</h3>
            <p>
              {filter === 'all' 
                ? 'No tienes notificaciones en este momento'
                : `No hay alertas de tipo "${getAlertTypeLabel(filter)}"`
              }
            </p>
          </div>
        ) : (
          <div className="alerts-list">
            {filteredAlerts.map(alert => (
              <div key={alert.id} className={`alert-item alert-${alert.type}`}>
                <div className="alert-item-icon">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="alert-item-content">
                  <div className="alert-item-header">
                    <h4>{alert.title}</h4>
                    <span className={`alert-badge badge-${alert.type}`}>
                      {getAlertTypeLabel(alert.type)}
                    </span>
                  </div>
                  <p className="alert-item-message">{alert.message}</p>
                  <div className="alert-item-footer">
                    <span className="alert-time">
                      {new Date(alert.timestamp).toLocaleString('es-ES', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit'
                      })}
                    </span>
                  </div>
                </div>
                <button
                  className="alert-item-delete"
                  onClick={() => removeAlert(alert.id)}
                  title="Eliminar alerta"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertsPanel;
