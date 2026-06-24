let isAdmin = false;

// LOGIN ADMIN SIMPLES
function loginAdmin(){
    let senha = prompt("Digite a senha de administrador:");

    if(senha === "admin123"){
        isAdmin = true;
        alert("Acesso liberado como admin!");
    }else{
        alert("Senha incorreta!");
    }
}

function adicionarCarro(){

    let nome = document.getElementById("nome").value;
    let ano = document.getElementById("ano").value;
    let valor = document.getElementById("valor").value;
    let whatsapp = document.getElementById("whatsapp").value;
    let imagemInput = document.getElementById("imagem");

    if(nome == "" || ano == "" || valor == "" || whatsapp == "" || imagemInput.files.length === 0){
        alert("Preencha todos os campos!");
        return;
    }

    let reader = new FileReader();

    reader.onload = function(e){

        let imagemBase64 = e.target.result;

        let lista = document.getElementById("listaCarros");

        let card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${imagemBase64}">

            <h3>${nome}</h3>
            <p>Ano: ${ano}</p>
            <p class="preco">R$ ${valor}</p>

            <p class="status disponivel">Disponível</p>

            <a href="https://wa.me/55${whatsapp}" target="_blank">
                <button>Conversar no WhatsApp</button>
            </a>

            <button onclick="alterarStatus(this)">Marcar como Vendido</button>

            <button class="excluir" onclick="excluirAnuncio(this)">Excluir</button>
        `;

        lista.appendChild(card);

        document.getElementById("nome").value = "";
        document.getElementById("ano").value = "";
        document.getElementById("valor").value = "";
        document.getElementById("whatsapp").value = "";
        document.getElementById("imagem").value = "";

        alert("Veículo anunciado com sucesso!");
    };

    reader.readAsDataURL(imagemInput.files[0]);
}

function alterarStatus(botao){

    if(!isAdmin){
        alert("Apenas administrador pode alterar status!");
        return;
    }

    let card = botao.parentElement;
    let status = card.querySelector(".status");

    if(status.innerHTML === "Disponível"){
        status.innerHTML = "Vendido";
        status.classList.remove("disponivel");
        status.classList.add("vendido");
        botao.innerHTML = "Marcar como Disponível";
    }else{
        status.innerHTML = "Disponível";
        status.classList.remove("vendido");
        status.classList.add("disponivel");
        botao.innerHTML = "Marcar como Vendido";
    }
}

function excluirAnuncio(botao){

    if(!isAdmin){
        alert("Apenas administrador pode excluir anúncios!");
        return;
    }

    let confirmar = confirm("Deseja excluir este anúncio?");

    if(confirmar){
        botao.parentElement.remove();
    }
}