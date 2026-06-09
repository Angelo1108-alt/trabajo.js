const inventario = [
    { nombre: "Mouse", precio: 50000 },
    { nombre: "Teclado", precio: 120000 },
    { nombre: "Monitor", precio: 900000 }
];

for (let producto of inventario) {
    console.log(`${producto.nombre} - $${producto.precio}`);
}