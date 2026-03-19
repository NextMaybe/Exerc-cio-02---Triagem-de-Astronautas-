// TODO: Implemente a função avaliarCandidato() aqui
// Dicas:
// 1. Pegue os valores dos inputs usando getElementById() e .value
// 2. Converta os valores para número usando Number()
// 3. Declare variáveis para armazenar os valores
// 4. Use if/else para verificar os critérios
// 5. Atualize o parágrafo com id="resultado" usando innerHTML
// 6. Adicione a classe apropriada (.apto ou .inapto) usando classList.add()

function avaliarCandidato() {
    let idade = Number(document.getElementById("idade").value);
    let horas = Number(document.getElementById("horas").value);
    let nota = Number(document.getElementById("nota").value);

    let resultado = document.getElementById("resultado");

    resultado.classList.remove("apto", "inapto");

    if (idade < 25 || idade > 45) {
        resultado.innerText = "Reprovado: Idade inadequada!";
        resultado.classList.add("inapto");
    } 
    else if (horas < 1000) {
        resultado.innerText = "Reprovado: Horas de voo insuficientes!";
        resultado.classList.add("inapto");
    } 
    else if (nota < 8) {
        resultado.innerText = "Reprovado: Nota psicológica insuficiente!";
        resultado.classList.add("inapto");
    } 
    else {
        resultado.innerText = "Aprovado: Candidato apto!";
        resultado.classList.add("apto");
    }
}