// Simulación de API para el sistema de inventario
// En un entorno real, estas funciones harían llamadas HTTP a un backend

// Simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API de productos
export const productAPI = {
  getAll: async () => {
    await delay(300);
    // Los datos reales vienen del contexto, esto es solo para demo
    return {
      success: true,
      data: []
    };
  },

  getById: async (productId) => {
    await delay(200);
    // En producción, esta función consultaría el producto por ID
    console.log('Getting product:', productId);
    return {
      success: true,
      data: null
    };
  },

  create: async (productData) => {
    await delay(400);
    return {
      success: true,
      message: 'Producto creado exitosamente',
      data: productData
    };
  },

  update: async (productId, productData) => {
    await delay(400);
    return {
      success: true,
      message: 'Producto actualizado exitosamente',
      data: { id: productId, ...productData }
    };
  },

  delete: async (productId) => {
    await delay(300);
    console.log('Deleting product:', productId);
    return {
      success: true,
      message: 'Producto eliminado exitosamente'
    };
  },

  updateStock: async (productId, quantity) => {
    await delay(200);
    return {
      success: true,
      message: 'Stock actualizado exitosamente',
      data: { id: productId, quantity }
    };
  }
};

// API de pedidos
export const orderAPI = {
  getAll: async () => {
    await delay(300);
    return {
      success: true,
      data: []
    };
  },

  getById: async (orderId) => {
    await delay(200);
    console.log('Getting order:', orderId);
    return {
      success: true,
      data: null
    };
  },

  create: async (orderData) => {
    await delay(500);
    return {
      success: true,
      message: 'Pedido creado exitosamente',
      data: orderData
    };
  },

  cancel: async (orderId) => {
    await delay(300);
    console.log('Canceling order:', orderId);
    return {
      success: true,
      message: 'Pedido cancelado exitosamente'
    };
  }
};

// API de reportes y estadísticas
export const statsAPI = {
  getInventoryStats: async () => {
    await delay(200);
    return {
      success: true,
      data: {
        totalProducts: 0,
        totalValue: 0,
        lowStockProducts: 0,
        outOfStockProducts: 0
      }
    };
  },

  getSalesStats: async (startDate, endDate) => {
    await delay(300);
    return {
      success: true,
      data: {
        totalOrders: 0,
        totalRevenue: 0,
        period: { startDate, endDate }
      }
    };
  }
};

// Utilidades de validación
export const validateProduct = (product) => {
  const errors = {};

  if (!product.nombre || product.nombre.trim() === '') {
    errors.nombre = 'El nombre es requerido';
  }

  if (!product.precio || product.precio <= 0) {
    errors.precio = 'El precio debe ser mayor a 0';
  }

  if (product.stock === undefined || product.stock < 0) {
    errors.stock = 'El stock no puede ser negativo';
  }

  if (!product.categoria || product.categoria.trim() === '') {
    errors.categoria = 'La categoría es requerida';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validateOrder = (order) => {
  const errors = {};

  if (!order.cliente || order.cliente.trim() === '') {
    errors.cliente = 'El nombre del cliente es requerido';
  }

  if (!order.items || order.items.length === 0) {
    errors.items = 'El pedido debe tener al menos un producto';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
