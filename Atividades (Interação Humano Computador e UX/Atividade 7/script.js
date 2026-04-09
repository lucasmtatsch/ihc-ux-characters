let ativo = false;

function OnClickButton() {
    let imagem = document.querySelector(".botao");
    let texto = document.querySelector(".texto-botao");
    let musica = document.getElementById("musica");
    document.body.style.backgroundColor = "#520001";

    if (ativo === false) {
        texto.innerText = "Tema mais escuro";
    

    ativo = true; 
    } else {
        imagem.src = "Imagens/botao.png";
        texto.innerText = "Tema Claro"
        musica.pause();
        musica.currentTime = 0;
        document.body.style.backgroundColor = "white";

        ativo = false
    }
}