// Classe que representa o Parquímetro
class Parquimetro {
    calcularTempo() {
        const valor = parseFloat(document.getElementById("valor").value);
        const resultado = document.getElementById("resultado");

        if (isNaN(valor) || valor <= 0) {
            resultado.textContent = "❌ Insira um valor válido.";
            return;
        }

        let tempo = 0;
        let troco = 0;

        if (valor < 1.00) {
            resultado.textContent = "⚠️ Valor insuficiente! O mínimo é R$1,00.";
            return;
        } else if (valor >= 1.00 && valor < 1.75) {
            tempo = 30;
            troco = valor - 1.00;
        } else if (valor >= 1.75 && valor < 3.00) {
            tempo = 60;
            troco = valor - 1.75;
        } else {
            tempo = 120;
            troco = valor - 3.00;
        }

        resultado.innerHTML = `
            ⏱️ Tempo de permanência: <strong>${tempo} minutos</strong><br>
            💰 Troco: <strong>R$ ${troco.toFixed(2)}</strong>
        `;
    }
}

const parquimetro = new Parquimetro();
