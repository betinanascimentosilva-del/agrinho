function calcular() {

    const pessoas = Number(document.getElementById("pessoas").value);
    const banhos = Number(document.getElementById("banhos").value);
    const tempoBanho = Number(document.getElementById("tempoBanho").value);

    if (pessoas <= 0 || banhos < 0 || tempoBanho <= 0) {
        document.getElementById("resultado").innerHTML =
            "Preencha todos os campos corretamente.";
        return;
    }

    // Chuveiro: média de 9 litros por minuto
    const litrosPorMinuto = 9;

    const consumoDiario =
        pessoas * banhos * tempoBanho * litrosPorMinuto;

    const consumoMensal = consumoDiario * 30;

    // Economia reduzindo 5 minutos por banho
    const economiaMensal =
        pessoas * banhos * 5 * litrosPorMinuto * 30;

    document.getElementById("resultado").innerHTML = `
        <p>💧 Consumo diário: ${consumoDiario.toFixed(0)} litros</p>
        <p>📅 Consumo mensal: ${consumoMensal.toFixed(0)} litros</p>
        <p>🌱 Economia possível reduzindo 5 minutos do banho:
        ${economiaMensal.toFixed(0)} litros/mês</p>
    `;
}