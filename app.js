//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = []

function adicionarAmigo() {
    let amigo = document.getElementById("amigo").value;
    amigo = amigo.trim()
    amigo = amigo.toLowerCase()
    if (!amigo) {
        document.getElementById("amigo").value = ""
        return alert("O nome não pode estar vazio.");
    }
    if (amigos.includes(amigo)) {
        document.getElementById("amigo").value = ""
        return alert("Este amigo já foi adicionado.");
    }

    amigos.push(amigo);
    listarAmigos()
    document.getElementById("amigo").value = "";
}

function listarAmigos() {
    let lista = document.querySelector('#listaAmigos')
    lista.innerHTML = ""
    amigos.map((el) => {
        let li = document.createElement('li')
        li.innerText = el
        lista.appendChild(li)
    })
}

function sortearAmigo() {
    if (!amigos.length) { return alert("Nenhum amigo foi adicionado."); }
    let indiceAleatorio = Math.floor(Math.random() * amigos.length)
    let amigoSorteado = amigos[indiceAleatorio]
    
    document.getElementById("resultado").innerText = amigoSorteado;

}
