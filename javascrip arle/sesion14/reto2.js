const cuenta = {
    titular: "Juan",
    saldo: 1000,

    depositar(valor) {
        this.saldo += valor;
    }
};

cuenta.depositar(500);

console.log(cuenta.saldo);