class cofre {
    #saldo;
    #historico = [];

    constructor(valorInicial) {
        this.#saldo = valorInicial;
        this.#historico.push(`Saldo inicial: ${valorInicial}`); 
    }

    get saldo() {
        return this.#saldo;
    }

    set saldo(novoValor) {
        this.#saldo = novoValor;
        this.#historico.push(`Saldo alterado para ${novoValor}`);  
    }

    extrato() {
        this.#historico.forEach(msg => console.log(msg));
    }
}

const meuCofre = new cofre(100); 
meuCofre.saldo = 200;
meuCofre.saldo = 350;

meuCofre.extrato();