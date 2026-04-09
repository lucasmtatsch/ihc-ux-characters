let ativo = false;

function OnClickButton() {
    let imagem = document.querySelector(".botao");
    let texto = document.querySelector(".texto-botao");
    let musica = document.getElementById("musica");
    document.body.style.backgroundColor = "#d82930";

    if (ativo === false) {
        imagem.src = "Imagens/Jokerp5.png"
        texto.innerText = "You'll never see it coming";
        musica.play();
    

    ativo = true; 
    } else {
        imagem.src = "Imagens/botao.png";
        texto.innerText = "Take Your Heart"
        musica.pause();
        musica.currentTime = 0;
        document.body.style.backgroundColor = "white";

        ativo = false
    }
}