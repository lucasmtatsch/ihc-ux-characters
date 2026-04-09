function mostrarPersonagem(nome) {

    let titulo = "";
    let descricao = "";

    if (nome === "Joker") {
    titulo = "Joker";
    descricao = "Um estudante transferido injustiçado pelo sistema. Desperta seu poder ao se rebelar contra a corrupção e se torna o líder dos Phantom Thieves.";
    }
    
    if (nome === "Mona") {
    titulo = "Mona";
    descricao = "Uma criatura misteriosa do Metaverso que perdeu suas memórias. Guia o grupo enquanto busca descobrir sua verdadeira identidade.";
    } 
    
    if (nome === "Skull") {
    titulo = "Skull";
    descricao = "Ex-atleta que teve sua vida destruída por um professor abusivo. Decide se rebelar contra injustiças ao lado de Joker.";
    }

    if (nome === "Panther") {
    titulo = "Panther";
    descricao = "Modelo que sofre com assédio e injustiça. Entra para os Phantom Thieves para proteger quem ama e lutar contra abusadores.";
    }

    if (nome === "Fox") {
    titulo = "Fox";
    descricao = "Artista talentoso explorado por seu mentor. Desperta ao perceber a verdade e busca expressar a beleza da liberdade em suas obras.";
    }

    if (nome === "Queen") {
    titulo = "Queen";
    descricao = "Estudante exemplar pressionada pela sociedade. Se junta ao grupo após questionar a autoridade e buscar seu próprio caminho.";
    }

    if (nome === "Oracle") {
    titulo = "Oracle";
    descricao = "Gênio hacker que vive isolada pela culpa do passado. Enfrenta seus traumas e encontra força ao se conectar com os outros.";
    }

    if (nome === "Noir") {
    titulo = "Noir";
    descricao = "Herdeira de uma grande empresa, presa a um destino imposto. Se junta aos Phantom Thieves para lutar por sua própria liberdade.";
    }

    if (nome === "Crow") {
    titulo = "Crow";
    descricao = "Detetive prodígio com uma imagem perfeita. Por trás disso, esconde conflitos internos e uma ligação profunda com Joker.";
    }

    if (nome === "Violet") {
    titulo = "Violet";
    descricao = "Ginasta talentosa que vive sob grande pressão. Busca força para continuar após eventos que abalaram sua identidade.";
    }

    document.getElementById("popup").style.display = "flex";

    document.getElementById("nome").innerText = titulo;
    document.getElementById("descricao").innerText = descricao;
}

function fecharPopup() {
    document.getElementById("popup").style.display = "none";
}