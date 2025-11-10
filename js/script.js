class IMC {
    constructor(peso, altura) {
        this.peso = peso;
        this.altura = altura / 100;
    }

    calcularIMC() {
        const imc = this.peso / (this.altura * this.altura);
        return imc.toFixed(2);
    }

    obtenerCat() {
        const imc = this.calcularIMC();
        if (imc < 18.5) return "Bajo peso";
        else if (imc < 24.9) return "Peso normal";
        else if (imc < 29.9) return "Sobrepeso";
        else return "Obesidad";
    }

    resumen() {
        const imc = this.calcularIMC();
        const categoria = this.obtenerCat();
        return `Tu IMC es ${imc}. ${categoria}.`;
    }
}

document.getElementById("formIMC").addEventListener("submit", function(e) {
    e.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    const alturaCm = parseFloat(document.getElementById("altura").value);

    const persona = new IMC(peso, alturaCm);

    document.getElementById("resultadoIMC").innerText = persona.resumen();
});
