// Datos de prueba para el Sprint 1.
// En el Sprint 2 reemplazaremos esto por la lectura desde Google Sheets.
const productos = [
{
    id: "chaleco-motus",
    nombre: "Chaleco Motus",
    precio: "$95.000,00",
    categoria: "invierno",
    estado: "pedido", // "stock" o "pedido"
    imagenes: [
    "https://placehold.co/400x500/f6f2fa/3b1e54?text=Chaleco+Motus+1",
    "https://placehold.co/400x500/e5dce8/3b1e54?text=Guia+de+Medidas"
    ],
    descripcion: "Motus significa movimiento en latín y eso es todo lo que transmite este chaleco tejido a mano.",
    personalizaciones: "¿Querés ajustar el largo, las mangas, el calce o elegir otros colores? Escribime para consultar opciones.",
    pago: "Para confirmar tu pedido, abonás una seña del 50%. El saldo restante se paga antes de la entrega.",
    tiempoProduccion: "De 15 a 25 días aproximadamente, a partir de la confirmación del pedido.",
    material: "100% acrílico hipoalergénico."
},
{
    id: "cardigan-dolcezza",
    nombre: "Cárdigan Dolcezza",
    precio: "$170.000,00",
    categoria: "invierno",
    estado: "pedido",
    imagenes: [
    "https://placehold.co/400x500/f6f2fa/3b1e54?text=Cardigan+Dolcezza"
    ],
    descripcion: "Cárdigan tejido súper abrigado y cómodo, ideal para los días más fríos.",
    personalizaciones: "Disponible en paleta de violetas, crudo o colores a elección.",
    pago: "Seña del 50% para iniciar el tejido.",
    tiempoProduccion: "De 20 a 30 días aproximadamente.",
    material: "Lana semi-gorda suave."
},
{
    id: "top-verano-lila",
    nombre: "Top Crochet Lila",
    precio: "$42.000,00",
    categoria: "verano",
    estado: "stock",
    imagenes: [
    "https://placehold.co/400x500/f6f2fa/6a359c?text=Top+Verano+Lila"
    ],
    descripcion: "Top liviano tejido al crochet, fresco y calado para el verano.",
    personalizaciones: "Entrega inmediata en talle S/M. Otros talles por pedido.",
    pago: "Pago total al retirar o coordinar envío.",
    tiempoProduccion: "Entrega inmediata (en stock).",
    material: "Hilo de algodón 100%."
},
{
    id: "amigurumi-conejito",
    nombre: "Amigurumi Conejito Apego",
    precio: "$28.000,00",
    categoria: "amigurumis",
    estado: "stock",
    imagenes: [
    "https://placehold.co/400x500/f6f2fa/9b7ebd?text=Amigurumi+Conejo"
    ],
    descripcion: "Muñeco de apego tejido a mano con ojos de seguridad, ideal para regalar.",
    personalizaciones: "Podés pedirlo con el color de ropita que más te guste.",
    pago: "Entrega inmediata o seña del 50% si es personalizado.",
    tiempoProduccion: "Entrega inmediata (en stock).",
    material: "Hilo de algodón y relleno de vellón siliconado."
}
];