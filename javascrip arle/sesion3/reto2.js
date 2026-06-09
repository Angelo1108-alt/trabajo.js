const tipo = "moto";
const horas = 4;

const valorHora =
    tipo === "carro" ? 3000 :
    tipo === "moto" ? 1500 :
    0;

const total = valorHora * horas;

console.log(`Tipo: ${tipo} | Horas: ${horas} | Total: $${total}`);