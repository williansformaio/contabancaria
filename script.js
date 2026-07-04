// Home
const nome = document.getElementById("nome");
const cpf = document.getElementById("cpf");
const btnLogin = document.getElementById("btnLogin");
const home = document.getElementById("home");

// Página 2
const pagina2 = document.getElementById("pagina2");
const saldo = document.getElementById("saldo");
const opcoes = document.getElementById("opcoes");
const btnSacar = document.getElementById("btnSacar");
const btnDepositar = document.getElementById("btnDepositar");

// Página 3
const pagina3 = document.getElementById("pagina3");
const valorSaque = document.getElementById("valorSaque");
const btnEnviarSaque = document.getElementById("btnEnviarSaque");
const mensagemSaque = document.getElementById("mensagemSaque");

// Página 4
const pagina4 = document.getElementById("pagina4");
const valorDeposito = document.getElementById("valorDeposito");
const btnEnviarDeposito = document.getElementById("btnEnviarDeposito");
const mensagemDeposito = document.getElementById("mensagemDeposito");
//Voltar
const btnVoltar2 = document.getElementById("btnVoltar2");
const btnVoltar3 = document.getElementById("btnVoltar3");
const btnVoltar4 = document.getElementById("btnVoltar4");
//
let conta;



class ContaBancaria {
    constructor(nome, cpf, saldo) {
        this.nome = nome;
        this.cpf = cpf;
        this.saldo = saldo;
    }

    sacar(valor) {
        if (valor <= 0) {
            return false;
        }

        if (valor > this.saldo) {
            return false;
        }

        this.saldo -= valor;
        return true;
    }

    depositar(valor) {
        if (valor <= 0) {
            return false;
        }

        this.saldo += valor;
        return true;
    }
}

btnLogin.addEventListener("click", function () {

    // Verifica se o nome possui apenas letras e espaços
    const nomeValido = /^[A-Za-zÀ-ÿ\s]+$/.test(nome.value);

    // Remove caracteres que não sejam números do CPF
    const cpfLimpo = cpf.value.replace(/\D/g, "");

    // Verifica se o CPF possui 11 dígitos
    const cpfValido = cpfLimpo.length === 11;

    if (nomeValido && cpfValido) {

        home.style.display = "none";
        pagina2.style.display = "block";

        conta = new ContaBancaria(nome.value, cpfLimpo, 10000);

        saldo.textContent = `R$ ${conta.saldo.toFixed(2)}`;

    } else {
        alert("Nome ou CPF inválido!");
    }

});

// Botão Sacar
btnSacar.addEventListener("click", function () {
    pagina2.style.display = "none";
    pagina3.style.display = "block";
});

// Confirmar saque
btnEnviarSaque.addEventListener("click", function () {

    const valor = Number(valorSaque.value);

    if (conta.sacar(valor)) {
        saldo.textContent = `R$ ${conta.saldo.toFixed(2)}`;
        mensagemSaque.style.display = "block";
    } else {
        alert("Não foi possível realizar o saque.");
    }

});

// Botão Depositar
btnDepositar.addEventListener("click", function () {
    pagina2.style.display = "none";
    pagina4.style.display = "block";
});

// Confirmar depósito
btnEnviarDeposito.addEventListener("click", function () {

    const valor = Number(valorDeposito.value);

    if (conta.depositar(valor)) {
        saldo.textContent = `R$ ${conta.saldo.toFixed(2)}`;
        mensagemDeposito.style.display = "block";
    } else {
        alert("Valor inválido.");
    }

});

btnVoltar2.addEventListener("click", function () {
    pagina2.style.display = "none";
    home.style.display = "block";
});

btnVoltar3.addEventListener("click", function () {
    pagina3.style.display = "none";
    pagina2.style.display = "block";
});

btnVoltar4.addEventListener("click", function () {
    pagina4.style.display = "none";
    pagina2.style.display = "block";
});