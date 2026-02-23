class ControleDeEstoque {
    #quantidade;

    constructor(qtd) {
        this.quantidade = qtd;
    }

    get quantidade() {
        return this.#quantidade;
    }

    set quantidade(valor) {
        if (valor >= 0) {
            this.#quantidade = valor;
        } else {
            console.log("Erro: estoque não pode ser negativo.");
        }
    }
}

const estoque = new ControleDeEstoque(10);
estoque.quantidade = -5; // erro
console.log(estoque.quantidade);