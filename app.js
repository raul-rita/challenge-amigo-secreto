const nomesAmigos = [];

// Função para capturar o Nome do amigo e acionar a lista
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value;

    if (nome && nome.trim() !== "") {
        nomesAmigos.push(nome.trim());
        input.value = "";
        atualizarListaAmigos();
    } else {
        alert("Por favor, insira um nome.");
    }
}

// Função para atualizar a lista de amigos
function atualizarListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    nomesAmigos.forEach(function(nome) {
        const li = document.createElement('li');
        li.textContent = nome;
        lista.appendChild(li);
    });
}

// Função para sortear amigo secreto
function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = "";

    if (nomesAmigos.length === 0) {
        resultado.innerHTML = "Nenhum amigo cadastrado para sortear.";
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * nomesAmigos.length);
    const nomeSorteado = nomesAmigos[indiceAleatorio];

    resultado.innerHTML = `Amigo sorteado: <strong>${nomeSorteado}</strong>`;
}