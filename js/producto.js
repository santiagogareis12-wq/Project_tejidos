document.addEventListener("DOMContentLoaded", async () => {
const productos = await obtenerProductos();
  // 1. Lógica del menú hamburguesa (igual que en app.js para que funcione en celular)
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const dropdownBtn = document.getElementById("dropdown-btn");
const dropdownMenu = document.getElementById("dropdown-menu");

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
dropdownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle("show");
});
document.addEventListener("click", () => dropdownMenu.classList.remove("show"));

  // 2. Leer el parámetro "?id=" de la URL (ej: producto.html?id=chaleco-motus)
const params = new URLSearchParams(window.location.search);
const productoId = params.get("id");

  // 3. Buscar el producto en el array "productos" (que viene de data.js)
const producto = productos.find(p => p.id === productoId);

  // Si alguien entra sin ID o con un ID que no existe, mostramos aviso
if (!producto) {
    document.getElementById("detalle-contenedor").innerHTML = `
    <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 0;">
        <h2>Producto no encontrado</h2>
        <p style="margin: 1rem 0;">El tejido que buscás no está disponible o el enlace es incorrecto.</p>
        <a href="index.html" class="btn-contacto">Volver al catálogo</a>
    </div>
    `;
    return;
}

  // 4. Actualizar el <title> de la pestaña y el breadcrumb
const nombresCategorias = {
    amigurumis: "Amigurumis",
    verano: "Cápsula de verano",
    invierno: "Cápsula de invierno"
};

document.title = `${producto.nombre} | Tejido y Delirio`;
document.getElementById("breadcrumb-categoria").textContent = nombresCategorias[producto.categoria] || "Productos";
document.getElementById("breadcrumb-nombre").textContent = producto.nombre;

  // 5. Rellenar los textos del producto
const badgeEstado = document.getElementById("producto-estado");
badgeEstado.textContent = producto.estado === "stock" ? "En stock" : "Por pedido";
if (producto.estado !== "stock") badgeEstado.classList.add("pedido");

document.getElementById("producto-titulo").textContent = producto.nombre;
document.getElementById("producto-precio").textContent = producto.precio;
document.getElementById("producto-descripcion").textContent = producto.descripcion;
document.getElementById("producto-personalizaciones").textContent = producto.personalizaciones;
document.getElementById("producto-pago").textContent = producto.pago;
document.getElementById("producto-tiempo").textContent = producto.tiempoProduccion;
document.getElementById("producto-material").textContent = producto.material;

  // 6. Armar la galería de fotos (foto principal + miniaturas clicables)
const imgPrincipal = document.getElementById("imagen-principal");
const miniaturasContainer = document.getElementById("miniaturas-container");

  // Mostramos la primera foto por defecto
imgPrincipal.src = producto.imagenes[0];
imgPrincipal.alt = producto.nombre;

  // Creamos una miniatura por cada imagen del producto
producto.imagenes.forEach((urlFoto, index) => {
    const thumb = document.createElement("img");
    thumb.src = urlFoto;
    thumb.alt = `${producto.nombre} vista ${index + 1}`;
    thumb.classList.add("miniatura-img");
    if (index === 0) thumb.classList.add("activa");

    // Al hacer clic en una miniatura, cambia la foto grande y marca la activa
    thumb.addEventListener("click", () => {
    imgPrincipal.src = urlFoto;
    document.querySelectorAll(".miniatura-img").forEach(img => img.classList.remove("activa"));
    thumb.classList.add("activa");
    });

    miniaturasContainer.appendChild(thumb);
});

// 7. Armar el enlace dinámico de WhatsApp con el nombre del tejido

const telefonoWhatsApp = "5493364023151";
const mensaje = `Hola! Vengo de la web y me interesa consultar por: ${producto.nombre} (${producto.precio})`;
const urlWhatsApp = `https://wa.me/${telefonoWhatsApp}?text=${encodeURIComponent(mensaje)}`;

document.getElementById("btn-whatsapp").href = urlWhatsApp;

// Arma el enlace dinámico de IG con el nombre del tejido
  const btnInstagram = document.getElementById("btn-instagram");
  const usuarioInstagram = "tejidoydelirio.sn";
  const urlInstagram = `https://www.instagram.com/${usuarioInstagram}/`;
  btnInstagram.href = urlInstagram;

  btnInstagram.addEventListener("click", async (e) => {
    e.preventDefault(); // Evita que cambie de pestaña antes de terminar de copiar

    try {
      await navigator.clipboard.writeText(mensaje);
    } catch (err) {
      // Respaldo por si algún navegador bloquea la API moderna
      const areaTexto = document.createElement("textarea");
      areaTexto.value = mensaje;
      document.body.appendChild(areaTexto);
      areaTexto.select();
      document.execCommand("copy");
      document.body.removeChild(areaTexto);
    }

    const textoOriginal = btnInstagram.innerHTML;
    btnInstagram.textContent = "¡Mensaje copiado! Pegalo en el chat";
    setTimeout(() => {
      btnInstagram.innerHTML = textoOriginal;
    }, 3000);

    // Una vez copiado al portapapeles, abrimos Instagram en una pestaña nueva
    window.open(urlInstagram, "_blank");
  });
});