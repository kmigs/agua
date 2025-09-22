document.getElementById('calcularBtn').addEventListener('click', function() {
    
    const pesoInput = document.getElementById('peso').value.replace(',', '.');
    const alturaInput = document.getElementById('altura').value.replace(',', '.');

    const peso = parseFloat(pesoInput);
    const altura = parseFloat(alturaInput);
    
    const resultadoDiv = document.getElementById('resultado');

    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
        resultadoDiv.innerHTML = `<span style="color: red;">Por favor, insira valores válidos para peso e altura.</span>`;
        return;
    }

    const aguaRecomendada = (peso * 35) / 1000;
    const imc = peso / (altura * altura);

    // ---- NOSSA FERRAMENTA DE TESTE ----
    // As linhas abaixo vão imprimir os valores no console do navegador.
    console.log("--- INICIANDO NOVO CÁLCULO ---");
    console.log("Valor que peguei do campo Peso:", peso);
    console.log("Valor que peguei do campo Altura:", altura);
    console.log("Resultado do cálculo de Água (Litros):", aguaRecomendada);
    console.log("Resultado do cálculo de IMC:", imc);
    console.log("--- FIM DO CÁLCULO ---");
    // ------------------------------------

    resultadoDiv.innerHTML = `
        Com base no seu peso, você deve beber aproximadamente <strong>${aguaRecomendada.toFixed(2)} litros</strong> de água por dia.
        <br><br>
        Seu IMC é <strong>${imc.toFixed(2)}</strong>.
    `;
});