const notas = [4.0, 3.5, 5.0, 4.2];

let suma = 0;

for (let i = 0; i < notas.length; i++) {
    suma += notas[i];
}

console.log("Promedio:", suma / notas.length);