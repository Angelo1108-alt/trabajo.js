const ventas = [100000, 200000, 300000, 150000];

let total = 0;

for (let venta of ventas) {
    total += venta;
}

console.log("Total vendido:", total);