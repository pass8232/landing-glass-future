
let li = document.querySelectorAll("li .pop-link");
let iconeOculos = document.getElementById("icone-oculos");


// inteligência para quando o mouse passar pelo link

li[0].addEventListener('mouseenter', () => {
    iconeOculos.src = "imagens/home.png";
})

li[1].addEventListener('mouseenter', () => {
    iconeOculos.src = "imagens/especificacoes.png";
})
li[2].addEventListener('mouseenter', () => {
    iconeOculos.src = "imagens/fotos.png";
})
li[3].addEventListener('mouseenter', () => {
    iconeOculos.src = "imagens/multimidia.png";
})
li[4].addEventListener('mouseenter', () => {
    iconeOculos.src = "imagens/contato.png";
})

// inteligência para quando o mouse sair do link

li[0].addEventListener('mouseout', () => {
    iconeOculos.src = "imagens/glass-oculos-preto-peq.png";
})

li[1].addEventListener('mouseout', () => {
    iconeOculos.src = "imagens/glass-oculos-preto-peq.png";
})
li[2].addEventListener('mouseout', () => {
    iconeOculos.src = "imagens/glass-oculos-preto-peq.png";
})
li[3].addEventListener('mouseout', () => {
    iconeOculos.src = "imagens/glass-oculos-preto-peq.png";
})
li[4].addEventListener('mouseout', () => {
    iconeOculos.src = "imagens/glass-oculos-preto-peq.png";
})



// Inteligência para mudar o preço

var quantidade = document.getElementById("quantidade");
var preco = document.getElementById("preco");

function mostrarPreco() {
    var precoFinal = 2000 * quantidade.value;
    preco.value = precoFinal
}