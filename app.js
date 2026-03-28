/* =============================================
    GOALZONE — E-Commerce de Fútbol
    app.js — Lógica principal de la aplicación
   ============================================= */

/* ============================================================
    DATOS EMBEBIDOS (fallback si fetch falla con file://)
   ============================================================ */
const PRODUCTOS_DATA = [
    { id:1,  nombre:"Camiseta Argentina 2026",    categoria:"camisetas",  precio:89.99,  descripcion:"Camiseta oficial de la selección argentina, campeona del mundo.",       imagen:"https://media.c5n.com/p/5e0910bbd230d355a07958946b496ed4/adjuntos/326/imagenes/000/337/0000337383/790x0/smart/camiseta-seleccion-2.jpeg", stock:15, tallas:["S","M","L","XL"] },
    { id:2,  nombre:"Camiseta Brasil 2026",        categoria:"camisetas",  precio:84.99,  descripcion:"Camiseta oficial de la verdeamarela, edición especial.",                imagen:"https://shop.deporforas.com/wp-content/uploads/2025/12/camiseta-brasil-mundial-2026-alternativa-001-e1766331004650.jpg", stock:12, tallas:["S","M","L","XL"] },
    { id:3,  nombre:"Camiseta Real Madrid 2026",   categoria:"camisetas",  precio:94.99,  descripcion:"Camiseta local del Real Madrid, temporada 2025/26.",                    imagen:"https://shop.deporforas.com/wp-content/uploads/2025/03/camiseta-real-madrid-2025-2026-1-002.jpg", stock:8,  tallas:["S","M","L","XL","XXL"] },
    { id:4,  nombre:"Camiseta Barcelona 2026",     categoria:"camisetas",  precio:94.99,  descripcion:"Camiseta local del FC Barcelona con el nuevo diseño.",                  imagen:"https://shop.deporforas.com/wp-content/uploads/2025/07/camiseta-fc-barcelona-2025-2026-titular-001.jpg", stock:10, tallas:["S","M","L","XL"] },
    { id:5,  nombre:"Guayos Nike Mercurial",       categoria:"guayos",     precio:149.99, descripcion:"Velocidad y control en cada toque. Suela FG para terreno firme.",       imagen:"https://static.nike.com/a/images/t_web_pw_592_v2/f_auto/88c36b8b-d410-4974-807b-86277e4181b4/ZM+VAPOR+16+ELITE+FG.png",  stock:6,  tallas:["38","39","40","41","42","43","44"] },
    { id:6,  nombre:"Guayos Adidas Predator",      categoria:"guayos",     precio:139.99, descripcion:"Diseño clásico con tecnología moderna, presición y comodidad.",      imagen:"https://assets.adidas.com/images/w_1880,f_auto,q_auto/70a92d5747b04e20936a900a35f4fe69_9366/ID8966_HM1.jpg", stock:9,  tallas:["38","39","40","41","42","43","44"] },
    { id:7,  nombre:"Guayos Puma Future Neymar JR",      categoria:"guayos",     precio:159.99, descripcion:"Diseño inspirado en el astro brasileño y en su magia.",                imagen:"https://cdnx.jumpseller.com/portel1te/image/47651095/715b774a.jpg?1713049223", stock:7,  tallas:["39","40","41","42","43"] },
    { id:8,  nombre:"Balón Adidas TRIONDA",      categoria:"balones",    precio:69.99,  descripcion:"Balón oficial para el mundial, certificado FIFA.",                    imagen:"https://media.admagazine.com/photos/68efd95d7a6520eac0a2ce11/master/w_1600%2Cc_limit/Trionda.jpg",  stock:20, tallas:["Talla 5"] },
    { id:9,  nombre:"Balón Champions League",      categoria:"balones",    precio:74.99,  descripcion:"Balón oficial del balón de la UEFA Champions League.",                imagen:"https://www.futbolemotion.com/imagesarticulos/267235/750/balon-adidas-champions-league-2025-2026-wettbewerb-blanco-0.webp", stock:14, tallas:["Talla 5"] },
    { id:10, nombre:"Balón Nike Flight Premier League",      categoria:"balones",    precio:69.99,  descripcion:"Un balón con estilo retro pero toda la tecnología actual.",          imagen:"https://static.mercadonegro.pe/wp-content/uploads/2025/02/19122144/WhatsApp-Image-2025-02-19-at-12.19.05-1.jpeg", stock:25, tallas:["Talla 4","Talla 5"] },
    { id:11, nombre:"Medias de Fútbol antideslizantes",        categoria:"accesorios", precio:12.99,  descripcion:"Medias profesionales anti-ampollas.",              imagen:"https://dasock.com.uy/wp-content/uploads/2021/06/Futbol-Blanca-1200x1200.jpg", stock:30, tallas:["S","M","L"] },
    { id:12, nombre:"Canilleras Nike Charge",      categoria:"accesorios", precio:19.99,  descripcion:"Protección ligera y cómoda. Diseño aerodinámico.",                     imagen:"https://nikeclprod.vtexassets.com/arquivos/ids/1101043-800-800?v=638635047886500000&width=800&height=800&aspect=true",  stock:18, tallas:["S","M","L","XL"] },
    { id:13, nombre:"Guantes de Portero Predator",      categoria:"accesorios", precio:44.99,  descripcion:"Máximo agarre en todas las condiciones.",                  imagen:"https://images.prodirectsport.com/ProductImages/Main/1036563_Main_2037460.jpg",  stock:11, tallas:["7","8","9","10","11"] },
    { id:14, nombre:"Guantes de portero Dynamic Fit Nike",         categoria:"accesorios", precio:44.99,  descripcion:"Comodidad y protección en las mejores manos.",             imagen:"https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/5f8c0d2f-1798-42a7-ba80-a674b7c6208a/NK+GK+DYNAMIC+FIT+-+FA25.png",  stock:16, tallas:["7","8","9","10","11"] }
];

/* ============================================================
    CLASES
   ============================================================ */

/** Representa un producto del catálogo */
class Producto {
    constructor({ id, nombre, categoria, precio, descripcion, imagen, stock, tallas }) {
    this.id          = id;
    this.nombre      = nombre;
    this.categoria   = categoria;
    this.precio      = precio;
    this.descripcion = descripcion;
    this.imagen      = imagen;
    this.stock       = stock;
    this.tallas      = tallas;
    }

  /** Precio formateado como string USD */
    getPrecioFormateado() {
    return `$${this.precio.toFixed(2)}`;
    }
}

/** Representa un ítem dentro del carrito */
class ItemCarrito {
    constructor(producto, talla, cantidad = 1) {
    this.producto  = producto;
    this.talla     = talla;
    this.cantidad  = cantidad;
    }

  /** Subtotal de este ítem */
    getSubtotal() {
    return this.producto.precio * this.cantidad;
    }

  /** Identificador único por producto + talla */
    getKey() {
    return `${this.producto.id}-${this.talla}`;
    }
}

/** Maneja el carrito de compras */
class Carrito {
    constructor() {
    /** @type {ItemCarrito[]} */
    this.items = [];
    }

  /** Agrega un producto o incrementa su cantidad si ya existe */
    agregar(producto, talla) {
    const key  = `${producto.id}-${talla}`;
    const item = this.items.find(i => i.getKey() === key);
    if (item) {
    item.cantidad++;
    } else {
    this.items.push(new ItemCarrito(producto, talla));
    }
    }

  /** Incrementa la cantidad de un ítem */
    incrementar(key) {
    const item = this.items.find(i => i.getKey() === key);
    if (item) item.cantidad++;
    }

  /** Decrementa la cantidad o elimina el ítem si llega a 0 */
    decrementar(key) {
    const idx = this.items.findIndex(i => i.getKey() === key);
    if (idx === -1) return;
    if (this.items[idx].cantidad > 1) {
    this.items[idx].cantidad--;
    } else {
    this.items.splice(idx, 1);
    }
    }

  /** Elimina un ítem del carrito */
    eliminar(key) {
    this.items = this.items.filter(i => i.getKey() !== key);
    }

  /** Total de unidades en el carrito */
    getTotalUnidades() {
    return this.items.reduce((acc, i) => acc + i.cantidad, 0);
    }

  /** Total en dinero del carrito */
    getTotal() {
    return this.items.reduce((acc, i) => acc + i.getSubtotal(), 0);
    }

  /** Vacía el carrito */
    vaciar() {
    this.items = [];
    }

  /** Convierte el carrito a un array plano serializable */
    toJSON() {
    return this.items.map(i => ({
        id:       i.producto.id,
        talla:    i.talla,
        cantidad: i.cantidad,
    }));
    }
}

/** Representa un pedido finalizado */
class Pedido {
    constructor(items, total, cliente) {
    this.id       = `GZ-${Date.now()}`;
    this.fecha    = new Date().toLocaleString('es-CO');
    this.items    = items; // snapshot de los ítems
    this.total    = total;
    this.cliente  = cliente;
    this.estado   = 'Completado';
    }
}

/* ============================================================
    ESTADO GLOBAL
   ============================================================ */
let productos   = [];       // Array de Producto cargado desde JSON
let carrito     = new Carrito();
let historial   = [];       // Array de Pedido guardados en storage
let filtroActual = 'all';   // Categoría activa
let busqueda     = '';      // Texto de búsqueda
let ordenActual  = 'default';
let productoSeleccionado = null; // Producto abierto en el modal de detalle
let tallaSeleccionada    = null; // Talla elegida en modal de detalle

/* ============================================================
    KEYS DE LOCALSTORAGE
   ============================================================ */
const LS_CARRITO  = 'goalzone_carrito';
const LS_HISTORIAL = 'goalzone_historial';

/* ============================================================
    REFERENCIAS AL DOM
   ============================================================ */
const productsGrid      = document.getElementById('productsGrid');
const loadingState      = document.getElementById('loadingState');
const cartBadge         = document.getElementById('cartBadge');
const cartBtn           = document.getElementById('cartBtn');
const cartModal         = document.getElementById('cartModal');
const cartItems         = document.getElementById('cartItems');
const cartEmpty         = document.getElementById('cartEmpty');
const cartFooter        = document.getElementById('cartFooter');
const cartTotal         = document.getElementById('cartTotal');
const closeCartBtn      = document.getElementById('closeCartBtn');
const checkoutBtn       = document.getElementById('checkoutBtn');
const filterContainer   = document.getElementById('filterContainer');
const searchInput       = document.getElementById('searchInput');
const sortSelect        = document.getElementById('sortSelect');
const productModal      = document.getElementById('productModal');
const productDetail     = document.getElementById('productDetail');
const closeProductBtn   = document.getElementById('closeProductBtn');
const checkoutModal     = document.getElementById('checkoutModal');
const closeCheckoutBtn  = document.getElementById('closeCheckoutBtn');
const confirmOrderBtn   = document.getElementById('confirmOrderBtn');
const orderSummary      = document.getElementById('orderSummary');
const mainNav           = document.getElementById('mainNav');
const sectionTienda     = document.getElementById('sectionTienda');
const sectionHistorial  = document.getElementById('sectionHistorial');
const ordersList        = document.getElementById('ordersList');
const clearHistoryBtn   = document.getElementById('clearHistoryBtn');
const heroCta           = document.getElementById('heroCta');
const heroSection       = document.getElementById('heroSection');

/* ============================================================
    FUNCIONES DE STORAGE
   ============================================================ */

/** Guarda el carrito serializado en localStorage */
function guardarCarritoEnStorage() {
    localStorage.setItem(LS_CARRITO, JSON.stringify(carrito.toJSON()));
}

/** Recupera el carrito desde localStorage y reconstruye los ítems */
function cargarCarritoDesdeStorage() {
    const raw = localStorage.getItem(LS_CARRITO);
    if (!raw) return;
    try {
    const data = JSON.parse(raw);
    data.forEach(({ id, talla, cantidad }) => {
        const producto = productos.find(p => p.id === id);
        if (!producto) return;
        const key  = `${id}-${talla}`;
        const item = carrito.items.find(i => i.getKey() === key);
        if (item) {
        item.cantidad = cantidad;
        } else {
        const nuevoItem = new ItemCarrito(producto, talla, cantidad);
        carrito.items.push(nuevoItem);
        }
    });
    } catch (e) {
    console.warn('Error cargando carrito desde storage:', e);
    }
}

/** Guarda el historial de pedidos en localStorage */
function guardarHistorialEnStorage() {
    localStorage.setItem(LS_HISTORIAL, JSON.stringify(historial));
}

/** Carga el historial de pedidos desde localStorage */
function cargarHistorialDesdeStorage() {
    const raw = localStorage.getItem(LS_HISTORIAL);
    if (!raw) return;
    try {
    historial = JSON.parse(raw);
    } catch (e) {
    console.warn('Error cargando historial desde storage:', e);
    }
}

/* ============================================================
    FETCH DE PRODUCTOS (ASINCRÓNICO)
   ============================================================ */

/**
 * Carga los productos desde el archivo JSON de forma asíncrona.
 * Una vez cargados, construye los objetos Producto y renderiza el grid.
 */
async function cargarProductos() {
    try {
    const response = await fetch('./products.json');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    inicializarConDatos(data);
    } catch (error) {
    // Fallback: si el fetch falla (ej: file://) usa los datos embebidos
    console.warn('Fetch falló, usando datos embebidos:', error);
    inicializarConDatos(PRODUCTOS_DATA);
    }
}

/** Inicializa la app con los datos (del fetch o del fallback) */
function inicializarConDatos(data) {
    productos = data.map(item => new Producto(item));
    cargarCarritoDesdeStorage();
    renderizarProductos();
    actualizarBadgeCarrito();
}

/* ============================================================
    RENDERIZADO DE PRODUCTOS
   ============================================================ */

/** Filtra, ordena y renderiza las tarjetas de producto en el grid */
function renderizarProductos() {
  // 1. Filtrar por categoría
    let lista = filtroActual === 'all'
    ? [...productos]
    : productos.filter(p => p.categoria === filtroActual);

  // 2. Filtrar por búsqueda
    if (busqueda.trim()) {
    const query = busqueda.toLowerCase();
    lista = lista.filter(p =>
        p.nombre.toLowerCase().includes(query) ||
        p.categoria.toLowerCase().includes(query)
    );
    }

  // 3. Ordenar
    if (ordenActual === 'precio-asc')  lista.sort((a, b) => a.precio - b.precio);
    if (ordenActual === 'precio-desc') lista.sort((a, b) => b.precio - a.precio);
    if (ordenActual === 'nombre-asc')  lista.sort((a, b) => a.nombre.localeCompare(b.nombre));

  // 4. Limpiar y pintar
    productsGrid.innerHTML = '';
    if (lista.length === 0) {
    productsGrid.innerHTML = `
        <div class="no-results">
        <span>🔍</span>
        No se encontraron productos para "<strong>${busqueda}</strong>"
        </div>`;
    return;
    }

    lista.forEach((producto, index) => {
    const card = crearTarjetaProducto(producto, index);
    productsGrid.appendChild(card);
    });
}

/**
 * Crea el elemento DOM de una tarjeta de producto.
 * @param {Producto} producto
 * @param {number} index - Para escalonar la animación
 * @returns {HTMLElement}
 */
function crearTarjetaProducto(producto, index) {
    const card = document.createElement('div');
    card.classList.add('product-card');
    card.style.animationDelay = `${index * 0.05}s`;
    card.dataset.id = producto.id;

    card.innerHTML = `
    <div class="product-card__image-wrap">
        <img
        src="${producto.imagen}"
        alt="${producto.nombre}"
        class="product-card__image"
        loading="lazy"
        />
        ${producto.stock <= 5 ? `<span class="product-card__badge">¡Últimas!</span>` : ''}
    </div>
    <div class="product-card__body">
    <span class="product-card__category">${producto.categoria}</span>
    <h3 class="product-card__name">${producto.nombre}</h3>
    <p class="product-card__price">${producto.getPrecioFormateado()}</p>
    </div>
    <div class="product-card__footer">
    <button class="btn-add-cart" data-id="${producto.id}">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Agregar al carrito
    </button>
    </div>
    `;

  // Clic en la tarjeta → abre detalle (pero NO si clickearon el botón)
    card.addEventListener('click', (e) => {
    if (e.target.closest('.btn-add-cart')) return;
    abrirDetalleProducto(producto);
    });

  // Clic en el botón agregar → abre detalle para elegir talla
    const btnAdd = card.querySelector('.btn-add-cart');
    btnAdd.addEventListener('click', (e) => {
    e.stopPropagation();
    abrirDetalleProducto(producto);
    });

    return card;
}

/* ============================================================
    MODAL: DETALLE DE PRODUCTO
   ============================================================ */

/**
 * Abre el modal con los detalles de un producto y permite elegir talla.
 * @param {Producto} producto
 */
function abrirDetalleProducto(producto) {
    productoSeleccionado = producto;
    tallaSeleccionada    = null;
    productDetail.innerHTML = `
    <img
        src="${producto.imagen}"
        alt="${producto.nombre}"
        class="product-detail__image"
    />
    <div class="product-detail__info">
    <span class="product-detail__category">${producto.categoria}</span>
    <h2 class="product-detail__name">${producto.nombre}</h2>
    <p class="product-detail__desc">${producto.descripcion}</p>
    <p class="product-detail__price">${producto.getPrecioFormateado()}</p>
    <p class="product-detail__stock">Stock disponible: <span>${producto.stock}</span> unidades</p>
    <div>
        <span class="talla-label">Seleccioná una talla</span>
        <div class="tallas-grid" id="tallasGrid">
        ${producto.tallas.map(t => `
            <button class="talla-btn" data-talla="${t}">${t}</button>
            `).join('')}
        </div>
    </div>

    <button class="btn-primary full-width" id="btnAgregarDesdeDetalle" disabled style="opacity:0.5">
        Agregar al carrito
    </button>
    </div>
    `;

  // Selección de talla
    const tallasGrid = productDetail.querySelector('#tallasGrid');
    const btnAgregar = productDetail.querySelector('#btnAgregarDesdeDetalle');
    tallasGrid.querySelectorAll('.talla-btn').forEach(btn => {
    btn.addEventListener('click', () => {
    tallasGrid.querySelectorAll('.talla-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    tallaSeleccionada = btn.dataset.talla;
    btnAgregar.disabled = false;
    btnAgregar.style.opacity = '1';
    });
    });

    btnAgregar.addEventListener('click', () => {
    if (!tallaSeleccionada) return;
    agregarAlCarrito(productoSeleccionado, tallaSeleccionada);
    cerrarModal(productModal);
    });

    productModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/* ============================================================
    CARRITO — LÓGICA
   ============================================================ */

/**
 * Agrega un producto al carrito, guarda en storage y actualiza la UI.
 * @param {Producto} producto
 * @param {string} talla
 */
function agregarAlCarrito(producto, talla) {
    carrito.agregar(producto, talla);
    guardarCarritoEnStorage();
    actualizarBadgeCarrito();

  // Animación del badge
    cartBadge.classList.remove('bump');
    void cartBadge.offsetWidth; // reflow para reiniciar animación
    cartBadge.classList.add('bump');

    mostrarToast(`✅ ${producto.nombre} (${talla}) agregado al carrito`);
}

/** Actualiza el número del badge del botón carrito */
function actualizarBadgeCarrito() {
    const total = carrito.getTotalUnidades();
    cartBadge.textContent = total;
    cartBadge.style.display = total === 0 ? 'none' : 'flex';
}

/** Renderiza los ítems del carrito dentro del modal */
function renderizarCarrito() {
    cartItems.innerHTML = '';

    if (carrito.items.length === 0) {
    cartEmpty.classList.remove('hidden');
    cartFooter.classList.add('hidden');
    return;
    }

    cartEmpty.classList.add('hidden');
    cartFooter.classList.remove('hidden');

    carrito.items.forEach(item => {
    const div = document.createElement('div');
    div.classList.add('cart-item');
    div.innerHTML = `
        <img src="${item.producto.imagen}" alt="${item.producto.nombre}" class="cart-item__img" />
        div class="cart-item__info">
        <p class="cart-item__name">${item.producto.nombre}</p>
        <p class="cart-item__sub">Talla: ${item.talla}</p>
        </div>
        <div class="cart-item__controls">
        <button class="qty-btn btn-dec" data-key="${item.getKey()}">−</button>
        <span class="qty-value">${item.cantidad}</span>
        <button class="qty-btn btn-inc" data-key="${item.getKey()}">+</button>
        </div>
        <span class="cart-item__price">$${item.getSubtotal().toFixed(2)}</span>
        <button class="cart-item__remove" data-key="${item.getKey()}" title="Eliminar">🗑</button>
    `;
    cartItems.appendChild(div);
    });

  // Eventos de los botones dentro del carrito
    cartItems.querySelectorAll('.btn-dec').forEach(btn => {
    btn.addEventListener('click', () => {
        carrito.decrementar(btn.dataset.key);
        guardarCarritoEnStorage();
        actualizarBadgeCarrito();
        renderizarCarrito();
    });
    });

    cartItems.querySelectorAll('.btn-inc').forEach(btn => {
    btn.addEventListener('click', () => {
        carrito.incrementar(btn.dataset.key);
        guardarCarritoEnStorage();
        actualizarBadgeCarrito();
        renderizarCarrito();
    });
    });

    cartItems.querySelectorAll('.cart-item__remove').forEach(btn => {
    btn.addEventListener('click', () => {
        carrito.eliminar(btn.dataset.key);
        guardarCarritoEnStorage();
        actualizarBadgeCarrito();
        renderizarCarrito();
    });
    });

    cartTotal.textContent = `$${carrito.getTotal().toFixed(2)}`;
}

/* ============================================================
    CHECKOUT
   ============================================================ */

/** Completa el resumen del pedido en el formulario de checkout */
function renderizarResumenPedido() {
    orderSummary.innerHTML = `
    <p class="order-summary__title">Resumen del pedido</p>
    ${carrito.items.map(i => `
        <div class="order-summary__item">
        <span>${i.producto.nombre} (${i.talla}) x${i.cantidad}</span>
        <span>$${i.getSubtotal().toFixed(2)}</span>
        </div>
    `).join('')}
    <hr class="order-summary__divider" />
    <div class="order-summary__total">
    <span>Total</span>
    <span>$${carrito.getTotal().toFixed(2)}</span>
    </div>
    `;
}

/**
 * Valida el formulario de checkout.
 * @returns {{ valid: boolean, cliente: Object }}
 */
function validarCheckout() {
    const nombre     = document.getElementById('inputNombre').value.trim();
    const email      = document.getElementById('inputEmail').value.trim();
    const direccion  = document.getElementById('inputDireccion').value.trim();
    const tarjeta    = document.getElementById('inputTarjeta').value.trim();
    const vencimiento = document.getElementById('inputVencimiento').value.trim();
    const cvv        = document.getElementById('inputCvv').value.trim();

    if (!nombre || !email || !direccion || !tarjeta || !vencimiento || !cvv) {
    mostrarToast('⚠️ Por favor completá todos los campos', 'error');
    return { valid: false };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
    mostrarToast('⚠️ Ingresá un email válido', 'error');
    return { valid: false };
    }

    if (tarjeta.replace(/\s/g, '').length < 16) {
    mostrarToast('⚠️ Número de tarjeta inválido', 'error');
    return { valid: false };
    }

    return {
    valid: true,
    cliente: { nombre, email, direccion },
    };
}

/** Confirma el pedido, guarda en historial y limpia el carrito */
function confirmarPedido() {
    const { valid, cliente } = validarCheckout();
    if (!valid) return;

  // Snapshot de los ítems para el historial
    const itemsSnapshot = carrito.items.map(i => ({
    nombre:   i.producto.nombre,
    talla:    i.talla,
    cantidad: i.cantidad,
    precio:   i.getSubtotal(),
    }));

    const pedido = new Pedido(itemsSnapshot, carrito.getTotal(), cliente);
    historial.unshift(pedido); // agrega al inicio
    guardarHistorialEnStorage();

  // Limpiar carrito
    carrito.vaciar();
    guardarCarritoEnStorage();
    actualizarBadgeCarrito();
    cerrarModal(checkoutModal);
    cerrarModal(cartModal);
    mostrarToast(`🎉 ¡Pedido ${pedido.id} confirmado! Gracias, ${cliente.nombre}.`, 'success', 5000);
}

/* ============================================================
    HISTORIAL DE PEDIDOS
   ============================================================ */

/** Renderiza el historial de pedidos en la sección correspondiente */
function renderizarHistorial() {
    ordersList.innerHTML = '';

    if (historial.length === 0) {
    ordersList.innerHTML = `
        <div class="orders-empty">
        <span>📋</span>
        <p>Todavía no realizaste ningún pedido.</p>
        </div>`;
    return;
    }

    historial.forEach(pedido => {
    const card = document.createElement('div');
    card.classList.add('order-card');

    card.innerHTML = `
        <div class="order-card__header">
        <span class="order-card__id">${pedido.id}</span>
        <div class="order-card__meta">
        <span>${pedido.fecha}</span>
        <span class="order-card__status">${pedido.estado}</span>
        </div>
        </div>
        <div class="order-card__body" id="body-${pedido.id}">
        ${pedido.items.map(i => `
        <div class="order-card__item">
            <span>${i.nombre} (${i.talla}) x${i.cantidad}</span>
            <span>$${i.precio.toFixed(2)}</span>
        </div>
        `).join('')}
        <div class="order-card__total">Total: $${pedido.total.toFixed(2)}</div>
        </div>
    `;

    // Toggle acordeón
    const header = card.querySelector('.order-card__header');
    header.addEventListener('click', () => {
        const body = card.querySelector('.order-card__body');
        body.classList.toggle('open');
    });
    ordersList.appendChild(card);
    });
}

/* ============================================================
    NAVEGACIÓN ENTRE SECCIONES
   ============================================================ */

/**
 * Muestra una sección y oculta las demás.
 * @param {'tienda'|'historial'} seccion
 */
function mostrarSeccion(seccion) {
    sectionTienda.classList.toggle('hidden', seccion !== 'tienda');
    sectionHistorial.classList.toggle('hidden', seccion !== 'historial');
    heroSection.classList.toggle('hidden', seccion !== 'tienda');

  // Actualizar botones de nav
    mainNav.querySelectorAll('.nav__btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.section === seccion);
    });
    if (seccion === 'historial') renderizarHistorial();
}

/* ============================================================
    UTILIDADES: MODALES Y TOASTS
   ============================================================ */

/** Abre el modal del carrito */
function abrirCarrito() {
    renderizarCarrito();
    cartModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Cierra un modal dado.
 * @param {HTMLElement} modal
 */
function cerrarModal(modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
}

/**
 * Muestra un toast con Toastify.
 * @param {string} mensaje
 * @param {'default'|'error'|'success'} tipo
 * @param {number} duracion - ms
 */
function mostrarToast(mensaje, tipo = 'default', duracion = 3000) {
    const colores = {
    default: 'linear-gradient(135deg, #1c1c26, #2a2a3a)',
    error:   'linear-gradient(135deg, #c62828, #e53935)',
    success: 'linear-gradient(135deg, #1b5e20, #00b85a)',
    };

    Toastify({
    text:       mensaje,
    duration:   duracion,
    gravity:    'bottom',
    position:   'right',
    stopOnFocus: true,
    style: {
    background:   colores[tipo] ?? colores.default,
    color:        '#fff',
    borderRadius: '10px',
    padding:      '12px 20px',
    fontSize:     '0.875rem',
    fontFamily:   "'Barlow', sans-serif",
    fontWeight:   '600',
    border:       '1px solid rgba(255,255,255,0.1)',
    boxShadow:    '0 4px 20px rgba(0,0,0,0.4)',
    },
    }).showToast();
}

/* ============================================================
    FORMATEO DE TARJETA (UX)
   ============================================================ */

/** Formatea el número de tarjeta con espacios cada 4 dígitos */
function formatearNumeroTarjeta(input) {
    input.addEventListener('input', () => {
    let val = input.value.replace(/\D/g, '').slice(0, 16);
    input.value = val.replace(/(.{4})/g, '$1 ').trim();
    });
}

/** Formatea el campo de vencimiento MM/AA */
function formatearVencimiento(input) {
    input.addEventListener('input', () => {
    let val = input.value.replace(/\D/g, '').slice(0, 4);
    if (val.length >= 3) val = val.slice(0, 2) + '/' + val.slice(2);
    input.value = val;
    });
}

/* ============================================================
    REGISTRO DE EVENTOS
   ============================================================ */

/** Registra todos los event listeners de la aplicación */
function registrarEventos() {
  // Navegación principal
    mainNav.querySelectorAll('.nav__btn').forEach(btn => {
    btn.addEventListener('click', () => mostrarSeccion(btn.dataset.section));
    });

  // Hero CTA → scroll a productos
    heroCta.addEventListener('click', () => {
    mostrarSeccion('tienda');
    productsGrid.scrollIntoView({ behavior: 'smooth' });
    });

  // Abrir/cerrar carrito
    cartBtn.addEventListener('click', abrirCarrito);
    closeCartBtn.addEventListener('click', () => cerrarModal(cartModal));

  // Cerrar modales al clickear el overlay
    cartModal.addEventListener('click', (e) => {
    if (e.target === cartModal) cerrarModal(cartModal);
    });
    productModal.addEventListener('click', (e) => {
    if (e.target === productModal) cerrarModal(productModal);
    });
    checkoutModal.addEventListener('click', (e) => {
    if (e.target === checkoutModal) cerrarModal(checkoutModal);
    });

  // Cerrar detalle de producto
    closeProductBtn.addEventListener('click', () => cerrarModal(productModal));

  // Ir a checkout desde el carrito
    checkoutBtn.addEventListener('click', () => {
    if (carrito.items.length === 0) {
        mostrarToast('⚠️ Tu carrito está vacío', 'error');
        return;
    }
    cerrarModal(cartModal);
    renderizarResumenPedido();
    checkoutModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    });

  // Cerrar checkout
    closeCheckoutBtn.addEventListener('click', () => cerrarModal(checkoutModal));

  // Confirmar pedido
    confirmOrderBtn.addEventListener('click', confirmarPedido);

  // Filtros de categoría
    filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
    filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filtroActual = btn.dataset.filter;
    renderizarProductos();
    });
    });

  // Búsqueda (con debounce)
    searchInput.addEventListener('input', debounce(() => {
    busqueda = searchInput.value;
    renderizarProductos();
    }, 300));

  // Ordenamiento
    sortSelect.addEventListener('change', () => {
    ordenActual = sortSelect.value;
    renderizarProductos();
    });

  // Limpiar historial
    clearHistoryBtn.addEventListener('click', () => {
    if (historial.length === 0) {
    mostrarToast('El historial ya está vacío', 'default');
    return;
    }
    historial = [];
    guardarHistorialEnStorage();
    renderizarHistorial();
    mostrarToast('🗑 Historial eliminado', 'default');
    });

  // Formato de campos del checkout (se registran una vez que el modal es creado)
    document.getElementById('inputTarjeta').addEventListener('focus', () => {
    formatearNumeroTarjeta(document.getElementById('inputTarjeta'));
    formatearVencimiento(document.getElementById('inputVencimiento'));
    }, { once: true });

  // Cerrar modales con Escape
    document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!cartModal.classList.contains('hidden'))     cerrarModal(cartModal);
    if (!productModal.classList.contains('hidden'))  cerrarModal(productModal);
    if (!checkoutModal.classList.contains('hidden')) cerrarModal(checkoutModal);
    });
}

/* ============================================================
    UTILIDAD: DEBOUNCE
   ============================================================ */

/**
 * Retarda la ejecución de una función hasta que deje de llamarse.
 * @param {Function} fn
 * @param {number} delay - ms
 * @returns {Function}
 */
function debounce(fn, delay) {
    let timer;
    return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
    };
}

/* ============================================================
    INICIALIZACIÓN
   ============================================================ */

/** Punto de entrada principal de la aplicación */
async function init() {
    cargarHistorialDesdeStorage();
    registrarEventos();
    await cargarProductos(); // fetch asíncrono
}

// Arrancar la app cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', init);