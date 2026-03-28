# ⚽ GoalZone — E-Commerce de Fútbol

E-commerce temático de fútbol desarrollado con HTML, CSS y JavaScript como proyecto final de la cursada.

---

## 🎯 Descripción

GoalZone es una tienda online de productos de fútbol (camisetas, guayos, balones y accesorios) con interfaz dark mode. Permite explorar el catálogo, filtrar por categoría, buscar productos, armar un carrito y finalizar compras. Todos los pedidos quedan guardados en el historial local.

---

## 🚀 Funcionalidades

- **Catálogo de productos** cargado de forma asíncrona desde un archivo `products.json` con `fetch`
- **Filtros por categoría**: camisetas, guayos, balones, accesorios
- **Búsqueda en tiempo real** con debounce
- **Ordenamiento** por precio (asc/desc) y nombre (A-Z)
- **Carrito de compras** con selección de talla, ajuste de cantidades y eliminación de ítems
- **Checkout completo** con formulario validado (nombre, email, dirección, tarjeta)
- **Historial de pedidos** guardado en `localStorage`, con acordeón para ver detalle
- **Persistencia**: el carrito y el historial sobreviven al refresco de página
- **Interfaz Dark Mode** con animaciones CSS y micro-interacciones


---

## 📦 Clases principales

- **`Producto`** — Encapsula los datos de cada producto y el método `getPrecioFormateado()`
- **`ItemCarrito`** — Relaciona un producto con su talla y cantidad, expone `getSubtotal()` y `getKey()`
- **`Carrito`** — Gestiona el array de ítems: agregar, incrementar, decrementar, eliminar, serializar
- **`Pedido`** — Representa un pedido finalizado con ID único, fecha, snapshot de ítems y datos del cliente

---


