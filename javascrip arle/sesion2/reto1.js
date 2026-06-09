const salarioMensual = 2000000;
const quincena = salarioMensual / 2;

const salud = quincena * 0.04;
const pension = quincena * 0.04;
const prestamo = 100000;

let neto = quincena;

neto -= salud;
neto -= pension;
neto -= prestamo;

console.log("Quincena:", quincena);
console.log("Salud:", salud);
console.log("Pensión:", pension);
console.log("Préstamo:", prestamo);
console.log("Neto:", neto);