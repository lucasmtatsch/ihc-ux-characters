function verificar() {

    let pontos = 0;

    let respostas = document.querySelectorAll("input[type=radio]:checked");

    respostas.forEach((resposta) => {
        if (resposta.value === "correto") {
            pontos++;
        }
    });

    let total = 3;
    let resultado = document.getElementById("resultado");

    let feedback = "";

    if (pontos === 3) {
        feedback = "Looking cool Joker";
    } else if (pontos >= 2) {
        feedback = "Nice Joker!";
    } else {
        feedback = "You missed? Come on, Joker!";
    }

    resultado.innerHTML = `Você fez ${pontos}/${total} pontos! <br> ${feedback}`;
}