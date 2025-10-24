import React, { createContext, useContext, useState } from 'react';

const InventoryContext = createContext();

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory debe ser usado dentro de un InventoryProvider');
  }
  return context;
};

export const InventoryProvider = ({ children }) => {
  // Estado inicial del inventario
  const [products, setProducts] = useState([
    { id: 1, nombre: "Laptop Lenovo ThinkPad", precio: 2500, stock: 8, categoria: "Laptops", stockMinimo: 5 },
    { id: 2, nombre: "Mouse Logitech MX Master 3", precio: 80, stock: 0, categoria: "Accesorios", stockMinimo: 10 },
    { id: 3, nombre: "Teclado Redragon Kumara", precio: 150, stock: 5, categoria: "Accesorios", stockMinimo: 8 },
    { id: 4, nombre: "Monitor Samsung 27\" 4K", precio: 450, stock: 3, categoria: "Monitores", stockMinimo: 5 },
    { id: 5, nombre: "Auriculares Sony WH-1000XM4", precio: 280, stock: 12, categoria: "Audio", stockMinimo: 6 },
    { id: 6, nombre: "Webcam Logitech C920", precio: 120, stock: 2, categoria: "Accesorios", stockMinimo: 4 },
  ]);

  const [orders, setOrders] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [nextProductId, setNextProductId] = useState(7);
  const [nextOrderId, setNextOrderId] = useState(1);

  // Función para agregar alertas
  const addAlert = (alert) => {
    const newAlert = {
      id: Date.now() + Math.random(), // Asegurar ID único
      timestamp: new Date().toISOString(),
      ...alert
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 50)); // Mantener solo las últimas 50 alertas
    
    // Auto-eliminar alertas de éxito después de 5 segundos
    if (alert.type === 'success') {
      setTimeout(() => {
        setAlerts(prevAlerts => prevAlerts.filter(a => a.id !== newAlert.id));
      }, 5000);
    }
  };

  const removeAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  // Función para verificar y generar alerta de stock de un producto específico
  const checkProductStock = (product) => {
    // Verificar si ya existe una alerta para este producto
    const existingAlert = alerts.find(
      alert => alert.productId === product.id
    );

    if (product.stock === 0) {
      // Si está agotado y no hay alerta de agotado, crearla
      if (!existingAlert || existingAlert.type !== 'danger') {
        // Eliminar alerta anterior si existe
        if (existingAlert) {
          removeAlert(existingAlert.id);
        }
        addAlert({
          type: 'danger',
          title: 'Producto Agotado',
          message: `El producto "${product.nombre}" está completamente agotado.`,
          productId: product.id
        });
      }
    } else if (product.stock <= product.stockMinimo) {
      // Si está en stock crítico y no hay alerta de warning, crearla
      if (!existingAlert || existingAlert.type !== 'warning') {
        // Eliminar alerta anterior si existe
        if (existingAlert) {
          removeAlert(existingAlert.id);
        }
        addAlert({
          type: 'warning',
          title: 'Stock Crítico',
          message: `El producto "${product.nombre}" tiene stock bajo: ${product.stock} unidades.`,
          productId: product.id
        });
      }
    } else {
      // Si el stock está OK, eliminar cualquier alerta de stock de este producto
      if (existingAlert && (existingAlert.type === 'danger' || existingAlert.type === 'warning')) {
        removeAlert(existingAlert.id);
      }
    }
  };

  // Funciones de gestión de productos
  const addProduct = (product) => {
    const newProduct = {
      ...product,
      id: nextProductId,
      stock: parseInt(product.stock) || 0,
      precio: parseFloat(product.precio) || 0,
      stockMinimo: parseInt(product.stockMinimo) || 5
    };
    setProducts(prev => [...prev, newProduct]);
    setNextProductId(prev => prev + 1);
    
    addAlert({
      type: 'success',
      title: 'Producto Agregado',
      message: `El producto "${newProduct.nombre}" ha sido agregado al inventario.`
    });
    
    // Verificar el stock del nuevo producto
    checkProductStock(newProduct);
    
    return newProduct;
  };

  const updateProduct = (id, updatedData) => {
    let updatedProduct = null;
    setProducts(prev => prev.map(product => {
      if (product.id === id) {
        const updated = {
          ...product,
          ...updatedData,
          stock: parseInt(updatedData.stock) || product.stock,
          precio: parseFloat(updatedData.precio) || product.precio,
          stockMinimo: parseInt(updatedData.stockMinimo) || product.stockMinimo
        };
        
        addAlert({
          type: 'info',
          title: 'Producto Actualizado',
          message: `El producto "${updated.nombre}" ha sido actualizado.`
        });
        
        updatedProduct = updated;
        return updated;
      }
      return product;
    }));
    
    // Verificar el stock del producto actualizado
    if (updatedProduct) {
      checkProductStock(updatedProduct);
    }
  };

  const deleteProduct = (id) => {
    const product = products.find(p => p.id === id);
    if (product) {
      setProducts(prev => prev.filter(p => p.id !== id));
      
      // Eliminar alertas de stock de este producto
      const productAlerts = alerts.filter(alert => alert.productId === id);
      productAlerts.forEach(alert => removeAlert(alert.id));
      
      addAlert({
        type: 'info',
        title: 'Producto Eliminado',
        message: `El producto "${product.nombre}" ha sido eliminado del inventario.`
      });
    }
  };

  const updateStock = (productId, quantity) => {
    let updatedProduct = null;
    setProducts(prev => prev.map(product => {
      if (product.id === productId) {
        const newStock = product.stock + quantity;
        const updated = { ...product, stock: Math.max(0, newStock) };
        updatedProduct = updated;
        return updated;
      }
      return product;
    }));
    
    // Verificar el stock del producto actualizado
    if (updatedProduct) {
      checkProductStock(updatedProduct);
    }
  };

  // Funciones de gestión de pedidos
  const createOrder = (orderData) => {
    const { items, cliente, observaciones } = orderData;
    
    // Verificar disponibilidad de stock
    const stockIssues = [];
    items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (!product) {
        stockIssues.push(`Producto con ID ${item.productId} no encontrado`);
      } else if (product.stock < item.quantity) {
        stockIssues.push(`${product.nombre}: stock insuficiente (disponible: ${product.stock}, solicitado: ${item.quantity})`);
      }
    });

    if (stockIssues.length > 0) {
      addAlert({
        type: 'danger',
        title: 'Error en Pedido',
        message: `No se puede crear el pedido:\n${stockIssues.join('\n')}`
      });
      return null;
    }

    // Crear el pedido
    const newOrder = {
      id: nextOrderId,
      cliente,
      observaciones: observaciones || '',
      items: items.map(item => {
        const product = products.find(p => p.id === item.productId);
        return {
          ...item,
          nombre: product.nombre,
          precioUnitario: product.precio,
          subtotal: product.precio * item.quantity
        };
      }),
      total: items.reduce((sum, item) => {
        const product = products.find(p => p.id === item.productId);
        return sum + (product.precio * item.quantity);
      }, 0),
      fecha: new Date().toISOString(),
      estado: 'Completado'
    };

    // Actualizar stock automáticamente
    items.forEach(item => {
      updateStock(item.productId, -item.quantity);
    });

    setOrders(prev => [newOrder, ...prev]);
    setNextOrderId(prev => prev + 1);

    addAlert({
      type: 'success',
      title: 'Pedido Creado',
      message: `Pedido #${newOrder.id} para ${cliente} ha sido creado exitosamente. Total: $${newOrder.total.toFixed(2)}`
    });

    return newOrder;
  };

  const cancelOrder = (orderId) => {
    const order = orders.find(o => o.id === orderId);
    if (order && order.estado === 'Completado') {
      // Devolver stock
      order.items.forEach(item => {
        updateStock(item.productId, item.quantity);
      });

      setOrders(prev => prev.map(o => 
        o.id === orderId ? { ...o, estado: 'Cancelado' } : o
      ));

      addAlert({
        type: 'warning',
        title: 'Pedido Cancelado',
        message: `Pedido #${orderId} ha sido cancelado y el stock ha sido restaurado.`
      });
    }
  };

  // Funciones de estadísticas
  const getInventoryStats = () => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + (p.precio * p.stock), 0);
    const lowStockProducts = products.filter(p => p.stock <= p.stockMinimo).length;
    const outOfStockProducts = products.filter(p => p.stock === 0).length;
    
    return {
      totalProducts,
      totalValue,
      lowStockProducts,
      outOfStockProducts
    };
  };

  const value = {
    // Estado
    products,
    orders,
    alerts,
    
    // Funciones de productos
    addProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    
    // Funciones de pedidos
    createOrder,
    cancelOrder,
    
    // Funciones de alertas
    addAlert,
    removeAlert,
    clearAllAlerts,
    
    // Estadísticas
    getInventoryStats
  };

  return (
    <InventoryContext.Provider value={value}>
      {children}
    </InventoryContext.Provider>
  );
};
