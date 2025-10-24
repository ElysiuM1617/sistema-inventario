# Sistema de Gestión de Inventario y Pedidos - TechSolutions

## 📋 Descripción del Proyecto

Sistema web automatizado de gestión de inventario y pedidos en tiempo real desarrollado para **TechSolutions**, empresa dedicada a la venta de productos electrónicos. El sistema resuelve problemas de gestión manual, sincronización de datos y control de stock mediante actualizaciones en tiempo real y alertas automáticas.

## 🎯 Objetivos Cumplidos

### Requerimientos del Caso Práctico

✅ **Actualización Automática del Inventario**: El sistema actualiza el stock instantáneamente al crear pedidos o realizar ajustes manuales.

✅ **Sistema de Alertas en Tiempo Real**: Notificaciones automáticas para:
- Productos con stock crítico (por debajo del mínimo establecido)
- Productos completamente agotados
- Confirmaciones de pedidos exitosos
- Actualizaciones de inventario

✅ **Interfaz Intuitiva**: Dashboard moderno y fácil de usar con:
- Acceso rápido a información clave
- Navegación clara entre módulos
- Visualización de estadísticas en tiempo real
- Diseño responsive para diferentes dispositivos

## 🚀 Características Principales

### 1. Dashboard Principal
- **Estadísticas en tiempo real**: Total de productos, valor del inventario, pedidos realizados
- **Alertas de stock**: Visualización de productos agotados y con stock crítico
- **Historial de pedidos recientes**
- **Análisis por categorías**: Distribución de productos y valores

### 2. Módulo de Inventario
- ✨ **Gestión completa de productos**
  - Agregar nuevos productos con categorización
  - Editar información de productos existentes
  - Eliminar productos del inventario
  - Ajuste manual de stock con botones + / -
  
- 📊 **Visualización y filtrado**
  - Búsqueda en tiempo real por nombre o categoría
  - Filtros por estado: Todos, Disponibles, Stock Bajo, Agotados
  - Cards con información detallada de cada producto
  - Indicadores visuales de estado de stock

- 📈 **Métricas instantáneas**
  - Total de productos en inventario
  - Valor total del inventario
  - Cantidad de productos con stock bajo
  - Cantidad de productos agotados

### 3. Módulo de Pedidos
- 📝 **Creación de pedidos**
  - Formulario intuitivo con validaciones
  - Selección de productos con stock disponible visible
  - Ajuste de cantidades con validación de stock
  - Cálculo automático de totales
  
- 🔄 **Actualización automática de inventario**
  - El stock se descuenta instantáneamente al crear un pedido
  - Validación de disponibilidad antes de procesar
  - Restauración de stock al cancelar pedidos
  
- 📋 **Historial de pedidos**
  - Visualización de todos los pedidos realizados
  - Filtros por estado (Completados, Cancelados)
  - Información detallada de cada pedido
  - Opción de cancelar pedidos activos

### 4. Sistema de Alertas Inteligente
- 🔔 **Notificaciones en tiempo real**
  - Alertas visuales en la esquina superior derecha
  - Diferentes tipos: Éxito, Advertencia, Peligro, Información
  - Auto-cierre de alertas de éxito después de 5 segundos
  - Cierre manual disponible
  
- ⚠️ **Detección automática**
  - Alertas cuando un producto se agota
  - Avisos cuando el stock está por debajo del mínimo
  - Confirmaciones de operaciones exitosas

## 🛠️ Tecnologías Utilizadas

- **React 19.1.1**: Framework principal para la interfaz
- **React Router DOM 7.9.4**: Navegación entre páginas
- **Vite 7.1.7**: Build tool y servidor de desarrollo
- **Context API**: Gestión de estado global
- **CSS3**: Estilos modernos y responsive

## 📁 Estructura del Proyecto

```
sistema-inventario/
├── src/
│   ├── components/         # Componentes reutilizables
│   │   ├── Alerts.jsx     # Sistema de notificaciones
│   │   ├── Navbar.jsx     # Barra de navegación
│   │   ├── OrderForm.jsx  # Formulario de pedidos
│   │   ├── ProductForm.jsx # Formulario de productos
│   │   └── ProductList.jsx # Lista de productos
│   ├── context/
│   │   └── InventoryContext.jsx # Estado global
│   ├── pages/             # Páginas principales
│   │   ├── Dashboard.jsx  # Panel de control
│   │   ├── Inventario.jsx # Gestión de inventario
│   │   └── Pedidos.jsx    # Gestión de pedidos
│   ├── services/
│   │   └── api.js         # Servicios y validaciones
│   ├── styles/            # Archivos CSS
│   │   ├── App.css
│   │   ├── Alerts.css
│   │   ├── Dashboard.css
│   │   ├── Inventario.css
│   │   ├── Navbar.css
│   │   ├── OrderForm.css
│   │   ├── Pedidos.css
│   │   ├── ProductForm.css
│   │   └── ProductList.css
│   ├── App.jsx            # Componente principal
│   └── main.jsx           # Punto de entrada
├── package.json
└── vite.config.js
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar o descargar el proyecto**
```bash
cd sistema-inventario
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar el servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

### Comandos disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye el proyecto para producción
- `npm run preview` - Previsualiza la build de producción
- `npm run lint` - Ejecuta el linter

## 💡 Uso del Sistema

### Gestión de Inventario

1. **Agregar productos**
   - Click en "+ Agregar Producto"
   - Completar el formulario con nombre, precio, stock, categoría y stock mínimo
   - Click en "Agregar Producto"

2. **Editar productos**
   - Click en "Editar" en la tarjeta del producto
   - Modificar los datos necesarios
   - Click en "Actualizar Producto"

3. **Ajustar stock rápidamente**
   - Usar los botones + y - en cada producto
   - El cambio se refleja inmediatamente

4. **Buscar y filtrar**
   - Usar la barra de búsqueda para encontrar productos
   - Aplicar filtros por estado de stock

### Gestión de Pedidos

1. **Crear un pedido**
   - Ingresar nombre del cliente
   - Seleccionar productos del dropdown (muestra stock disponible)
   - Ajustar cantidades
   - Click en "Agregar" para cada producto
   - Click en "Crear Pedido"

2. **Ver historial**
   - Todos los pedidos aparecen en la lista
   - Filtrar por estado (Completados/Cancelados)

3. **Cancelar un pedido**
   - Click en "Cancelar Pedido" en un pedido completado
   - El stock se restaura automáticamente

## 🎨 Características de la Interfaz

### Diseño Visual
- **Colores**: Gradientes modernos (púrpura/violeta)
- **Tipografía**: Sistema de fuentes nativas para mejor rendimiento
- **Iconos**: Emojis para una interfaz amigable
- **Animaciones**: Transiciones suaves en interacciones

### Responsive Design
- Adaptable a desktop, tablet y móvil
- Grid system flexible
- Navegación optimizada para móviles

### Indicadores Visuales
- 🟢 Verde: Stock disponible
- 🟡 Amarillo: Stock bajo
- 🔴 Rojo: Producto agotado

## 🔒 Validaciones Implementadas

### Productos
- Nombre requerido
- Precio mayor a 0
- Stock no negativo
- Categoría requerida

### Pedidos
- Cliente requerido
- Al menos un producto en el pedido
- Validación de stock disponible
- Prevención de venta de productos agotados

## 📊 Gestión de Estado

El sistema utiliza **React Context API** para manejar el estado global:

- **Estado centralizado**: Un único punto de verdad para inventario y pedidos
- **Actualizaciones en tiempo real**: Los cambios se propagan instantáneamente
- **Persistencia de datos**: Los datos se mantienen mientras la app está abierta
- **Sincronización**: Todas las vistas se actualizan automáticamente

## 🔮 Mejoras Futuras Sugeridas

1. **Backend y Base de Datos**
   - Implementar API REST con Node.js/Express
   - Base de datos PostgreSQL o MongoDB
   - Persistencia real de datos

2. **Autenticación**
   - Sistema de login para empleados
   - Diferentes roles (Admin, Vendedor, Almacén)

3. **Reportes Avanzados**
   - Gráficos de ventas
   - Análisis de productos más vendidos
   - Exportación a PDF/Excel

4. **Funcionalidades Adicionales**
   - Gestión de proveedores
   - Órdenes de compra automáticas
   - Código de barras y scanner
   - Impresión de etiquetas

5. **Notificaciones**
   - Email cuando el stock es crítico
   - WhatsApp/SMS para alertas importantes

## 👨‍💻 Desarrollo

El proyecto sigue las mejores prácticas de desarrollo:

- ✅ Componentes modulares y reutilizables
- ✅ Separación de responsabilidades
- ✅ Código limpio y comentado
- ✅ Validaciones en el cliente
- ✅ Manejo de errores
- ✅ Interfaz responsive

## 📝 Conclusión

Este sistema cumple con todos los requerimientos del caso práctico de TechSolutions:

1. ✅ **Actualización automática del inventario** con cada pedido
2. ✅ **Alertas en tiempo real** para stock crítico y agotado
3. ✅ **Interfaz intuitiva** con acceso rápido a información clave

El sistema mejora significativamente la gestión de inventario y pedidos, eliminando errores manuales, sincronizando datos en tiempo real y proporcionando una experiencia de usuario moderna y eficiente.

---

**Desarrollado como parte del curso de Desarrollo de Aplicaciones Web**

*Fecha: Octubre 2025*

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
