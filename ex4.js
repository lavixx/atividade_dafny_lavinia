class PerfilDigital {
    #nomeCompleto;

    constructor(nome) {
        this.nomeCompleto = nome;
    }

    set nomeCompleto(nome) {
        this.#nomeCompleto = nome.toUpperCase();
    }

    get nomeCompleto() {
        return this.#nomeCompleto.split(" ")[0];
    }
}

const perfil = new PerfilDigital("Dafny Silva");
console.log(perfil.nomeCompleto);