class termometro {
    #temperatura;

    constructor(valor) {
        this.temperatura = valor;
    }

    get temperatura() {
        return this.#temperatura;
    }

    set temperatura(valor) {
        if (typeof valor === "number") {
            this.#temperatura = valor;
        } else {
            console.log("Valor inválido. Apenas números são aceitos.");
        }
    }
}

const t = new termometro(25);
console.log(t.temperatura);

t.temperatura = "quente"; // vai ignorar
console.log(t.temperatura);