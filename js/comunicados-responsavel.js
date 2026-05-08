const listaComunicados = document.getElementById("listaComunicados");

let comunicados = [];

async function carregarComunicados() {
    try {
        /*
          Futuramente:

          const resposta = await fetch("http://localhost:3000/responsavel/comunicados");
          comunicados = await resposta.json();

          renderizarComunicados(comunicados);
        */

        renderizarComunicados([]);

    } catch (erro) {
        console.error("Erro ao carregar comunicados:", erro);
    }
}

function renderizarComunicados(lista) {
    listaComunicados.innerHTML = "";

    if (lista.length === 0) {
        listaComunicados.innerHTML = `
      <div class="sem-dados">
        Nenhum comunicado encontrado.
      </div>
    `;
        return;
    }

    lista.forEach((comunicado) => {
        const card = document.createElement("div");
        card.className = `card-comunicado ${comunicado.lido ? "" : "nao-lido"}`;

        card.innerHTML = `
      <div class="card-topo">
        <h2>${comunicado.titulo}</h2>

        <div class="meta-comunicado">
          <span>${comunicado.data}</span>
          <span>${comunicado.autor}</span>
        </div>
      </div>

      <p>${comunicado.mensagem}</p>

      <div class="acoes-comunicado">
        <button class="btn-abrir" onclick="abrirComunicado('${comunicado.id}')">
          Abrir
        </button>

        <button class="btn-lido" onclick="marcarComoLido('${comunicado.id}')">
          Marcar como lido
        </button>
      </div>
    `;

        listaComunicados.appendChild(card);
    });
}

function abrirComunicado(id) {
    console.log("Abrir comunicado:", id);
}

function marcarComoLido(id) {
    /*
      Futuramente:

      fetch(`http://localhost:3000/responsavel/comunicados/${id}/lido`, {
        method: "PATCH"
      });
    */

    console.log("Marcar como lido:", id);
}

carregarComunicados();