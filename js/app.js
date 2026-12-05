document.addEventListener("DOMContentLoaded", async () => {
const productos = await obtenerProductos();
const productosGrid = document.getElementById("productos-grid");
const categoriaActual = document.getElementById("categoria-actual");
const filterLinks = document.querySelectorAll(".filter-link");

  // Elementos del menú móvil y desplegable
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const dropdownBtn = document.getElementById("dropdown-btn");
const dropdownMenu = document.getElementById("dropdown-menu");

  // Nombres lindos para el breadcrumb (Inicio / ...)
const nombresCategorias = {
    todos: "Todos los productos",
    amigurumis: "Amigurumis",
    verano: "Cápsula de verano",
    invierno: "Cápsula de invierno"
};

  // 1. Función para dibujar las tarjetas en pantalla
function renderProductos(lista) {
    productosGrid.innerHTML = "";

    if (lista.length === 0) {
    productosGrid.innerHTML = "<p>No hay productos cargados en esta categoría todavía.</p>";
    return;
    }

    lista.forEach(prod => {
    const textoEstado = prod.estado === "stock" ? "En stock" : "Por pedido";
    const claseEstado = prod.estado === "stock" ? "stock" : "pedido";

    const card = document.createElement("a");
    card.href = `producto.html?id=${prod.id}`;
    card.classList.add("producto-card");

    card.innerHTML = `
        <div class="producto-img-wrapper">
        <span class="badge-estado ${claseEstado}">${textoEstado}</span>
        <img src="${prod.imagenes[0]}" alt="${prod.nombre}" loading="lazy">
        </div>
        <h3 class="producto-nombre">${prod.nombre}</h3>
        <span class="producto-precio">${prod.precio}</span>
    `;

    productosGrid.appendChild(card);
    });
}

  // 2. Lógica de filtrado por subdivisiones
filterLinks.forEach(link => {
    link.addEventListener("click", (e) => {
    e.preventDefault();

      // Actualizar clase activa en el menú
    filterLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");

    const categoriaSeleccionada = link.getAttribute("data-categoria");
    categoriaActual.textContent = nombresCategorias[categoriaSeleccionada] || "Productos";

    if (categoriaSeleccionada === "todos") {
        renderProductos(productos);
    } else {
        const filtrados = productos.filter(p => p.categoria === categoriaSeleccionada);
        renderProductos(filtrados);
    }

      // Cerrar menús en celular tras elegir categoría
    dropdownMenu.classList.remove("show");
    nav.classList.remove("open");
    });
});

  // 3. Interacción del menú en dispositivos móviles
menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
});

dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle("show");
});

  // Cerrar desplegable si hacen clic afuera
document.addEventListener("click", () => {
    dropdownMenu.classList.remove("show");
});

// Carga inicial: revisa si viene una categoría filtrada desde producto.html (?cat=...)
const paramsInicio = new URLSearchParams(window.location.search);
const catInicial = paramsInicio.get("cat");

if (catInicial && nombresCategorias[catInicial]) {
    categoriaActual.textContent = nombresCategorias[catInicial];
    filterLinks.forEach(l => {
    l.classList.toggle("active", l.getAttribute("data-categoria") === catInicial);
    });
    renderProductos(productos.filter(p => p.categoria === catInicial));
} else {
    renderProductos(productos);
}
});