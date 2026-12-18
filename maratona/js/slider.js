// Slider da página inicial (5 fotos), escrito à mão, sem o carousel do Bootstrap.
// Ideia: os slides ficam em fila dentro do "trilho" (display: flex no CSS).
// Para mostrar o slide N, empurramos o trilho N x 100% para a esquerda.

const trilho = document.getElementById("slider-trilho");
const slides = trilho.querySelectorAll(".slide");
const botaoAnterior = document.getElementById("slider-anterior");
const botaoProximo = document.getElementById("slider-proximo");
const areaDosPontos = document.getElementById("slider-pontos");
const slider = document.getElementById("slider");

let posicao = 0;        // índice do slide que está aparecendo (0 a 4)
let passagemAutomatica; // guarda o setInterval para podermos pausar

// Monta os "pontinhos" de navegação, um para cada foto.
const pontos = [];
slides.forEach(function (slide, indice) {
  const ponto = document.createElement("button");
  ponto.type = "button";
  ponto.className = "slider-ponto";
  ponto.setAttribute("aria-label", "Ir para a foto " + (indice + 1));
  ponto.addEventListener("click", function () {
    irPara(indice);
  });
  areaDosPontos.appendChild(ponto);
  pontos.push(ponto);
});

function irPara(novaPosicao) {
  // Dá a volta: depois da última vem a primeira, e antes da primeira vem a última.
  if (novaPosicao < 0) {
    novaPosicao = slides.length - 1;
  } else if (novaPosicao >= slides.length) {
    novaPosicao = 0;
  }
  posicao = novaPosicao;

  // É esta linha que faz a foto mover para o lado (a transição está no CSS).
  trilho.style.transform = "translateX(-" + posicao * 100 + "%)";

  pontos.forEach(function (ponto, indice) {
    ponto.classList.toggle("ativo", indice === posicao);
  });
}

function proximo() {
  irPara(posicao + 1);
}

function anterior() {
  irPara(posicao - 1);
}

function iniciarPassagem() {
  passagemAutomatica = setInterval(proximo, 5000); // troca a cada 5 segundos
}

function pausarPassagem() {
  clearInterval(passagemAutomatica);
}

botaoProximo.addEventListener("click", proximo);
botaoAnterior.addEventListener("click", anterior);

// Pausa enquanto o mouse ou o foco do teclado está sobre o slider.
slider.addEventListener("mouseenter", pausarPassagem);
slider.addEventListener("mouseleave", iniciarPassagem);
slider.addEventListener("focusin", pausarPassagem);
slider.addEventListener("focusout", iniciarPassagem);

irPara(0);
iniciarPassagem();
