lucide.createIcons();

const tabelaUsuarios = document.getElementById("tabelaUsuarios");
const inputBuscar = document.getElementById("buscarUsuario");

const btnAnterior = document.getElementById("prevPage");
const btnProxima = document.getElementById("nextPage");
const pageNumbers = document.getElementById("pageNumbers");

let usuarios = [];
let usuariosFiltrados = [];

let paginaAtual = 1;
const itensPorPagina = 5;

async function carregarUsuarios() {
    try {
        /*
          Quando tiver backend, troque pela sua rota:

          const resposta = await fetch("http://localhost:3000/usuarios");
          usuarios = await resposta.json();

          usuariosFiltrados = usuarios;
          renderizarUsuarios();
          atualizarCards(usuarios);
        */

        usuarios = [];
        usuariosFiltrados = usuarios;

        renderizarUsuarios();
        atualizarCards(usuarios);

    } catch (erro) {
        console.error("Erro ao carregar usuários:", erro);
    }
}

function renderizarUsuarios() {
    tabelaUsuarios.innerHTML = "";

    if (usuariosFiltrados.length === 0) {
        tabelaUsuarios.innerHTML = `
            <tr>
                <td colspan="5" class="sem-dados">
                    Nenhum usuário cadastrado.
                </td>
            </tr>
        `;

        renderizarPaginacao();
        return;
    }

    const inicio = (paginaAtual - 1) * itensPorPagina;
    const fim = inicio + itensPorPagina;

    const usuariosPagina = usuariosFiltrados.slice(inicio, fim);

    usuariosPagina.forEach((usuario) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td class="nome">
                <strong>${usuario.nome}</strong>
                <span>ID: #${usuario.id}</span>
            </td>

            <td>${usuario.email}</td>
            <td>${usuario.cpf}</td>

            <td>
                <span class="badge">${usuario.perfil}</span>
            </td>

            <td>
                <button class="btn-lixeira" onclick="excluirUsuario('${usuario.id}')">
                    <i data-lucide="trash-2"></i>
                </button>
            </td>
        `;

        tabelaUsuarios.appendChild(linha);
    });

    renderizarPaginacao();
    lucide.createIcons();
}

function renderizarPaginacao() {
    if (!pageNumbers || !btnAnterior || !btnProxima) return;

    pageNumbers.innerHTML = "";

    const totalPaginas = Math.ceil(usuariosFiltrados.length / itensPorPagina);

    if (totalPaginas === 0) {
        pageNumbers.innerHTML = `
            <button class="active-page">1</button>
        `;

        btnAnterior.disabled = true;
        btnProxima.disabled = true;
        return;
    }

    btnAnterior.disabled = paginaAtual === 1;
    btnProxima.disabled = paginaAtual === totalPaginas;

    for (let i = 1; i <= totalPaginas; i++) {
        const botao = document.createElement("button");

        botao.textContent = i;

        if (i === paginaAtual) {
            botao.classList.add("active-page");
        }

        botao.addEventListener("click", () => {
            paginaAtual = i;
            renderizarUsuarios();
        });

        pageNumbers.appendChild(botao);
    }
}

function atualizarCards(lista) {
    document.getElementById("totalUsuarios").textContent = lista.length || "--";

    const professores = lista.filter(usuario => usuario.perfil === "PROFESSOR").length;
    const responsaveis = lista.filter(usuario => usuario.perfil === "RESPONSÁVEL").length;

    document.getElementById("totalProfessores").textContent = professores || "--";
    document.getElementById("totalResponsaveis").textContent = responsaveis || "--";
}

inputBuscar.addEventListener("input", () => {
    const termo = inputBuscar.value.toLowerCase();

    usuariosFiltrados = usuarios.filter(usuario =>
        usuario.nome.toLowerCase().includes(termo) ||
        usuario.email.toLowerCase().includes(termo) ||
        usuario.cpf.includes(termo)
    );

    paginaAtual = 1;
    renderizarUsuarios();
});

if (btnAnterior && btnProxima) {
    btnAnterior.addEventListener("click", () => {
        if (paginaAtual > 1) {
            paginaAtual--;
            renderizarUsuarios();
        }
    });

    btnProxima.addEventListener("click", () => {
        const totalPaginas = Math.ceil(usuariosFiltrados.length / itensPorPagina);

        if (paginaAtual < totalPaginas) {
            paginaAtual++;
            renderizarUsuarios();
        }
    });
}

function excluirUsuario(id) {
    /*
      Depois conectar com backend:

      fetch(`http://localhost:3000/usuarios/${id}`, {
        method: "DELETE"
      });
    */

    console.log("Excluir usuário:", id);
}

carregarUsuarios();