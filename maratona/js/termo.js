// Aceite do Termo de Responsabilidade.
// O botão de confirmar começa desabilitado e só é liberado com a caixa marcada.

const formularioTermo = document.getElementById("form-termo");
const aceite = document.getElementById("aceite");
const botaoConfirmar = document.getElementById("confirmar");
const resultadoTermo = document.getElementById("resultado");

aceite.addEventListener("change", function () {
  botaoConfirmar.disabled = !aceite.checked;
});

formularioTermo.addEventListener("submit", function (evento) {
  evento.preventDefault(); // sem servidor neste projeto
  resultadoTermo.textContent = "";
  resultadoTermo.className = "";

  if (!formularioTermo.checkValidity() || !aceite.checked) {
    formularioTermo.classList.add("was-validated");
    resultadoTermo.className = "alert alert-danger";
    resultadoTermo.textContent = "Preencha o nome e confirme a leitura do termo.";
    return;
  }

  const nome = document.getElementById("nome-termo").value.trim();
  const agora = new Date().toLocaleString("pt-BR");
  resultadoTermo.className = "alert alert-success";
  resultadoTermo.textContent = "Aceite simulado por " + nome + " em " + agora + ".";

  formularioTermo.reset();
  formularioTermo.classList.remove("was-validated");
  botaoConfirmar.disabled = true;
});
