import { Link, useLocation } from "react-router-dom";
import { useInventory } from "../context/InventoryContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const location = useLocation();
  const { alerts } = useInventory();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>TechSolutions</h1>
          <span className="navbar-subtitle">Sistema de Inventario</span>
        </div>
        
        <div className="navbar-links">
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard')}`}>
            <span className="nav-icon">🏠</span>
            Dashboard
          </Link>
          <Link to="/inventario" className={`nav-link ${isActive('/inventario')}`}>
            <span className="nav-icon">📦</span>
            Inventario
          </Link>
          <Link to="/pedidos" className={`nav-link ${isActive('/pedidos')}`}>
            <span className="nav-icon">📋</span>
            Pedidos
          </Link>
          <Link to="/alertas" className={`nav-link ${isActive('/alertas')}`}>
            <span className="nav-icon">🔔</span>
            Alertas
            {alerts.length > 0 && (
              <span className="alerts-badge">{alerts.length}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
