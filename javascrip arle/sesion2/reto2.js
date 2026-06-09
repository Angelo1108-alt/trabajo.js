let edad = 20;
let cuentaActiva = true;
let administrador = false;

let puedeEntrar = (edad >= 18 && cuentaActiva) || administrador;
console.log("Caso 1:", puedeEntrar);

edad = 15;
cuentaActiva = true;
administrador = false;
puedeEntrar = (edad >= 18 && cuentaActiva) || administrador;
console.log("Caso 2:", puedeEntrar);

edad = 15;
cuentaActiva = false;
administrador = true;
puedeEntrar = (edad >= 18 && cuentaActiva) || administrador;
console.log("Caso 3:", puedeEntrar);