const numeroSecreto = 45;
const intentos = [10, 20, 30, 45];

let i = 0;
let contador = 0;

while (intentos[i] !== numeroSecreto) {
    contador++;
    i++;
}

contador++;
console.log(`Acertó en ${contador} intentos`);