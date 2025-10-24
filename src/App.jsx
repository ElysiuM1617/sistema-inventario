import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { InventoryProvider } from "./context/InventoryContext";
import Navbar from "./components/Navbar";
import Alerts from "./components/Alerts";
import Dashboard from "./pages/Dashboard";
import Inventario from "./pages/Inventario";
import Pedidos from "./pages/Pedidos";
import AlertsPanel from "./pages/AlertsPanel";
import "./styles/App.css";

function App() {
  return (
    <InventoryProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Alerts />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/inventario" element={<Inventario />} />
              <Route path="/pedidos" element={<Pedidos />} />
              <Route path="/alertas" element={<AlertsPanel />} />
            </Routes>
          </main>
        </div>
      </Router>
    </InventoryProvider>
  );
}

export default App;