// Arquivo preparado para receber dados do backend futuramente

async function carregarDashboardGestor() {
    try {
        /*
          Quando tiver backend, você vai trocar pela sua rota real.

          Exemplo:
          const resposta = await fetch("http://localhost:3000/dashboard/gestor");
          const dados = await resposta.json();

          document.getElementById("totalCriancas").textContent = dados.totalCriancas;
          document.getElementById("totalTurmas").textContent = dados.totalTurmas;
          document.getElementById("totalProfessores").textContent = dados.totalProfessores;
          document.getElementById("totalResponsaveis").textContent = dados.totalResponsaveis;

          document.getElementById("freqSeg").style.height = dados.frequencia.seg + "%";
          document.getElementById("freqTer").style.height = dados.frequencia.ter + "%";
          document.getElementById("freqQua").style.height = dados.frequencia.qua + "%";
          document.getElementById("freqQui").style.height = dados.frequencia.qui + "%";
          document.getElementById("freqSex").style.height = dados.frequencia.sex + "%";
        */

    } catch (erro) {
        console.error("Erro ao carregar dashboard:", erro);
    }
}

carregarDashboardGestor();

const listaAvisosGestor = document.getElementById("listaAvisosGestor");

function renderizarAvisosGestor(avisos) {
    listaAvisosGestor.innerHTML = "";

    if (avisos.length === 0) {
        listaAvisosGestor.innerHTML = `
      <p class="sem-avisos">Nenhum aviso cadastrado.</p>
    `;
        return;
    }

    avisos.forEach((aviso) => {
        const item = document.createElement("div");
        item.className = "aviso-item";

        item.innerHTML = `
      <h3>${aviso.titulo}</h3>
      <p>${aviso.descricao}</p>
    `;

        listaAvisosGestor.appendChild(item);
    });
}

renderizarAvisosGestor([]);

freqSeg.style.height = "70%";
freqSeg.style.background = "#12b3e8";