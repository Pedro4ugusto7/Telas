const listaCriancasRotina = document.getElementById("listaCriancasRotina");
const nomeCriancaSelecionada = document.getElementById("nomeCriancaSelecionada");
const formRotina = document.getElementById("formRotina");
const btnRascunho = document.getElementById("btnRascunho");

let criancas = [];
let criancaSelecionada = null;

async function carregarRotina() {
    try {
        /*
          Futuramente:

          const resposta = await fetch("http://localhost:3000/professor/rotina");
          const dados = await resposta.json();

          document.getElementById("infoTurma").textContent = dados.turma + " • " + dados.data;
          criancas = dados.criancas;

          renderizarCriancas(criancas);
        */

        renderizarCriancas([]);

    } catch (erro) {
        console.error("Erro ao carregar rotina:", erro);
    }
}

function renderizarCriancas(lista) {
    listaCriancasRotina.innerHTML = "";

    if (lista.length === 0) {
        listaCriancasRotina.innerHTML = `
      <div class="sem-crianca">
        Nenhuma criança encontrada.
      </div>
    `;
        return;
    }

    lista.forEach((crianca, index) => {
        const item = document.createElement("div");
        item.className = `item-crianca-rotina ${index === 0 ? "ativo" : ""}`;

        item.innerHTML = `
      <h3>${crianca.nome}</h3>
      <p>${crianca.status}</p>
    `;

        item.addEventListener("click", () => {
            document.querySelectorAll(".item-crianca-rotina").forEach(el => {
                el.classList.remove("ativo");
            });

            item.classList.add("ativo");
            selecionarCrianca(crianca);
        });

        listaCriancasRotina.appendChild(item);
    });

    selecionarCrianca(lista[0]);
}

function selecionarCrianca(crianca) {
    criancaSelecionada = crianca;
    nomeCriancaSelecionada.textContent = crianca.nome;
}

formRotina.addEventListener("submit", async(event) => {
    event.preventDefault();

    if (!criancaSelecionada) {
        alert("Selecione uma criança.");
        return;
    }

    const dados = Object.fromEntries(new FormData(formRotina));

    dados.criancaId = criancaSelecionada.id;
    dados.status = "finalizado";

    try {
        /*
          Futuramente:

          await fetch("http://localhost:3000/professor/rotina", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
          });
        */

        console.log("Registro de rotina:", dados);
        alert("Registro pronto para envio ao backend.");

    } catch (erro) {
        console.error("Erro ao salvar rotina:", erro);
    }
});

btnRascunho.addEventListener("click", () => {
    if (!criancaSelecionada) {
        alert("Selecione uma criança.");
        return;
    }

    const dados = Object.fromEntries(new FormData(formRotina));
    dados.criancaId = criancaSelecionada.id;
    dados.status = "rascunho";

    console.log("Rascunho da rotina:", dados);
    alert("Rascunho pronto para envio ao backend.");
});

carregarRotina();

const estrelas = document.querySelectorAll(".estrela");

estrelas.forEach((estrela, index) => {

    estrela.addEventListener("click", () => {

        estrelas.forEach((item, i) => {

            if (i <= index) {
                item.classList.add("ativa");
            } else {
                item.classList.remove("ativa");
            }

        });

    });

});