const listaTurmas = document.getElementById("listaTurmas");
const buscarTurma = document.getElementById("buscarTurma");

let turmas = [];

async function carregarTurmas() {
    try {
        /*
          Futuramente:

          const resposta = await fetch("http://localhost:3000/turmas");
          turmas = await resposta.json();

          renderizarTurmas(turmas);
          atualizarResumo(turmas);
        */

        renderizarTurmas([]);
        atualizarResumo([]);

    } catch (erro) {
        console.error("Erro ao carregar turmas:", erro);
    }
}

function renderizarTurmas(lista) {
    listaTurmas.innerHTML = "";

    if (lista.length === 0) {
        listaTurmas.innerHTML = `
      <div class="sem-dados">
        Nenhuma turma cadastrada.
      </div>
    `;
        return;
    }

    lista.forEach((turma) => {
        const card = document.createElement("div");
        card.className = "card-turma";

        card.innerHTML = `
      <div class="card-turma-header">
        <h2>${turma.nome}</h2>
        <span class="turno">${turma.turno}</span>
      </div>

      <p class="sala">${turma.sala}</p>

      <p class="professor">${turma.professor}</p>
      <p class="formacao">${turma.formacao}</p>
    `;

        listaTurmas.appendChild(card);
    });
}

function atualizarResumo(lista) {
    document.getElementById("totalTurmas").textContent = lista.length || "--";

    const totalAlunos = lista.reduce((total, turma) => {
        return total + (turma.totalAlunos || 0);
    }, 0);

    document.getElementById("totalAlunos").textContent = totalAlunos || "--";

    const media = lista.length > 0 ? (totalAlunos / lista.length).toFixed(1) : "--";
    document.getElementById("mediaTurma").textContent = media;

    const ocupacao = lista.length > 0 ? "--" : "--";
    document.getElementById("ocupacaoTotal").textContent = ocupacao;
}

buscarTurma.addEventListener("input", () => {
    const termo = buscarTurma.value.toLowerCase();

    const filtradas = turmas.filter(turma =>
        turma.nome.toLowerCase().includes(termo) ||
        turma.turno.toLowerCase().includes(termo)
    );

    renderizarTurmas(filtradas);
});

carregarTurmas();