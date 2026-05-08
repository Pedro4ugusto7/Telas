lucide.createIcons();

const listaCriancas = document.getElementById("listaCriancas");
const buscarCrianca = document.getElementById("buscarCrianca");

let criancas = [];

async function carregarCriancas() {
    try {
        /*
          Futuramente, conectar com o backend:

          const resposta = await fetch("http://localhost:3000/criancas");
          criancas = await resposta.json();

          renderizarCriancas(criancas);
          atualizarTotal(criancas);
        */

        renderizarCriancas([]);
        atualizarTotal([]);

    } catch (erro) {
        console.error("Erro ao carregar crianças:", erro);
    }
}

function renderizarCriancas(lista) {
    listaCriancas.innerHTML = "";

    if (lista.length === 0) {
        listaCriancas.innerHTML = `
      <div class="sem-dados">
        Nenhuma criança cadastrada.
      </div>
    `;
        return;
    }

    lista.forEach((crianca, index) => {
        const card = document.createElement("div");
        card.className = `card-crianca ${index === 0 ? "ativo" : ""}`;

        card.innerHTML = `
      <h2>${crianca.nome}</h2>
      <p>Responsável: ${crianca.responsavel}</p>

      <div class="badges">
        <span class="badge-turma">${crianca.turma}</span>
        <span class="badge-turno">${crianca.turno}</span>
      </div>
    `;

        card.addEventListener("click", () => {
            document.querySelectorAll(".card-crianca").forEach(item => {
                item.classList.remove("ativo");
            });

            card.classList.add("ativo");
            mostrarDetalhes(crianca);
        });

        listaCriancas.appendChild(card);
    });

    mostrarDetalhes(lista[0]);
}

function mostrarDetalhes(crianca) {
    document.getElementById("detalhesCrianca").innerHTML = `
    <h2>${crianca.nome}</h2>
    <p class="matricula">Matrícula: ${crianca.matricula}</p>

    <div class="info-detalhe">
      <h3>Alergias conhecidas</h3>
      <div class="box-info">${crianca.alergias || "--"}</div>
    </div>

    <div class="info-detalhe">
      <h3>Condições médicas</h3>
      <div class="box-info">${crianca.condicoesMedicas || "--"}</div>
    </div>

    <div class="info-detalhe">
      <h3>Observações de cuidado</h3>
      <div class="box-info">${crianca.observacoes || "--"}</div>
    </div>
  `;
}

function atualizarTotal(lista) {
    document.getElementById("totalCriancas").textContent = lista.length || "--";
}

buscarCrianca.addEventListener("input", () => {
    const termo = buscarCrianca.value.toLowerCase();

    const filtradas = criancas.filter(crianca =>
        crianca.nome.toLowerCase().includes(termo) ||
        crianca.responsavel.toLowerCase().includes(termo)
    );

    renderizarCriancas(filtradas);
});

carregarCriancas();