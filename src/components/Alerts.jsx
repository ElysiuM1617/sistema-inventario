import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { useLocation } from 'react-router-dom';
import '../styles/Alerts.css';

const Alerts = () => {
  const { alerts, removeAlert } = useInventory();
  const location = useLocation();

  // No mostrar las alertas flotantes en la página de alertas
  if (location.pathname === '/alertas' || alerts.length === 0) return null;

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

  return (
    <div className="alerts-container">
      {alerts.slice(0, 5).map(alert => (
        <div key={alert.id} className={`alert alert-${alert.type}`}>
          <div className="alert-icon">
            {getAlertIcon(alert.type)}
          </div>
          <div className="alert-content">
            <div className="alert-title">{alert.title}</div>
            <div className="alert-message">{alert.message}</div>
            <div className="alert-timestamp">
              {new Date(alert.timestamp).toLocaleTimeString('es-ES')}
            </div>
          </div>
          <button 
            className="alert-close"
            onClick={() => removeAlert(alert.id)}
            aria-label="Cerrar alerta"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

export default Alerts;
