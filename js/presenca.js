const listaAlunos = document.getElementById("listaAlunos");
const btnSalvarPresenca = document.getElementById("btnSalvarPresenca");

let alunos = [];

async function carregarChamada() {
    try {
        /*
          Futuramente:

          const resposta = await fetch("http://localhost:3000/professor/presenca");
          const dados = await resposta.json();

          document.getElementById("nomeTurma").textContent = dados.turma;
          document.getElementById("dataChamada").textContent = dados.data;

          alunos = dados.alunos;
          renderizarAlunos(alunos);
          atualizarResumo();
        */

        renderizarAlunos([]);
        atualizarResumo();

    } catch (erro) {
        console.error("Erro ao carregar chamada:", erro);
    }
}

function renderizarAlunos(lista) {
    listaAlunos.innerHTML = "";

    if (lista.length === 0) {
        listaAlunos.innerHTML = `
      <div class="sem-dados">
        Nenhum aluno encontrado para chamada.
      </div>
    `;
        return;
    }

    lista.forEach((aluno) => {
        const card = document.createElement("div");
        card.className = "card-aluno";

        card.innerHTML = `
      <h2>${aluno.nome}</h2>
      <p>MAT: ${aluno.matricula}</p>

      <div class="botoes-chamada">
        <button type="button" class="presente ${aluno.status === "presente" ? "ativo" : ""}">
          Presente
        </button>

        <button type="button" class="ausente ${aluno.status === "ausente" ? "ativo" : ""}">
          Ausente
        </button>
      </div>
    `;

        const btnPresente = card.querySelector(".presente");
        const btnAusente = card.querySelector(".ausente");

        btnPresente.addEventListener("click", () => {
            aluno.status = "presente";
            renderizarAlunos(alunos);
            atualizarResumo();
        });

        btnAusente.addEventListener("click", () => {
            aluno.status = "ausente";
            renderizarAlunos(alunos);
            atualizarResumo();
        });

        listaAlunos.appendChild(card);
    });
}

function atualizarResumo() {
    const presentes = alunos.filter(aluno => aluno.status === "presente").length;
    const faltas = alunos.filter(aluno => aluno.status === "ausente").length;

    document.getElementById("totalPresentes").textContent = presentes || "--";
    document.getElementById("totalFaltas").textContent = faltas || "--";
}

btnSalvarPresenca.addEventListener("click", async() => {
    try {
        /*
          Futuramente:

          await fetch("http://localhost:3000/professor/presenca", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(alunos)
          });
        */

        console.log("Presença pronta para backend:", alunos);
        alert("Presença pronta para envio ao backend.");

    } catch (erro) {
        console.error("Erro ao salvar presença:", erro);
        alert("Erro ao salvar presença.");
    }
});

carregarChamada();