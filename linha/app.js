const pontos = document.querySelectorAll(".ponto");

const imagem = document.getElementById("imagem");
const titulo = document.getElementById("titulo");
const descricao = document.getElementById("descricao");

pontos.forEach(ponto => {

    ponto.addEventListener("mouseover", () => {

        imagem.src = ponto.dataset.imagem;
        titulo.textContent = ponto.dataset.titulo;
        descricao.textContent = ponto.dataset.descricao;

    });

});