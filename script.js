const visor = document.getElementById("visor");
const botoes = document.querySelectorAll("button");

let expressao = "";

function atualizarVisor() {
    visor.value = expressao || "0";
}

function limpar() {
    expressao = "";
    atualizarVisor();
}

function apagar() {
    expressao = expressao.slice(0, -1);
    atualizarVisor();
}

function adicionar(valor) {
    const operadores = ["+", "-", "*", "/", "%"];

    const ultimo = expressao.slice(-1);

    if (operadores.includes(valor)) {
        if (expressao === "" && valor !== "-") {
            return;
        }

        if (operadores.includes(ultimo)) {
            expressao = expressao.slice(0, -1);
        }
    }

    if (valor === ".") {
        const numeroAtual = expressao.split(/[+\-*/%]/).pop();

        if (numeroAtual.includes(".")) {
            return;
        }
    }

    expressao += valor;
    atualizarVisor();
}

function calcular() {
    try {
        if (expressao === "") {
            return;
        }

        const resultado = Function(
            '"use strict"; return (' + expressao + ')'
        )();

        if (!Number.isFinite(resultado)) {
            throw new Error("Resultado inválido");
        }

        expressao = String(
            Number(resultado.toFixed(10))
        );

        atualizarVisor();

    } catch {
        visor.value = "Erro";
        expressao = "";
    }
}

botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const valor = botao.dataset.valor;
        const acao = botao.dataset.acao;

        if (acao === "limpar") {
            limpar();
        } else if (acao === "apagar") {
            apagar();
        } else if (acao === "calcular") {
            calcular();
        } else if (valor !== undefined) {
            adicionar(valor);
        }
    });
});

atualizarVisor();