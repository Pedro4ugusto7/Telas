const timelineRotina = document.getElementById("timelineRotina");

async function carregarDashboardResponsavel() {

    try {

        /*
          FUTURAMENTE:

          const resposta = await fetch("http://localhost:3000/responsavel/dashboard");
          const dados = await resposta.json();

          document.getElementById("nomeCrianca").textContent = dados.nomeCrianca;
          document.getElementById("turmaCrianca").textContent = dados.turma;
          document.getElementById("nomeProfessor").textContent = dados.professor;
          document.getElementById("periodoCrianca").textContent = dados.periodo;
          document.getElementById("idadeCrianca").textContent = dados.idade;
          document.getElementById("statusAtual").textContent = dados.statusAtual;

          document.getElementById("presencaHoje").textContent = dados.presencaHoje;
          document.getElementById("ultimaRefeicao").textContent = dados.ultimaRefeicao;
          document.getElementById("ultimaAtualizacao").textContent = dados.ultimaAtualizacao;

          renderizarTimeline(dados.rotina);
        */

        renderizarTimeline([]);

    } catch (erro) {

        console.error("Erro ao carregar dashboard:", erro);

    }

}

function renderizarTimeline(lista) {

    timelineRotina.innerHTML = "";

    if (lista.length === 0) {

        timelineRotina.innerHTML = `
      <div class="sem-rotina">
        Nenhum registro encontrado.
      </div>
    `;

        return;
    }

    lista.forEach((item) => {

        const linha = document.createElement("div");

        linha.className = "timeline-item";

        linha.innerHTML = `
      <div class="timeline-icon"></div>

      <div class="timeline-info">
        <h3>${item.titulo}</h3>
        <p>${item.descricao}</p>
      </div>

      <div class="timeline-hora">
        ${item.hora}
      </div>
    `;

        timelineRotina.appendChild(linha);

    });

}

carregarDashboardResponsavel();