let xp = 0;

let pontuacao = document.querySelector(".pontuacao")

function atualizarXP(){
    pontuacao.innerText = "Reputação: " + xp;
    }

    function OnclickButtonSim(){
        xp += 10;
        atualizarXP();
    }

    function OnclickButtonNao(){
        xp -= 5;
        atualizarXP();
    }