const GOOGLE_SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vS3zvQfEaRrVnuBWsCukwUSN_tx72ayRMxw9nYH-qDA60iGF9NPmeRi31V-Ciboup3j0ZeX2Ic-FdWR/pub?output=csv";

async function obtenerProductos() {
try {
    const respuesta = await fetch(GOOGLE_SHEET_CSV_URL);
    if (!respuesta.ok) throw new Error("No se pudo descargar la planilla");
    const textoCSV = await respuesta.text();
    return parsearCSV(textoCSV);
} catch (error) {
    console.error("Error al cargar el catálogo desde Google Sheets:", error);
    return [];
}
}

function parsearCSV(texto) {
const filas = [];
let filaActual = [];
let celdaActual = "";
let dentroDeComillas = false;

for (let i = 0; i < texto.length; i++) {
    const char = texto[i];
    const siguiente = texto[i + 1];

    if (char === '"' && dentroDeComillas && siguiente === '"') {
    celdaActual += '"';
    i++;
    } else if (char === '"') {
    dentroDeComillas = !dentroDeComillas;
    } else if (char === "," && !dentroDeComillas) {
    filaActual.push(celdaActual.trim());
    celdaActual = "";
    } else if ((char === "\r" || char === "\n") && !dentroDeComillas) {
    if (char === "\r" && siguiente === "\n") i++;
    filaActual.push(celdaActual.trim());
    if (filaActual.some(celda => celda !== "")) filas.push(filaActual);
    filaActual = [];
    celdaActual = "";
    } else {
    celdaActual += char;
    }
}

if (celdaActual || filaActual.length > 0) {
    filaActual.push(celdaActual.trim());
    if (filaActual.some(celda => celda !== "")) filas.push(filaActual);
}

if (filas.length < 2) return [];

const encabezados = filas[0];
return filas.slice(1).map(valores => {
    const producto = {};
    encabezados.forEach((clave, index) => {
    producto[clave] = valores[index] || "";
    });

    producto.imagenes = producto.imagenes
    ? producto.imagenes.split(",").map(url => url.trim()).filter(Boolean)
    : ["https://placehold.co/400x500/f6f2fa/3b1e54?text=Sin+Imagen"];

    return producto;
});
}