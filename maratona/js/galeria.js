// Galeria da página "A Cidade", escrita à mão, sem o modal do Bootstrap.
// Barema: (1) montagem da galeria, (2) ao clicar, a foto abre em destaque.
// O destaque usa o elemento nativo <dialog>: showModal() abre por cima da
// página, escurece o fundo e a tecla Esc fecha sozinha.

const itens = document.querySelectorAll(".galeria-item");
const destaque = document.getElementById("destaque");
const imagemDestaque = document.getElementById("destaque-imagem");
const legendaDestaque = document.getElementById("destaque-legenda");
const creditoDestaque = document.getElementById("destaque-credito");
const botaoFechar = document.getElementById("destaque-fechar");
const botaoAnterior = document.getElementById("destaque-anterior");
const botaoProxima = document.getElementById("destaque-proxima");

let atual = 0; // índice da foto que está em destaque

function mostrar(indice) {
  // Dá a volta nas pontas da lista.
  if (indice < 0) {
    indice = itens.length - 1;
  } else if (indice >= itens.length) {
    indice = 0;
  }
  atual = indice;

  const item = itens[atual];
  const miniatura = item.querySelector("img");

  // Os textos vêm dos atributos data-* de cada botão no HTML.
  imagemDestaque.src = miniatura.src;
  imagemDestaque.alt = miniatura.alt;
  legendaDestaque.textContent = item.dataset.legenda;
  creditoDestaque.textContent = "Foto: " + item.dataset.credito;
}

itens.forEach(function (item, indice) {
  item.addEventListener("click", function () {
    mostrar(indice);
    destaque.showModal();
  });
});

botaoFechar.addEventListener("click", function () {
  destaque.close();
});

botaoAnterior.addEventListener("click", function () {
  mostrar(atual - 1);
});

botaoProxima.addEventListener("click", function () {
  mostrar(atual + 1);
});

// Clique no fundo escuro (fora da foto) também fecha.
destaque.addEventListener("click", function (evento) {
  if (evento.target === destaque) {
    destaque.close();
  }
});

// Setas do teclado trocam de foto enquanto o destaque está aberto.
destaque.addEventListener("keydown", function (evento) {
  if (evento.key === "ArrowLeft") {
    mostrar(atual - 1);
  } else if (evento.key === "ArrowRight") {
    mostrar(atual + 1);
  }
});
