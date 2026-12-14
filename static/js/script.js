const tela = document.getElementById("tela");
const teclado = document.querySelector(".teclado");

teclado.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    
    const {valor, acao} = btn.dataset;

    if (acao === "limpar") {
        tela.value = "0";
        return;
    }

    if (acao === "apagar") {
        tela.value = tela.value.length > 1 ? tela.value.slice(0, -1) : "0";
        return;
    }

    if (acao === "calcular") {
        try {
            const expressao = tela.value.replace(/%g/, "/100");
            const resultado = Function(`"use strict"; return (${expressao})`)();
            tela.value = Number.isFinite(resultado) ? String(resultado): "Erro";

        } catch {
            tela.value = "Erro";
        }
        return;
    }

    if (valor) {
        if (tela.value === "0" && valor !== ".") {
            tela.value = valor;
        } else {
            tela.value += valor;
        }
    }
});
