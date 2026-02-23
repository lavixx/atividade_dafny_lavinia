class usuario {
    #email;
    #senha;

    constructor(email, senha) {
        this.#email = email;
        this.#senha = senha;
    }

    get email() {
        return this.#email;
    }

    verificarSenha(palpite) {
        return palpite === this.#senha;
    }
}

const user = new usuario("teste@email.com", "1234");

console.log(user.email);
console.log(user.verificarSenha("1234")); // true
console.log(user.verificarSenha("0000")); // false