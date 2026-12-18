// Contagem regressiva da página inicial.
// Barema: (1) captura da data atual, (2) efetuar a contagem,
// (3) mostrar na tela atualizando a cada segundo.

// Data da largada: sexta-feira, 5 de março de 2027, às 6h.
// Atenção: em new Date(ano, mês, dia...) o mês começa em 0 (janeiro = 0, março = 2).
const dataDoEvento = new Date(2027, 2, 5, 6, 0, 0);

const campoDias = document.getElementById("dias");
const campoHoras = document.getElementById("horas");
const campoMinutos = document.getElementById("minutos");
const campoSegundos = document.getElementById("segundos");
const mensagem = document.getElementById("regressiva-mensagem");

// Coloca um zero à esquerda: 7 vira "07".
function doisDigitos(numero) {
  return String(numero).padStart(2, "0");
}

function atualizarRegressiva() {
  // (1) captura da data atual
  const agora = new Date();

  // (2) a subtração de duas datas dá a diferença em milissegundos
  const diferenca = dataDoEvento - agora;

  if (diferenca <= 0) {
    // O evento já começou: zera o painel e para o relógio.
    campoDias.textContent = "0";
    campoHoras.textContent = "00";
    campoMinutos.textContent = "00";
    campoSegundos.textContent = "00";
    mensagem.textContent = "A largada já foi dada.";
    clearInterval(relogio);
    return;
  }

  const totalDeSegundos = Math.floor(diferenca / 1000);
  const dias = Math.floor(totalDeSegundos / 86400);         // 86400 s = 1 dia
  const horas = Math.floor((totalDeSegundos % 86400) / 3600); // o resto, em horas
  const minutos = Math.floor((totalDeSegundos % 3600) / 60);
  const segundos = totalDeSegundos % 60;

  // (3) mostra na tela
  campoDias.textContent = dias;
  campoHoras.textContent = doisDigitos(horas);
  campoMinutos.textContent = doisDigitos(minutos);
  campoSegundos.textContent = doisDigitos(segundos);
}

// Chama a função a cada 1000 ms (1 segundo). Passamos a função, sem parênteses.
const relogio = setInterval(atualizarRegressiva, 1000);

// Primeira chamada imediata, para não esperar 1 segundo com o painel vazio.
atualizarRegressiva();
