// Crítica do formulário de inscrição.
// Barema: (1) todos os campos obrigatórios, (2) IMC dentro da faixa de 17 a 35.
// IMC = peso (kg) / altura (m) ao quadrado.

const IMC_MINIMO = 17;
const IMC_MAXIMO = 35;

const formulario = document.getElementById("form-inscricao");
const campoNascimento = document.getElementById("nascimento");
const campoPeso = document.getElementById("peso");
const campoAltura = document.getElementById("altura");
const quadroImc = document.getElementById("imc-quadro");
const valorImc = document.getElementById("imc-valor");
const mensagemImc = document.getElementById("imc-mensagem");
const erroPeso = document.getElementById("peso-erro");
const resultado = document.getElementById("resultado");

// Ninguém nasce no futuro: a data máxima é hoje (formato AAAA-MM-DD).
campoNascimento.max = new Date().toISOString().slice(0, 10);

// Devolve o IMC, ou null se peso/altura ainda não foram preenchidos.
function calcularImc() {
  const peso = parseFloat(campoPeso.value);
  const altura = parseFloat(campoAltura.value);
  if (isNaN(peso) || isNaN(altura) || altura <= 0) {
    return null;
  }
  // Só a apresentação é arredondada.
  return peso / (altura * altura);
}

// Recalcula o IMC, atualiza o quadro na tela e marca o campo como válido ou não.
function criticarImc() {
  const imc = calcularImc();
  quadroImc.classList.remove("imc-ok", "imc-fora");

  if (imc === null) {
    valorImc.textContent = "--";
    mensagemImc.textContent = "Informe peso e altura para calcular o IMC.";
    campoPeso.setCustomValidity(""); // quem acusa o vazio é o "required"
    erroPeso.textContent = "Informe o peso em quilos.";
    return;
  }

  valorImc.textContent = imc.toFixed(1).replace(".", ",");

  if (imc < IMC_MINIMO || imc > IMC_MAXIMO) {
    const aviso = "IMC fora da faixa permitida (de 17 a 35). A inscrição não pode ser enviada.";
    quadroImc.classList.add("imc-fora");
    mensagemImc.textContent = aviso;
    // setCustomValidity com texto = campo inválido: o checkValidity() passa a
    // devolver false e o formulário não é enviado.
    campoPeso.setCustomValidity(aviso);
    erroPeso.textContent = aviso;
  } else {
    quadroImc.classList.add("imc-ok");
    mensagemImc.textContent = "IMC dentro da faixa permitida (de 17 a 35).";
    campoPeso.setCustomValidity(""); // texto vazio = campo válido
    erroPeso.textContent = "Informe o peso em quilos.";
  }
}

campoPeso.addEventListener("input", criticarImc);
campoAltura.addEventListener("input", criticarImc);

formulario.addEventListener("submit", function (evento) {
  // Sem servidor neste projeto: impedimos o envio real e tratamos tudo aqui.
  evento.preventDefault();
  criticarImc();
  resultado.textContent = "";
  resultado.className = "";

  // checkValidity() confere os "required", os min/max e o setCustomValidity do IMC.
  if (!formulario.checkValidity()) {
    formulario.classList.add("was-validated"); // o Bootstrap pinta os campos
    resultado.className = "alert alert-danger";
    resultado.textContent = "Inscrição não enviada: confira os campos destacados.";
    return;
  }

  const nome = document.getElementById("nome").value.trim();
  const prova = document.getElementById("prova").value;
  resultado.className = "alert alert-success";
  resultado.textContent =
    "Simulação concluída, " + nome + ". Prova: " + prova + ". IMC: " + valorImc.textContent + ".";

  formulario.reset();
  formulario.classList.remove("was-validated");
  criticarImc();
});

criticarImc();
